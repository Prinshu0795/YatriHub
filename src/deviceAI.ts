import { Wllama } from "@wllama/wllama";
import wasmUrl from "@wllama/wllama/esm/wasm/wllama.wasm?url";

// Apache-2.0 SmolLM2 Instruct. Pin the revision and validate the weights before loading.
const url =
  "https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF/resolve/7be6f65f1db715fe5dc5a4634c0d459b4eed42ec/SmolLM2-360M-Instruct-Q4_K_M.gguf";
const checksum =
  "2fa3f013dcdd7b99f9b237717fa0b12d75bbb89984cc1274be1471a465bac9c2";
const size = 270590880;
const chunk = 8 * 1024 * 1024;
const parts = Array.from(
  { length: Math.ceil(size / chunk) },
  (_, i) => "/_local/model-" + checksum + "-" + i,
);
export const cacheName = "ask-yatri-smollm-v1";
export async function downloaded() {
  if (!("caches" in window) || !(await caches.has(cacheName))) return false;
  const storage = await caches.open(cacheName);
  return (
    !!(await storage.match(parts.at(-1)!)) && !!(await storage.match(wasmUrl))
  );
}
async function weights(
  store: Cache,
  signal: AbortSignal,
  progress: (n: number) => void,
) {
  const cached = await Promise.all(parts.map((p) => store.match(p)));
  const hit = cached.every((r) => !!r)
    ? new Response(new Blob(await Promise.all(cached.map((r) => r!.blob()))))
    : null;
  const response =
    hit ||
    (await fetch(url, {
      signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    }));
  if (!response.ok || !response.body) throw Error("Weights unavailable");
  const reader = response.body.getReader();
  const bytes = new Uint8Array(size);
  let pos = 0;
  try {
    while (true) {
      signal.throwIfAborted();
      const { value, done } = await reader.read();
      if (done) break;
      bytes.set(value, pos);
      pos += value.length;
      progress(Math.round((pos / size) * 95));
    }
  } finally {
    reader.releaseLock();
  }
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  if (
    pos !== size ||
    Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("") !==
      checksum
  ) {
    await caches.delete(cacheName);
    throw Error("Invalid model download");
  }
  const blob = new Blob([bytes]);
  if (!hit) {
    try {
      for (const [i, path] of parts.entries()) {
        signal.throwIfAborted();
        await store.put(
          path,
          new Response(bytes.slice(i * chunk, (i + 1) * chunk)),
        );
      }
    } catch {
      await caches.delete(cacheName);
    }
  }
  return blob;
}
export async function loadLocal(
  signal: AbortSignal,
  progress: (n: number) => void,
) {
  const store = await caches.open(cacheName);
  const cached = await store.match(wasmUrl);
  const wasm = cached || (await fetch(wasmUrl, { signal }));
  if (!wasm.ok) throw Error("AI runtime unavailable");
  if (!cached) await store.put(wasmUrl, wasm.clone());
  const blob = await weights(store, signal, progress);
  signal.throwIfAborted();
  const wasmPath = URL.createObjectURL(await wasm.blob());
  const ai = new Wllama({ default: wasmPath }, { suppressNativeLog: true });
  try {
    await ai.loadModel([blob], { n_ctx: 1536, n_threads: 1, n_gpu_layers: 0 });
    signal.throwIfAborted();
    progress(100);
  } catch (e) {
    await ai.exit().catch(() => {});
    throw e;
  } finally {
    URL.revokeObjectURL(wasmPath);
  }
  return {
    async prompt(text: string, { signal }: { signal: AbortSignal }) {
      const reply = await ai.createChatCompletion({
        messages: [{ role: "user", content: text }],
        temperature: 0.25,
        max_tokens: 120,
        abortSignal: signal,
      });
      return reply.choices[0].message.content || "";
    },
    destroy() {
      void ai.exit().catch(() => {});
    },
  };
}

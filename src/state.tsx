import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { api, type Guide, type Session } from "./lib";
import catalog from "../server/guides.json";
import { clearTrip, isConnected } from "./offline";

type Action = () => Promise<void>;
type Store = {
  guides: Guide[];
  session: Session;
  setSession: (state: Session) => void;
  account: (action?: Action) => void;
  run: (action: Action) => Promise<void>;
  busy: boolean;
  notify: (text: string) => void;
};
const Context = createContext<Store | null>(null);
export const useTravel = () => useContext(Context)!;

export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="p-7">
        <div className="flex items-center justify-between gap-3 mb-5">
          <h2>{title}</h2>
          <button className="circle" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function Provider({ children }: { children: ReactNode }) {
  const [guides, setGuides] = useState<Guide[]>(catalog);
  const { pathname } = useLocation();
  const [session, setSession] = useState<Session>();
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<
    "login" | "register" | "account" | "delete"
  >();
  const pending = useRef<Action | undefined>(undefined);
  const navigate = useNavigate();
  const timer = useRef<number>(0);
  const notify = (message: string) => {
    setToast(message);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 4000);
  };
  const load = () => {
    setError("");
    api<Guide[]>("guides")
      .then((g) => {
        if (g.length) setGuides(g);
      })
      .catch(() => {
        /* The bundled guides remain available. */
      });
    api<Session>("session")
      .then(setSession)
      .catch((e) => setError(e.message));
  };
  useEffect(() => {
    if (isConnected()) load();
    window.addEventListener("online", load);
    return () => window.removeEventListener("online", load);
  }, []);
  if (
    !session &&
    isConnected() &&
    (pathname.startsWith("/trips") || pathname === "/saved")
  )
    return (
      <main className="empty" role="status">
        <img src="/mark.svg" width="44" alt="YatriHub" />
        <h2>{error || "Connecting to YatriHub…"}</h2>
        {!error && <p>The first connection can take about a minute.</p>}
        {error && (
          <button className="primary" onClick={load}>
            Try again
          </button>
        )}
      </main>
    );
  const run = async (action: Action) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Please try again.";
      setError(message);
      notify(message);
    } finally {
      setBusy(false);
    }
  };
  const account = (action?: Action) => {
    if (!session) {
      if (error) load();
      notify("Connecting to your account. Please try again in a moment.");
      return;
    }
    if (session.user && action) {
      void run(action);
      return;
    }
    pending.current = action;
    setError("");
    setMode(session.user ? "account" : "login");
  };
  const close = () => {
    if (!busy) {
      setMode(undefined);
      setError("");
      pending.current = undefined;
    }
  };
  const signOut = async (password?: string) => {
    setSession(
      password !== undefined
        ? await api<Session>("account", "DELETE", { password })
        : await api<Session>("logout", "POST"),
    );
    clearTrip();
    window.dispatchEvent(new Event("yatri-signout"));
    setMode(undefined);
    navigate("/", { state: { finished: true } });
    notify(password !== undefined ? "Account deleted" : "Signed out");
  };
  const register = mode === "register";
  return (
    <Context.Provider
      value={{
        guides,
        session: session ?? { user: null, saved: [], trips: [], token: "" },
        setSession,
        account,
        run,
        busy,
        notify,
      }}
    >
      {children}
      {mode && (
        <Modal
          title={
            mode === "account"
              ? "Your account"
              : mode === "delete"
                ? "Delete account?"
                : register
                  ? "Create account"
                  : "Sign in"
          }
          close={close}
        >
          {mode === "account" ? (
            <div className="grid gap-4">
              <div className="break-all">
                <strong>{session?.user?.name}</strong>
                <p>{session?.user?.email}</p>
              </div>
              <button
                className="primary"
                disabled={busy}
                onClick={() => run(() => signOut())}
              >
                Sign out
              </button>
              <button className="danger" onClick={() => setMode("delete")}>
                Delete account
              </button>
            </div>
          ) : (
            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const fields = Object.fromEntries(
                  new FormData(e.currentTarget),
                );
                void run(async () => {
                  if (mode === "delete") {
                    await signOut(String(fields.password));
                    return;
                  }
                  setSession(await api<Session>(mode, "POST", fields));
                  setMode(undefined);
                  const action = pending.current;
                  pending.current = undefined;
                  if (action) await action();
                  else notify(register ? "Account created" : "Welcome back");
                });
              }}
            >
              {mode === "delete" ? (
                <p>
                  All your trips and saved places will be permanently deleted.
                  Enter your password to confirm.
                </p>
              ) : (
                <>
                  <p className="muted">
                    Keep your favourite places and trips in one place.
                  </p>
                  {register && (
                    <label>
                      Name
                      <input
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={80}
                      />
                    </label>
                  )}
                  <label>
                    Email address
                    <input
                      type="email"
                      autoComplete="email"
                      name="email"
                      required
                      maxLength={254}
                    />
                  </label>
                </>
              )}
              <label>
                Password
                <input
                  type="password"
                  required
                  name="password"
                  autoComplete={register ? "new-password" : "current-password"}
                  minLength={10}
                  maxLength={72}
                  placeholder={register ? "At least 10 characters" : ""}
                />
              </label>
              <button className="primary" disabled={busy}>
                {busy
                  ? "Please wait…"
                  : mode === "delete"
                    ? "Delete permanently"
                    : register
                      ? "Create account"
                      : "Sign in"}
              </button>
              {mode !== "delete" && (
                <button
                  type="button"
                  className="accent"
                  disabled={busy}
                  onClick={() => {
                    setMode(register ? "login" : "register");
                    setError("");
                  }}
                >
                  {register
                    ? "Already registered? Sign in"
                    : "New to YatriHub? Create account"}
                </button>
              )}
            </form>
          )}
          {error && (
            <p className="danger mt-4" role="alert">
              {error}
            </p>
          )}
        </Modal>
      )}
      {toast && !mode && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </Context.Provider>
  );
}

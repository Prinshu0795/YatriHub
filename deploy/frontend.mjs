import { rmSync } from "node:fs";

// The PHP entry point and Apache rules belong exclusively on the API host.
for (const name of ["api.php", ".htaccess"]) {
  rmSync(new URL("../dist/" + name, import.meta.url), {force: true});
}

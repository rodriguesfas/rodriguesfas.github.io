/** Hash SHA-256 da chave de acesso ao diário (/pesquisa/). Só o hash entra no git. */
export const PESQUISA_ACCESS_HASH =
  "27c7b7681901dc0162a3d9738a7bc990d6cfab7ba2e9bc41c6653a405c2c81f7";

export const PESQUISA_SESSION_KEY = "pesquisa-access-ok";

export function isPesquisaPath(pathname) {
  if (!pathname) return false;
  return /^\/(en\/|fr\/)?pesquisa(\/|$)/.test(pathname);
}

export async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyPesquisaKey(key) {
  const hash = await sha256Hex(String(key ?? "").trim());
  return hash === PESQUISA_ACCESS_HASH;
}

export function hasPesquisaAccess() {
  try {
    return sessionStorage.getItem(PESQUISA_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function grantPesquisaAccess() {
  try {
    sessionStorage.setItem(PESQUISA_SESSION_KEY, "1");
  } catch {
    /* private mode */
  }
}

export function revokePesquisaAccess() {
  try {
    sessionStorage.removeItem(PESQUISA_SESSION_KEY);
  } catch {
    /* ignore */
  }
}

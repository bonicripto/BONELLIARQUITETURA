/* Login do administrador do painel /admin (e do gestor de orçamentos).
   - E-mail do administrador: vitorbonelliarquiteto@gmail.com (confirmado
     pelo Vítor em 09/12). A senha NUNCA vai por chat: ele a cria no primeiro
     acesso, neste navegador.
   - Modelo local (igual ao anterior): o hash da senha fica no localStorage
     e a sessão (aba) em sessionStorage; fechar a aba pede o login de novo.
     A senha só vale NO NAVEGADOR onde foi criada — noutro navegador ou
     aparelho, o primeiro acesso pede para criar a senha de novo. O e-mail
     é conferido junto com a senha, para o login ser e-mail + senha.
   - Nenhuma senha é fixada no código. O hash é SHA-256 com salt fixo.
   - Futuro: trocar por Supabase Auth (o mesmo e-mail vira a conta; ver
     workspace/your_files/orcamentos/login-admin-plano-supabase.md). Quando
     houver Supabase, este arquivo é o único ponto a trocar.
   - "Esqueci a senha": apaga SÓ o acesso (hash + e-mail) neste navegador;
     os dados do CRM e do fluxo de caixa (outra chave) são mantidos. */

export const ADMIN_EMAIL = "vitorbonelliarquiteto@gmail.com";

const HASH_KEY = "bonelli-escritorio-admin-hash";
const EMAIL_KEY = "bonelli-escritorio-admin-email";
const SESSION_KEY = "bonelli-escritorio-admin-session";
const SALT = "bonelli-escritorio-v1";

async function sha256Hex(text: string): Promise<string> {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Fallback sem WebCrypto (ex.: contexto não seguro): hash simples.
  // Não é segurança criptográfica — só evita a senha em texto claro.
  // ATENÇÃO: este hash é diferente do SHA-256; uma senha criada sem
  // WebCrypto não confere com WebCrypto e vice-versa.
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isAdminEmail(email: string): boolean {
  return normalizeEmail(email) === ADMIN_EMAIL;
}

export function hasAdminPassword(): boolean {
  try {
    return localStorage.getItem(HASH_KEY) !== null;
  } catch {
    return false;
  }
}

export function getAdminEmail(): string | null {
  try {
    return localStorage.getItem(EMAIL_KEY);
  } catch {
    return null;
  }
}

/** Primeiro acesso: cria o acesso com e-mail + senha. */
export async function setAdminCredentials(email: string, password: string): Promise<void> {
  if (!isAdminEmail(email)) {
    throw new Error("email-invalido");
  }
  const hash = await sha256Hex(`${SALT}:${password}`);
  localStorage.setItem(HASH_KEY, hash);
  localStorage.setItem(EMAIL_KEY, normalizeEmail(email));
}

/** Login: o e-mail tem que ser o do administrador e a senha tem que conferir. */
export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  if (!isAdminEmail(email)) return false;
  const storedEmail = getAdminEmail();
  // Migração: senha criada no modelo antigo (só senha, sem e-mail).
  // Aceita a senha; o e-mail é registrado em seguida por setAdminEmail().
  if (storedEmail && normalizeEmail(storedEmail) !== normalizeEmail(email)) return false;
  return verifyAdminPassword(password);
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const stored = localStorage.getItem(HASH_KEY);
  if (!stored) return false;
  const hash = await sha256Hex(`${SALT}:${password}`);
  return hash === stored;
}

/** Regista o e-mail depois de uma senha antiga (migração) ter conferido. */
export function setAdminEmail(email: string): void {
  if (!isAdminEmail(email)) return;
  localStorage.setItem(EMAIL_KEY, normalizeEmail(email));
}

/** "Esqueci a senha": apaga só o acesso neste navegador (CRM/caixa intactos). */
export function resetAdminCredentials(): void {
  try {
    localStorage.removeItem(HASH_KEY);
    localStorage.removeItem(EMAIL_KEY);
  } catch {
    /* nada a fazer */
  }
}

export function isAdminSession(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function startAdminSession(): void {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* sem sessionStorage, a sessão não persiste — o login será pedido de novo */
  }
}

export function endAdminSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* nada a fazer */
  }
}

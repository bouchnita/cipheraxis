import "server-only";

export function validateBasicAuth(header: string | null) {
  const username = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASS;

  if (!username || !password) {
    return false;
  }

  if (!header?.startsWith("Basic ")) {
    return false;
  }

  const base64 = header.replace("Basic ", "");
  const decoded = Buffer.from(base64, "base64").toString("utf8");
  const [user, pass] = decoded.split(":");

  return user === username && pass === password;
}

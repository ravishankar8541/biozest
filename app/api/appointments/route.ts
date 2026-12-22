import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export async function POST(request: Request) {
  if (request.headers.get("content-type") !== "application/json" ||
      Number(request.headers.get("content-length")) > 16384) {
    return new Response(null, { status: 400 });
  }
  const data = await request.json().catch(() => null);
  const fields = ["first", "last", "email", "phone", "message"];
  if (!fields.every(key => typeof data?.[key] === "string" && data[key].trim() && data[key].length <= (key === "message" ? 2000 : 150))) {
    return new Response(null, { status: 400 });
  }
  const [first, last, email, phone, message] = fields.map(key => data[key].trim() as string);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
      !/^\+?[\d ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
    return new Response(null, { status: 400 });
  }
  const dir = join(process.cwd(), "appointment-data");
  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const record = { first, last, email, phone, message, received: new Date() };
    await writeFile(join(dir, crypto.randomUUID() + ".json"), JSON.stringify(record), { flag: "wx", mode: 0o600 });
    return new Response(null, { status: 201 });
  } catch {
    return new Response(null, { status: 503 });
  }
}

import { getDb } from "@/lib/mongo";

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
  try {
    const db = await getDb();
    await db.collection("enquiries").insertOne({ first, last, email, phone, message, received: new Date() });
    return new Response(null, { status: 201 });
  } catch {
    return new Response(null, { status: 503 });
  }
}

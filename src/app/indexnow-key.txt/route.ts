import { connection } from "next/server";

export async function GET() {
  await connection();
  const key = process.env.INDEXNOW_KEY?.trim() ?? "";
  if (!key) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  return new Response(key, {
    status: 200,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

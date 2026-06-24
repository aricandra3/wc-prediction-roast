import { getMemWal } from "@/lib/memwal";

export const maxDuration = 15;

export async function POST(req: Request) {
  const { query } = await req.json();

  if (!query || typeof query !== "string") {
    return Response.json({ error: "Missing query" }, { status: 400 });
  }

  try {
    const memwal = getMemWal();
    const result = await memwal.recall({
      query,
      limit: 10,
      maxDistance: 0.7,
    });
    return Response.json(result);
  } catch (error) {
    return Response.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}

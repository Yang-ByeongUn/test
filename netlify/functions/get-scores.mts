import type { Config } from "@netlify/functions";
import { getDatabase } from "@netlify/database";

export default async (req: Request) => {
  if (req.method !== "GET") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const db = getDatabase();

    // Query top 10 high scores
    const scores = await db.sql`
      SELECT username, score, created_at
      FROM worldcup_leaderboard
      ORDER BY score DESC, created_at ASC
      LIMIT 10
    `;

    return Response.json(scores);
  } catch (error) {
    console.error("Error fetching scores:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
};

export const config: Config = {
  path: "/.netlify/functions/get-scores",
};

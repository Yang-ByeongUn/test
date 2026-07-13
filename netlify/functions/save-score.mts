import type { Config } from "@netlify/functions";
import { getDatabase } from "@netlify/database";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const { username, score } = await req.json();

    if (!username || typeof username !== "string" || score === undefined || typeof score !== "number") {
      return new Response("Bad Request: Invalid parameters", { status: 400 });
    }

    const db = getDatabase();
    
    // Insert score into worldcup_leaderboard
    const [result] = await db.sql`
      INSERT INTO worldcup_leaderboard (username, score)
      VALUES (${username}, ${score})
      RETURNING id, username, score, created_at
    `;

    return Response.json(result, { status: 201 });
  } catch (error) {
    console.error("Error saving score:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
};

export const config: Config = {
  path: "/.netlify/functions/save-score",
};

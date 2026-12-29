
export default async function handler(req, res) {
  const key = process.env.BBSD_API_KEY;

  if (!key) {
    return res.status(500).json({ error: "Missing NBA API key" });
  }

  const allowed = ["pts", "reb", "ast"];
  const requested = req.query?.stat || "pts";
  const stat = allowed.includes(requested) ? requested : "pts";

  try {
    const response = await fetch(
      `https://api.bigballsdata.com/v1/nba/leaders?stat=${stat}&limit=25`,
      {
        headers: {
          Authorization: `Bearer ${key}`
        }
      }
    );

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: "NBA data unavailable" });
  }
}

export default async function handler(req, res) {
  const key = process.env.NBA_API_KEY;

  if (!key) {
    return res.status(500).json({ error: "API key missing" });
  }

  try {
    const response = await fetch(
      "https://v1.basketball.api-sports.io/players?league=standard&season=2025",
      {
        headers: {
          "x-apisports-key": key
        }
      }
    );

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Could not fetch players" });
  }
}

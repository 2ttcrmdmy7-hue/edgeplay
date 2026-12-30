export default async function handler(req, res) {
  const key = process.env.BBSD_API_KEY;

  if (!key) {
    return res.status(500).json({ error: "Missing API key" });
  }

  try {
    const response = await fetch(
      "https://api.bigballsdata.com/v1/injuries?sport=basketball",
      {
        headers: {
          Authorization: `Bearer ${key}`
        }
      }
    );

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      error: "Injury data unavailable"
    });
  }
}

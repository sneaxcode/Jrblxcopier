export default async function handler(req, res) {
  try {
    const webhook = process.env.WEBHOOK_URL;

    if (!webhook) {
      return res.status(500).json({
        error: "WEBHOOK_URL manquante"
      });
    }

    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(req.body)
    });

    const text = await response.text();
    console.log("Discord status:", response.status);
    console.log("Discord response:", text);

    if (!response.ok) {
      return res.status(response.status).json({
        error: text
      });
    }

    return res.status(200).json({
      success: true
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: err.message
    });
  }
}

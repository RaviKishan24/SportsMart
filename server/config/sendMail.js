// config/sendMail.js
const BREVO_API_KEY = process.env.BREVO_API_KEY;
const SENDER_EMAIL = process.env.SENDER_EMAIL;
const SENDER_NAME = process.env.SENDER_NAME || "SportsMart";

const sendEmailViaBrevo = async ({ to, name, subject, htmlContent, textContent }) => {
  if (!BREVO_API_KEY) {
    throw new Error("BREVO_API_KEY is missing in environment variables");
  }
  if (!SENDER_EMAIL) {
    throw new Error("SENDER_EMAIL is missing in environment variables");
  }
  if (!to || !subject || !htmlContent) {
    throw new Error("sendEmailViaBrevo requires { to, subject, htmlContent }");
  }

  const payload = {
    sender: { name: SENDER_NAME, email: SENDER_EMAIL },
    to: [{ email: to, ...(name ? { name } : {}) }],
    subject,
    htmlContent,
    ...(textContent ? { textContent } : {}),
  };

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": BREVO_API_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000), // fail fast on Vercel
  });

  if (!response.ok) {
    const raw = await response.text();
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = raw;
    }
    console.error("❌ Brevo API Error:", response.status, parsed);
    throw new Error(
      `Failed to send email via Brevo (${response.status}): ${
        parsed?.message || raw || "unknown error"
      }`
    );
  }

  return response.json();
};

module.exports = sendEmailViaBrevo;
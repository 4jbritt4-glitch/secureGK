import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function handler(event) {
  try {
    const data = JSON.parse(event.body);

    await resend.emails.send({
      from: "SecureGK <info@securegk.com>",
      to: ["info@securegk.com"],
      subject: "New Inquiry",
      html: `<p>${data.message}</p>`,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
}
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const payload = await req.json();
        const inquiry = payload.data;

        if (!inquiry) {
            return Response.json({ error: 'No inquiry data' }, { status: 400 });
        }

        const inquiryTypeLabels = {
            recruiting: "Recruiting",
            advising: "College Advising",
            both: "Recruiting & Advising",
            general: "General Inquiry"
        };

        const htmlBody = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 20px;">
  <div style="background: #0f172a; padding: 24px; border-radius: 8px 8px 0 0; text-align: center;">
    <h1 style="color: #4ade80; margin: 0; font-size: 24px; letter-spacing: 2px;">SECURE GK</h1>
    <p style="color: #94a3b8; margin: 6px 0 0; font-size: 13px;">New Inquiry Received</p>
  </div>
  <div style="background: #ffffff; padding: 28px; border-radius: 0 0 8px 8px; border: 1px solid #e2e8f0;">
    
    <h2 style="color: #0f172a; font-size: 16px; border-bottom: 2px solid #4ade80; padding-bottom: 8px; margin-top: 0;">Contact Information</h2>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      <tr><td style="padding: 6px 0; color: #64748b; width: 140px;">Name</td><td style="padding: 6px 0; font-weight: bold; color: #0f172a;">${inquiry.name || "—"}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;">Email</td><td style="padding: 6px 0; color: #0f172a;"><a href="mailto:${inquiry.email}" style="color: #16a34a;">${inquiry.email || "—"}</a></td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;">Phone</td><td style="padding: 6px 0; color: #0f172a;">${inquiry.phone || "—"}</td></tr>
    </table>

    <h2 style="color: #0f172a; font-size: 16px; border-bottom: 2px solid #4ade80; padding-bottom: 8px;">Athlete Details</h2>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      <tr><td style="padding: 6px 0; color: #64748b; width: 140px;">Athlete Name</td><td style="padding: 6px 0; color: #0f172a;">${inquiry.athlete_name || "(same as above)"}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;">Graduation Year</td><td style="padding: 6px 0; color: #0f172a;">${inquiry.graduation_year || "—"}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;">Interest</td><td style="padding: 6px 0; color: #0f172a;">${inquiryTypeLabels[inquiry.inquiry_type] || inquiry.inquiry_type || "—"}</td></tr>
    </table>

    <h2 style="color: #0f172a; font-size: 16px; border-bottom: 2px solid #4ade80; padding-bottom: 8px;">Message</h2>
    <div style="background: #f8fafc; border-left: 3px solid #4ade80; padding: 16px; border-radius: 4px; color: #334155; line-height: 1.6;">
      ${inquiry.message ? inquiry.message.replace(/\n/g, '<br>') : "—"}
    </div>

    <p style="margin-top: 24px; font-size: 12px; color: #94a3b8; text-align: center;">
      Submitted via SecureGK.com · ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })}
    </p>
  </div>
</div>`;

        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: "Secure GK <noreply@securegk.com>",
                to: ["info@securegk.com"],
                subject: `New Inquiry from ${inquiry.name}${inquiry.athlete_name && inquiry.athlete_name !== inquiry.name ? ` (Athlete: ${inquiry.athlete_name})` : ""}`,
                html: htmlBody
            })
        });

        const data = await res.json();

        if (!res.ok) {
            return Response.json({ error: data }, { status: 500 });
        }

        return Response.json({ success: true });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});
import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!resendApiKey) {
    console.error('Missing RESEND_API_KEY');
    return res.status(500).json({ error: 'Email service configuration missing (API Key).' });
  }

  if (!adminEmail) {
    console.error('Missing ADMIN_EMAIL');
    return res.status(500).json({ error: 'Email service configuration missing (Admin Email).' });
  }

  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const resend = new Resend(resendApiKey);

  try {
    console.log(`Attempting to send email to ${adminEmail} via Resend...`);

    const { data, error } = await resend.emails.send({
      from: 'Madurai Tourism <onboarding@resend.dev>',
      to: [adminEmail.trim()],
      subject: `New Contact Form Message from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #1a1a2e; color: #ffffff; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #c9920e 0%, #b8860b 50%, #8B6914 100%); padding: 32px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; color: #1a1a2e;">🛕 New Contact Message</h1>
            <p style="margin: 8px 0 0; color: #1a1a2e; opacity: 0.8;">Madurai Tourism Website</p>
          </div>
          <div style="padding: 32px;">
            <div style="margin-bottom: 20px; padding: 16px; background: rgba(255,255,255,0.05); border-radius: 8px; border-left: 4px solid #c9920e;">
              <p style="margin: 0 0 4px; color: #c9920e; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Name</p>
              <p style="margin: 0; font-size: 16px;">${name}</p>
            </div>
            <div style="margin-bottom: 20px; padding: 16px; background: rgba(255,255,255,0.05); border-radius: 8px; border-left: 4px solid #c9920e;">
              <p style="margin: 0 0 4px; color: #c9920e; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</p>
              <p style="margin: 0; font-size: 16px;"><a href="mailto:${email}" style="color: #e8d5a3;">${email}</a></p>
            </div>
            <div style="margin-bottom: 20px; padding: 16px; background: rgba(255,255,255,0.05); border-radius: 8px; border-left: 4px solid #c9920e;">
              <p style="margin: 0 0 4px; color: #c9920e; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Phone</p>
              <p style="margin: 0; font-size: 16px;">${phone || 'Not provided'}</p>
            </div>
            <div style="margin-bottom: 20px; padding: 16px; background: rgba(255,255,255,0.05); border-radius: 8px; border-left: 4px solid #c9920e;">
              <p style="margin: 0 0 4px; color: #c9920e; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Message</p>
              <p style="margin: 0; font-size: 16px; line-height: 1.6;">${message}</p>
            </div>
          </div>
          <div style="padding: 16px 32px; background: rgba(255,255,255,0.03); text-align: center; border-top: 1px solid rgba(255,255,255,0.1);">
            <p style="margin: 0; font-size: 12px; color: rgba(255,255,255,0.4);">Sent from Madurai Tourism contact form</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', JSON.stringify(error, null, 2));
      return res.status(422).json({ error: error.message, details: error });
    }

    console.log('Email sent successfully:', data.id);
    return res.status(200).json({ success: true, data });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Internal server error.', details: err.message });
  }
}

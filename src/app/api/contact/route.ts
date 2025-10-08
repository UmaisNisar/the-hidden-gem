import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

// Sanitize text for HTML output
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Validate the input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Prepare email content
    const plainText = `
Name: ${name}
Email: ${email}

Message:
${message}
    `;

    const htmlContent = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Hidden Gem – Photography & Videography Inquiry</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #000000; color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
    <!-- Outer wrapper with pure black background -->
    <div style="width: 100%; background-color: #000000; padding: 32px 0;">
      <!-- Main email container -->
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width: 600px; margin: 0 auto;">
        <!-- Header -->
        <tr>
          <td align="center" style="padding: 0 20px 40px;">
            <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: 0.025em;">
              The Hidden Gem
              <span style="display: block; color: #777777; font-size: 16px; font-weight: 500; margin-top: 8px;">
                Photography & Videography Inquiry
              </span>
            </h1>
          </td>
        </tr>
        
        <!-- Content Container -->
        <tr>
          <td style="padding: 0 20px;">
            <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
              <!-- Name Section -->
              <tr>
                <td style="padding: 24px; background-color: #ffffff; border: 1px solid #333333; border-radius: 12px;">
                  <p style="margin: 0; font-size: 14px; color: #777777; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Name</p>
                  <p style="margin: 8px 0 0 0; font-size: 16px; color: #000000;">${escapeHtml(name)}</p>
                </td>
              </tr>
              
              <!-- Spacer -->
              <tr><td style="padding: 12px;"></td></tr>
              
              <!-- Email Section -->
              <tr>
                <td style="padding: 24px; background-color: #ffffff; border: 1px solid #333333; border-radius: 12px;">
                  <p style="margin: 0; font-size: 14px; color: #777777; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Email</p>
                  <p style="margin: 8px 0 0 0; font-size: 16px; color: #000000;">
                    <a href="mailto:${escapeHtml(email)}" style="color: #000000; text-decoration: none;">${escapeHtml(email)}</a>
                  </p>
                </td>
              </tr>
              
              <!-- Spacer -->
              <tr><td style="padding: 12px;"></td></tr>
              
              <!-- Message Section -->
              <tr>
                <td style="padding: 24px; background-color: #ffffff; border: 1px solid #333333; border-radius: 12px;">
                  <p style="margin: 0; font-size: 14px; color: #777777; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
                  <div style="margin: 8px 0 0 0; font-size: 16px; color: #000000; line-height: 1.6;">
                    ${message.split('\n').map((line: string) => 
                      `<p style="margin: 0 0 8px 0;">${escapeHtml(line) || '&nbsp;'}</p>`
                    ).join('')}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        
        <!-- Footer -->
        <tr>
          <td style="padding: 40px 20px 0; text-align: center;">
            <p style="margin: 0; color: #777777; font-size: 14px; font-weight: 500;">This message was sent from The Hidden Gem portfolio site</p>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>
    `;

    // Send email using Resend
    const { data } = await resend.emails.send({
      from: 'The Hidden Gem <onboarding@resend.dev>',
      to: 'umais.nisar01@gmail.com', // Replace with your email
      subject: 'New Sports Media Inquiry – The Hidden Gem',
      text: plainText,
      html: htmlContent,
    });

    if (!data) {
      throw new Error('Failed to send email');
    }

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Error sending message' },
      { status: 500 }
    );
  }
}
export const getEmailTemplate = (email) => {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      /* Reset for email clients */
      body { margin: 0; padding: 0; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; background-color: #f8fafc; }
      img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
      table { border-collapse: collapse !important; }
      
      /* Responsive styles */
      @media screen and (max-width: 600px) {
        .container { width: 100% !important; padding: 10px !important; }
        .content { padding: 20px !important; }
      }
    </style>
  </head>
  <body>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f8fafc; padding: 40px 0;">
      <tr>
        <td align="center">
          <table border="0" cellpadding="0" cellspacing="0" width="600" class="container" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
            
            <tr>
              <td align="center" style="background-color: #6366f1; padding: 40px 20px;">
                <h1 style="color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">
                  Almost there! 📧
                </h1>
              </td>
            </tr>

            <tr>
              <td class="content" style="padding: 40px; text-align: center; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #334155;">
                <p style="font-size: 18px; line-height: 1.6; margin-bottom: 24px;">
                  Thanks for subscribing to our newsletter, <strong>${email}</strong>! 
                </p>
                <p style="font-size: 16px; line-height: 1.6; color: #64748b; margin-bottom: 32px;">
                  We’ll send you the latest updates, curated content, and exclusive deals right to your inbox. Please confirm your email to get started.
                </p>
                
                <p style="font-size: 14px; color: #94a3b8; margin-top: 32px;">
                  If you didn’t sign up for this, you can safely ignore this email.
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding: 20px; background-color: #f1f5f9; text-align: center; font-family: Helvetica, Arial, sans-serif; font-size: 12px; color: #94a3b8;">
                <p style="margin: 0 0 8px 0;">© 2026 Your Brand Inc. | 123 Tech Lane, Silicon Valley</p>
                <p style="margin: 0;">
                  <a href="#" style="color: #6366f1; text-decoration: none;">Privacy Policy</a> • 
                  <a href="#" style="color: #6366f1; text-decoration: none;">Unsubscribe</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};
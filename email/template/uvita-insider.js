const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const uvitaInsiderCommonTemplate = (fields) => {
  const rows = Object.entries(fields || {})
    .map(([key, value]) => {
      const safeKey = escapeHtml((key || '').toString().trim());
      const safeValue = escapeHtml((value || '').toString().trim()).replace(/\n/g, '<br>');
      return `
      <tr style="border-bottom: 1px solid #eaeaea;">
        <td style="padding: 16px 12px 16px 0; font-weight: 600; color: #0f3d57; font-size: 13px; vertical-align: top; width: 30%;">
          ${safeKey}
        </td>
        <td style="padding: 16px 0 16px 12px; color: #1e293b; font-size: 15px; line-height: 1.5; vertical-align: top; width: 70%;">
          ${safeValue}
        </td>
      </tr>`;
    })
    .join('');

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin: 0; padding: 0; background-color: #f4f7f9; font-family: Arial, Helvetica, sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
      <tr>
        <td align="center" style="padding: 24px;">
          <table width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; width: 100%; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(15, 61, 87, 0.08);">
            <tr>
              <td style="background: #0f3d57; padding: 28px 36px; border-bottom: 3px solid #e06d53;">
                <p style="margin: 0; color: #9ad8e3; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;">
                  Uvita Insider
                </p>
                <h1 style="margin: 8px 0 0 0; color: #ffffff; font-size: 22px; font-weight: 700;">
                  Nuevo mensaje de contacto
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 24px 36px 36px 36px;">
                <table width="100%" cellspacing="0" cellpadding="0">
                  ${rows}
                </table>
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

module.exports = { uvitaInsiderCommonTemplate };

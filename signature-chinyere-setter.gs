/**
 * Sets Chinyere Nzeh's mailbox signature to the exact coded HTML via the Gmail API.
 * Same method as the locked v14 signature-setter block used on all SCDI mailboxes.
 * Run once, signed in as chinyere.n@simoninitiative.com.
 */
var SIG_HTML = `<table cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #dfe5e3;">
  <tr>
    <td style="padding:18px 20px 14px 20px;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align:middle;padding-right:16px;">
            <a href="https://www.simoninitiative.com" style="text-decoration:none;"><img src="https://www.simoninitiative.com/images/scdi-logo-his.png" alt="SCDI" width="100" height="100" style="display:block;border:0;"></a>
          </td>
          <td style="vertical-align:middle;">
            <div style="font-size:23px;font-weight:900;color:#0b3d91;line-height:1.15;">Chinyere Nzeh</div>
            <div style="font-size:14px;font-weight:900;color:#444c4a;margin-top:2px;">UK Volunteer Representative</div>
            <div style="font-size:15px;font-weight:900;color:#0b3d91;margin-top:7px;">Simon Community Development Initiative (SCDI)</div>
            <div style="font-size:13px;font-weight:bold;font-style:italic;color:#f26522;margin-top:1px;">&ldquo;Carried Forward, Together&rdquo;</div>
            <div style="font-size:12.5px;font-weight:bold;color:#444c4a;margin-top:3px;">Leicester, United Kingdom</div>
          </td>
        </tr>
      </table>`;

function setSignature() {
  var email = 'chinyere.n@simoninitiative.com';
  var url = 'https://gmail.googleapis.com/gmail/v1/users/me/settings/sendAs/' + encodeURIComponent(email);
  var res = UrlFetchApp.fetch(url, {
    method: 'patch',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: JSON.stringify({ signature: SIG_HTML }),
    muteHttpExceptions: true
  });
  console.log('setSignature HTTP ' + res.getResponseCode());
  if (res.getResponseCode() !== 200) throw new Error(res.getContentText());
  console.log('Signature set by code for ' + email);
}

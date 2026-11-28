function setSignature() {
  var SIG_HTML = UrlFetchApp.fetch('https://raw.githubusercontent.com/SimonDev2026/scdi-signature-preview/main/sig-chinyere.html').getContentText();
  var email = 'chinyere.n@simoninitiative.com';
  var url = 'https://gmail.googleapis.com/gmail/v1/users/me/settings/sendAs/' + encodeURIComponent(email);
  var res = UrlFetchApp.fetch(url, {
    method: 'patch',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: JSON.stringify({ signature: SIG_HTML }),
    muteHttpExceptions: true
  });
  console.log('SIG len: ' + SIG_HTML.length);
  console.log('setSignature HTTP ' + res.getResponseCode());
  if (res.getResponseCode() !== 200) throw new Error(res.getContentText());
  console.log('Signature set by code for ' + email);
}

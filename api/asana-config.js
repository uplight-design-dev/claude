/* Tells the page whether Asana sign-in is set up. The client ID is public by design. */
module.exports = function (req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ clientId: process.env.ASANA_CLIENT_ID || '', scope: process.env.ASANA_SCOPES || '' });
};

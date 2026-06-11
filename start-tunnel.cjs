const localtunnel = require('localtunnel');
(async () => {
  try {
    const tunnel = await localtunnel({ port: 5173, subdomain: '' });
    console.log('TUNNEL_URL:' + tunnel.url);
  } catch (e) {
    console.error('ERROR:' + e.message);
  }
})();

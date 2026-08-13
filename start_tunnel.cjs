const localtunnel = require('localtunnel');
const fs = require('fs');

(async () => {
  try {
    const tunnel = await localtunnel({ port: 5173 });
    const urlMessage = `LIVE PUBLIC PREVIEW URL: ${tunnel.url}`;
    console.log(urlMessage);
    fs.writeFileSync('preview_url.txt', urlMessage);
    
    // Keep process alive indefinitely
    setInterval(() => {}, 1000);

    tunnel.on('close', () => {
      console.log('Tunnel closed');
    });
  } catch (err) {
    console.error('Tunnel error:', err);
    fs.writeFileSync('preview_url.txt', `Error: ${err.message}`);
  }
})();

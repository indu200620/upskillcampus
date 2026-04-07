const localtunnel = require('localtunnel');
const fs = require('fs');

async function startTunnel() {
  try {
    const tunnel = await localtunnel({ port: 3000 });
    console.log(`TUNNEL URL: ${tunnel.url}`);
    
    // Write URL to file to easily read it
    fs.writeFileSync('tunnel_output.txt', tunnel.url);

    tunnel.on('close', () => {
      console.log('Tunnel closed naturally. Restarting in 3 seconds...');
      setTimeout(startTunnel, 3000);
    });
    
    tunnel.on('error', (err) => {
      console.error('Tunnel error:', err);
      tunnel.close();
    });
    
  } catch(e) {
    console.error('Failed to start tunnel:', e);
    setTimeout(startTunnel, 5000);
  }
}

startTunnel();

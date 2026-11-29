const { spawn } = require('child_process');

const edge = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
  '--headless=new',
  '--remote-debugging-port=9364',
  '--no-first-run',
  '--no-default-browser-check',
  '--window-size=1440,900',
  'http://localhost:5173'
]);

setTimeout(async () => {
  try {
    const res = await fetch('http://127.0.0.1:9364/json');
    const tabs = await res.json();
    const tab = tabs.find(t => t.url.includes('5173')) || tabs[0];
    if (tab && tab.webSocketDebuggerUrl) {
      const ws = new WebSocket(tab.webSocketDebuggerUrl);
      ws.onopen = () => {
        ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
        ws.send(JSON.stringify({ id: 2, method: 'Log.enable' }));
        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 3,
            method: 'Runtime.evaluate',
            params: {
              expression: `(() => {
                return JSON.stringify({
                  errors: window.__errors || [],
                  charsCount: document.querySelectorAll('.char-shifit').length,
                  timeline: window.masterTl ? 'exists' : 'no'
                });
              })()`
            }
          }));
        }, 1500);
      };
      ws.onmessage = (msg) => {
        const data = JSON.parse(msg.data);
        if (data.method === 'Runtime.consoleAPICalled') {
          console.log('CONSOLE:', data.params.type, data.params.args.map(a => a.value || a.description).join(' '));
        }
        if (data.method === 'Runtime.exceptionThrown') {
          console.log('EXCEPTION:', JSON.stringify(data.params.exceptionDetails));
        }
        if (data.id === 3 && data.result) {
          console.log('STATUS:', data.result.result.value);
          ws.close();
          edge.kill();
          process.exit(0);
        }
      };
    }
  } catch (e) {
    console.error(e);
    edge.kill();
    process.exit(1);
  }
}, 1500);

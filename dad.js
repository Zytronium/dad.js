
// Override console.log to output to the web terminal
const terminalOutput = document.getElementById('terminal-output');
const originalConsoleLog = console.log;

console.log = function(...args) {
  // Call original console.log
  originalConsoleLog.apply(console, args);

  // Format and display in web terminal
  const line = document.createElement('div');
  line.className = 'terminal-line';

  // Convert arguments to string
  const text = args.map(arg => {
    if (typeof arg === 'object') {
      try {
        return JSON.stringify(arg, null, 2);
      } catch (e) {
        return String(arg);
      }
    }
    return String(arg);
  }).join(' ');

  line.textContent = text;
  terminalOutput.appendChild(line);

  // Auto-scroll to bottom
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};

// Also override console.error, console.warn, console.info
const originalConsoleError = console.error;
console.error = function(...args) {
  originalConsoleError.apply(console, args);
  const line = document.createElement('div');
  line.className = 'terminal-line text-red-400';
  line.textContent = '[ERROR] ' + args.join(' ');
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};

const originalConsoleWarn = console.warn;
console.warn = function(...args) {
  originalConsoleWarn.apply(console, args);
  const line = document.createElement('div');
  line.className = 'terminal-line text-yellow-400';
  line.textContent = '[WARN] ' + args.join(' ');
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};

const originalConsoleInfo = console.info;
console.info = function(...args) {
  originalConsoleInfo.apply(console, args);
  const line = document.createElement('div');
  line.className = 'terminal-line text-slate-200';
  line.textContent = '[INFO] ' + args.join(' ');
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms * 0.2));
}

async function dad() {
  while (true) {
    console.log("Dad is searching for the milk...");
    await sleep(2000);
  }
}

(async () => {
  console.warn('dad.exe: Incompatible file type for web interface... Translating to JavaScript...');
  await sleep(500);
  console.info('Done! dad.js loaded.');
  await sleep(1000)
  console.log('dad.js is running...');
  await sleep(1000);
  await sleep(2000);
  console.log("Dad has left to get the milk.")
  await sleep(1000);
  console.log("Dad will come back when he has found the milk.")
  await sleep(2000);
  await dad();

})();
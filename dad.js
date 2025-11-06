// Override console.log to output to the web terminal
const terminalOutput = document.getElementById('terminal-output');
const originalConsoleLog = console.log;

// time conversion constants
const HOURS_PER_YEAR = 8760;
const HOURS_PER_MONTH = 730;
const HOURS_PER_WEEK = 168;
const HOURS_PER_DAY = 24;

// list of store items dad may find at the store, none of which are milk
const STORE_ITEMS = [
  "cookie dough", "book", "bacon", "batteries", "fruit", "a new life",
  "a new family", "cheese", "very large cow", "expired eggs", "dog toy",
  "nuclear missile", "another toy", "chocolate", "orange juice", "iPhone",
  "gift cards", "a krabby patty from the Rusty Krab", "computer errors",
  "almond milk"
];

let time = 1;

console.log = function (...args) {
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
console.error = function (...args) {
  originalConsoleError.apply(console, args);
  const line = document.createElement('div');
  line.className = 'terminal-line text-red-400';
  line.textContent = '[ERROR] ' + args.join(' ');
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};

const originalConsoleWarn = console.warn;
console.warn = function (...args) {
  originalConsoleWarn.apply(console, args);
  const line = document.createElement('div');
  line.className = 'terminal-line text-yellow-400';
  line.textContent = '[WARN] ' + args.join(' ');
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};

const originalConsoleInfo = console.info;
console.info = function (...args) {
  originalConsoleInfo.apply(console, args);
  const line = document.createElement('div');
  line.className = 'terminal-line text-slate-200';
  line.textContent = '[INFO] ' + args.join(' ');
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getTimeElapsed() {
  let t = time; // Use a local copy instead of modifying the global

  if (t === 0) {
    return "0 hours";
  }

  const years = Math.floor(t / HOURS_PER_YEAR);
  t %= HOURS_PER_YEAR;
  const months = Math.floor(t / HOURS_PER_MONTH);
  t %= HOURS_PER_MONTH;
  const weeks = Math.floor(t / HOURS_PER_WEEK);
  t %= HOURS_PER_WEEK;
  const days = Math.floor(t / HOURS_PER_DAY);
  t %= HOURS_PER_DAY;
  const hours = t;

  const parts = [];
  if (years > 0) parts.push(pluralize(years, "year"));
  if (months > 0) parts.push(pluralize(months, "month"));
  if (weeks > 0) parts.push(pluralize(weeks, "week"));
  if (days > 0) parts.push(pluralize(days, "day"));
  if (hours > 0) parts.push(pluralize(hours, "hour"));

  if (parts.length === 0) return "0 hours";
  if (parts.length === 1) return parts[0];

  const last = parts.pop();
  return `${parts.join(", ")} and ${last}`;
}

function pluralize(count, word) {
  return count === 1 ? `${count} ${word}` : `${count} ${word}s`;
}


async function dad() {
  while (true) {
    console.log(`Dad is searching for the milk... (time elapsed: ${getTimeElapsed()})`);
    await sleep(2000);
    time ++;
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

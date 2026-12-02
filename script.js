const N = 5;
const EATING_TIME = 5000; // 5 seconds – long enough to create another request

// State
let states = Array(N).fill('thinking'); // thinking | hungry | eating
let chopsticks = Array(N).fill(null);   // owner index or null
let timers = Array(N).fill(null);

// Helpers
const left = i => i;
const right = i => (i + 1) % N;

function canEat(i) {
  return chopsticks[left(i)] === null && chopsticks[right(i)] === null;
}

function log(msg, type = '') {
  const el = document.getElementById('log');
  const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
  const entry = document.createElement('div');
  entry.className = 'log-entry ' + type;
  entry.innerHTML = `<span class="time">[${time}]</span>${msg}`;
  el.prepend(entry);
  // keep only last ~40 entries
  while (el.children.length > 40) el.removeChild(el.lastChild);
}

function takeChopsticks(i) {
  chopsticks[left(i)] = i;
  chopsticks[right(i)] = i;
  states[i] = 'eating';
  updateUI();
  log(`Philosopher ${i + 1} picked up both chopsticks and started eating`, 'eating');

  timers[i] = setTimeout(() => {
    release(i);
  }, EATING_TIME);
}

function release(i) {
  chopsticks[left(i)] = null;
  chopsticks[right(i)] = null;
  states[i] = 'thinking';
  timers[i] = null;
  updateUI();
  log(`Philosopher ${i + 1} finished eating and released chopsticks`, 'release');

  // Try to serve any waiting (hungry) philosophers
  // Check in order so the behavior is deterministic
  for (let j = 0; j < N; j++) {
    if (states[j] === 'hungry' && canEat(j)) {
      takeChopsticks(j);
    }
  }
}

function makeHungry(i) {
  if (states[i] !== 'thinking') return;

  states[i] = 'hungry';
  updateUI();
  log(`Philosopher ${i + 1} is now hungry and requesting chopsticks`, 'hungry');

  if (canEat(i)) {
    takeChopsticks(i);
  } else {
    log(`Philosopher ${i + 1} must wait – at least one required chopstick is held`, 'wait');
  }
}

function restart() {
  // Clear all timers
  timers.forEach(t => { if (t) clearTimeout(t); });
  timers = Array(N).fill(null);

  states = Array(N).fill('thinking');
  chopsticks = Array(N).fill(null);

  document.getElementById('log').innerHTML = '';
  log('Simulation restarted – all philosophers are thinking');
  updateUI();
}

function updateUI() {
  // Philosophers
  const container = document.getElementById('philosophers');
  container.innerHTML = '';

  for (let i = 0; i < N; i++) {
    const state = states[i];
    const card = document.createElement('div');
    card.className = `philosopher ${state}`;

    const leftCS = left(i);
    const rightCS = right(i);
    let csText = '';
    if (state === 'eating') {
      csText = `Holding chopsticks ${leftCS + 1} & ${rightCS + 1}`;
    } else if (state === 'hungry') {
      csText = `Waiting for chopsticks ${leftCS + 1} & ${rightCS + 1}`;
    } else {
      csText = `Needs chopsticks ${leftCS + 1} & ${rightCS + 1}`;
    }

    card.innerHTML = `
      <div class="philo-emoji">${state === 'eating' ? '😋' : state === 'hungry' ? '😐' : '🤔'}</div>
      <div class="philo-name">Philosopher ${i + 1}</div>
      <div class="philo-state">${state}</div>
      <div class="philo-chopsticks">${csText}</div>
      <button class="btn-hungry" onclick="makeHungry(${i})" 
        ${state !== 'thinking' ? 'disabled' : ''}>
        ${state === 'thinking' ? 'Make Hungry' : state === 'hungry' ? 'Waiting...' : 'Eating...'}
      </button>
    `;
    container.appendChild(card);
  }

  // Chopsticks status
  const csContainer = document.getElementById('chopsticks');
  csContainer.innerHTML = '';
  for (let i = 0; i < N; i++) {
    const owner = chopsticks[i];
    const div = document.createElement('div');
    div.className = `chopstick ${owner === null ? 'free' : 'held'}`;
    div.textContent = owner === null
      ? `Chopstick ${i + 1}: Free`
      : `Chopstick ${i + 1}: Held by P${owner + 1}`;
    csContainer.appendChild(div);
  }
}

// Initial render
updateUI();
log('Simulation ready. Click "Make Hungry" on any philosopher.');

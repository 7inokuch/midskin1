const $ = (id) => document.getElementById(id);

const profileForm = $('profile-form');
const recommendations = $('recommendations');
profileForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const flavor = $('flavor').value;
  const size = $('size').value;
  const mood = $('mood').value || 'balanced';
  const locationBoost = $('location-consent').checked ? ' + local weather boost enabled' : '';
  recommendations.textContent = `Profile matched: ${size} ${flavor.toLowerCase()} roast for a ${mood} mood${locationBoost}. Loyalty path: “Neighborhood Explorer” unlocked.`;
});

const simText = $('sim-text');
const shopView = $('shop-view');
const spotDescriptions = {
  'entrance': ['You are at the entrance with aroma sensors active.', '20%', '20%'],
  'menu-wall': ['Interactive menu wall shows adaptive specials.', '70%', '20%'],
  'brew-bar': ['Baristas are pulling shots with precision telemetry.', '40%', '60%'],
  'pickup': ['Pickup counter predicts your arrival time in 3 min.', '75%', '65%'],
};

document.querySelectorAll('[data-spot]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const [text, x, y] = spotDescriptions[btn.dataset.spot];
    simText.textContent = text;
    shopView.style.setProperty('--x', x);
    shopView.style.setProperty('--y', y);
  });
});

$('virtual-order').addEventListener('click', () => {
  simText.textContent = 'Virtual Order: Oat milk cappuccino queued. Visualizing prep sequence...';
});

$('optimize-menu').addEventListener('click', () => {
  const weather = $('weather').value;
  const time = $('timeofday').value;
  const buzz = $('social-buzz').value;
  const li = [
    `${time} pick: ${weather === 'Cold' ? 'Cinnamon Flat White' : 'Yuzu Spark Cold Brew'}`,
    `Social special from ${buzz}: Algorithmic “Cloud Foam Nova”`,
    `Seasonal smart-pairing: Pistachio croissant + single-origin pour-over`,
  ];
  $('menu-results').innerHTML = li.map((item) => `<li>${item}</li>`).join('');
});

let points = 0;
const pointsEl = $('points');
const badgeEl = $('badge');
function updateBadge() {
  badgeEl.textContent = points >= 100 ? 'Roastmaster Elite' : points >= 50 ? 'Crema Champion' : 'Bean Novice';
}
$('daily-checkin').addEventListener('click', () => { points += 10; pointsEl.textContent = points; updateBadge(); });
$('coffee-quiz').addEventListener('click', () => { points += 25; pointsEl.textContent = points; updateBadge(); });

$('ar-markers').querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => {
    $('ar-output').textContent = `AR overlay active at ${btn.dataset.ar}: 3D caramel cortado projected. Tap-to-order enabled.`;
  });
});

let ledgerCount = 0;
$('add-ledger-entry').addEventListener('click', () => {
  ledgerCount += 1;
  const hash = crypto.randomUUID().split('-')[0];
  const item = document.createElement('li');
  item.textContent = `Block #${ledgerCount}: Order status updated • hash ${hash}`;
  $('ledger').prepend(item);
});

let fontScale = 16;
$('font-up').addEventListener('click', () => {
  fontScale = Math.min(fontScale + 1, 22);
  document.documentElement.style.fontSize = `${fontScale}px`;
});
$('font-down').addEventListener('click', () => {
  fontScale = Math.max(fontScale - 1, 14);
  document.documentElement.style.fontSize = `${fontScale}px`;
});
$('toggle-contrast').addEventListener('click', () => document.body.classList.toggle('high-contrast'));

let lastPanelText = 'Midskin accessibility assistant ready.';
document.querySelectorAll('.panel').forEach((panel) => {
  panel.addEventListener('click', () => {
    lastPanelText = panel.innerText.slice(0, 220);
  });
});
$('tts').addEventListener('click', () => {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(lastPanelText);
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
  }
});

$('predict-stock').addEventListener('click', () => {
  const base = 220;
  const weatherFactor = ['Cold', 'Rainy'].includes($('weather').value) ? 1.2 : 0.9;
  const weekendBoost = 1.15;
  const result = Math.round(base * weatherFactor * weekendBoost);
  $('stock-output').textContent = `Forecast: ${result}kg beans for next 7 days. Suggest reorder threshold: ${Math.round(result * 0.35)}kg.`;
});

$('feedback-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const note = $('sentiment').value.toLowerCase();
  const foam = Number($('foam').value);
  const score = (note.includes('love') ? 2 : 0) + (note.includes('slow') ? -2 : 0) + (foam >= 8 ? 2 : 0);
  const mood = score >= 3 ? 'positive' : score <= -1 ? 'negative' : 'mixed';
  $('feedback-output').textContent = `Sentiment: ${mood}. AI follow-up: ${mood === 'negative' ? 'Priority recovery voucher issued.' : 'Invite to taste-lab event sent.'}`;
});

$('load-events').addEventListener('click', () => {
  const events = [
    'Latte Art Night • Friday 7PM • 15% local-member discount',
    'Neighborhood Open Mic • Saturday 6PM • Free drip refill',
    'Sunday Bean Market • Local roasters pop-up',
  ];
  $('events').innerHTML = events.map((event) => `<li>${event}</li>`).join('');
});

let total = 0;
document.querySelectorAll('[data-cost]').forEach((btn) => {
  btn.addEventListener('click', () => {
    total += Number(btn.dataset.cost);
    $('micro-output').textContent = `Cart total: $${total.toFixed(2)} for precision customizations.`;
  });
});

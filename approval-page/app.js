// Configuration — update these values before deploying
const CONFIG = {
  makeWebhookApprove: 'https://hook.make.com/YOUR_APPROVE_WEBHOOK_ID',
  makeWebhookCorrection: 'https://hook.make.com/YOUR_CORRECTION_WEBHOOK_ID',
  affiliateLinks: {
    black: { label: 'Black Frame (Amazon)', url: 'YOUR_BLACK_FRAME_AFFILIATE_URL' },
    silver: { label: 'Silver Frame (Amazon)', url: 'YOUR_SILVER_FRAME_AFFILIATE_URL' },
    wood: { label: 'Wood Frame (Amazon)', url: 'YOUR_WOOD_FRAME_AFFILIATE_URL' },
    gold: { label: 'Gold Frame (Amazon)', url: 'YOUR_GOLD_FRAME_AFFILIATE_URL' },
  },
  // Calendar grid layout — pixel percentages relative to image dimensions
  // Update these to match your actual Canva template layout
  // Format: { month: N, day: D, x: leftPct, y: topPct, w: widthPct, h: heightPct }
  // x/y/w/h are 0–100 percentages of the calendar image dimensions
  gridCells: [] // Populated by generateGrid() below
};

// Generate the grid of clickable cells based on your template layout.
// This function must be updated to match your actual Canva template design.
// These values are examples for a 3-column x 4-row month layout.
function generateGrid() {
  const cells = [];
  const monthCols = 3;
  const monthRows = 4;
  const monthW = 100 / monthCols;
  const monthH = 100 / monthRows;
  const headerH = 3;
  const dayCols = 7;
  const dayRows = 5;
  const dayW = monthW / dayCols;
  const dayH = (monthH - headerH) / dayRows;

  for (let mRow = 0; mRow < monthRows; mRow++) {
    for (let mCol = 0; mCol < monthCols; mCol++) {
      const monthNum = mRow * monthCols + mCol + 1;
      const mX = mCol * monthW;
      const mY = mRow * monthH;
      for (let dRow = 0; dRow < dayRows; dRow++) {
        for (let dCol = 0; dCol < dayCols; dCol++) {
          const dayNum = dRow * dayCols + dCol + 1;
          cells.push({
            month: monthNum,
            day: dayNum,
            x: mX + dCol * dayW,
            y: mY + headerH + dRow * dayH,
            w: dayW,
            h: dayH
          });
        }
      }
    }
  }
  return cells;
}

// State
let orderData = null;
let corrections = [];
let selectedFrame = 'none';

// Init
async function init() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  if (!token) { document.getElementById('app').innerHTML = '<p>Invalid link.</p>'; return; }

  // Fetch order data from Make.com (set up a Make.com webhook that returns order JSON when given a token)
  const res = await fetch(`https://hook.make.com/YOUR_DATA_FETCH_WEBHOOK?token=${token}`);
  orderData = await res.json();

  document.getElementById('calendar-img').src = orderData.calendarImageUrl;
  buildCorrectionGrid();
  startCountdown(orderData.approvalDeadline);
}

function buildCorrectionGrid() {
  const grid = document.getElementById('correction-grid');
  const cells = generateGrid();
  cells.forEach(cell => {
    const div = document.createElement('div');
    div.className = 'correction-cell';
    div.style.left = cell.x + '%';
    div.style.top = cell.y + '%';
    div.style.width = cell.w + '%';
    div.style.height = cell.h + '%';
    div.dataset.month = cell.month;
    div.dataset.day = cell.day;
    div.onclick = () => openCorrectionModal(cell.month, cell.day);
    grid.appendChild(div);
  });
}

function selectFrame(frame) {
  selectedFrame = frame;
  document.querySelectorAll('.frame-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-frame="${frame}"]`).classList.add('active');
  const overlay = document.getElementById('frame-overlay');
  if (frame === 'none') {
    overlay.style.display = 'none';
    document.getElementById('frame-affiliate-links').style.display = 'none';
  } else {
    overlay.src = `frames/${frame}.png`;
    overlay.style.display = 'block';
    const links = document.getElementById('frame-affiliate-links');
    links.style.display = 'block';
    const container = document.getElementById('affiliate-link-container');
    const link = CONFIG.affiliateLinks[frame];
    container.innerHTML = `<a href="${link.url}" target="_blank" rel="noopener">${link.label} →</a>`;
  }
}

let activeCell = null;

function openCorrectionModal(month, day) {
  activeCell = { month, day };
  document.getElementById('modal-title').textContent = `Correction for Month ${month}, Day ${day}`;
  const existing = corrections.find(c => c.month === month && c.day === day);
  document.getElementById('current-text').textContent = existing ? existing.correction : '(no correction yet)';
  document.getElementById('correction-input').value = '';
  document.getElementById('correction-modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('correction-modal').style.display = 'none';
  activeCell = null;
}

function submitCorrection() {
  const text = document.getElementById('correction-input').value.trim();
  if (!text) return;
  const existing = corrections.findIndex(c => c.month === activeCell.month && c.day === activeCell.day);
  if (existing >= 0) {
    corrections[existing].correction = text;
  } else {
    corrections.push({ month: activeCell.month, day: activeCell.day, correction: text });
  }
  document.querySelectorAll('.correction-cell').forEach(el => {
    if (parseInt(el.dataset.month) === activeCell.month && parseInt(el.dataset.day) === activeCell.day) {
      el.classList.add('has-correction');
    }
  });
  updateCorrectionsList();
  closeModal();

  fetch(CONFIG.makeWebhookCorrection, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: orderData.token, month: activeCell.month, day: activeCell.day, correction: text })
  });
}

function updateCorrectionsList() {
  const panel = document.getElementById('corrections-panel');
  const list = document.getElementById('corrections-list');
  if (corrections.length === 0) { panel.style.display = 'none'; return; }
  panel.style.display = 'block';
  list.innerHTML = corrections.map(c =>
    `<li>Month ${c.month}, Day ${c.day}: "${c.correction}"</li>`
  ).join('');
}

function submitApproval() {
  if (corrections.length > 0) {
    if (!confirm(`You have ${corrections.length} correction(s) pending. Are you sure you want to approve? The corrections have already been sent to our team.`)) return;
  }
  fetch(CONFIG.makeWebhookApprove, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: orderData.token, approved: true, frame: selectedFrame })
  }).then(() => {
    document.getElementById('correction-modal').style.display = 'none';
    const modal = document.getElementById('confirm-modal');
    const links = Object.values(CONFIG.affiliateLinks)
      .map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
      .join('<br>');
    document.getElementById('confirm-affiliate-links').innerHTML = links;
    modal.style.display = 'flex';
  });
}

function startCountdown(deadlineISO) {
  const deadline = new Date(deadlineISO);
  const el = document.getElementById('time-remaining');
  function update() {
    const diff = deadline - new Date();
    if (diff <= 0) { el.textContent = '0 hours'; return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    el.textContent = `${h}h ${m}m`;
  }
  update();
  setInterval(update, 60000);
}

init();

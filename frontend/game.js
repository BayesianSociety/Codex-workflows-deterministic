(() => {
  const ROUND_DURATION = 20;
  const bug = document.getElementById('bug');
  const arena = document.getElementById('gameArena');
  const startBtn = document.getElementById('startBtn');
  const submitBtn = document.getElementById('submitBtn');
  const timeValue = document.getElementById('timeValue');
  const timeStatus = document.getElementById('timeStatus');
  const scoreValue = document.getElementById('scoreValue');
  const controlStatus = document.getElementById('controlStatus');
  const playerNameInput = document.getElementById('playerName');
  const overlay = document.getElementById('arenaOverlay');
  const overlayTitle = overlay.querySelector('.overlay-title');
  const overlayScore = overlay.querySelector('.overlay-score');
  const overlayRestart = overlay.querySelector('[data-action="restart"]');
  const overlaySubmit = overlay.querySelector('[data-action="submit"]');
  const leaderboardList = document.getElementById('leaderboardList');
  const leaderboardStatus = document.getElementById('leaderboardStatus');
  const refreshLeaderboardBtn = document.getElementById('refreshLeaderboard');
  const roundAnnouncer = document.getElementById('roundAnnouncer');
  const timerCard = document.getElementById('timerCard');
  const scoreCard = document.getElementById('scoreCard');

  let score = 0;
  let timeLeft = ROUND_DURATION;
  let timerInterval = null;
  let moveTimeout = null;
  let roundActive = false;

  function startRound() {
    if (roundActive) return;
    roundActive = true;
    score = 0;
    timeLeft = ROUND_DURATION;
    updateScoreDisplay();
    updateTimerDisplay();
    timeStatus.textContent = 'Go!';
    toggleOverlay(false);
    toggleSubmitAvailability();
    startBtn.textContent = 'Hunt Running';
    startBtn.disabled = true;
    applyCardState(false);
    setControlMessage('Hunt underway – catch that bug!', 'info');
    moveBug();
    queueBugMove();
    timerInterval = window.setInterval(() => {
      timeLeft -= 1;
      updateTimerDisplay();
      if (timeLeft <= 0) {
        endRound();
      }
    }, 1000);
  }

  function endRound() {
    if (!roundActive) return;
    roundActive = false;
    window.clearInterval(timerInterval);
    window.clearTimeout(moveTimeout);
    startBtn.textContent = 'Restart Hunt';
    startBtn.disabled = false;
    applyCardState(true);
    toggleSubmitAvailability();
    const message = `Round complete — you caught ${score} ${score === 1 ? 'bug' : 'bugs'}!`;
    overlayTitle.textContent = 'Time!';
    overlayScore.textContent = message;
    toggleOverlay(true);
    overlaySubmit.disabled = score === 0;
    setControlMessage(message, 'success');
    roundAnnouncer.textContent = `Round over. Final score ${score}.`;
    timeStatus.textContent = 'Round over';
  }

  function updateScoreDisplay() {
    scoreValue.textContent = score;
  }

  function updateTimerDisplay() {
    timeValue.textContent = Math.max(timeLeft, 0);
    if (timeLeft <= 5 && roundActive) {
      timerCard.classList.add('timer-warning');
    } else {
      timerCard.classList.remove('timer-warning');
    }
  }

  function applyCardState(roundOver) {
    const method = roundOver ? 'add' : 'remove';
    timerCard.classList[method]('round-complete');
    scoreCard.classList[method]('round-complete');
  }

  function toggleOverlay(show) {
    overlay.classList.toggle('hidden', !show);
  }

  function toggleSubmitAvailability() {
    const disabled = roundActive || score === 0;
    submitBtn.disabled = disabled;
    overlaySubmit.disabled = disabled;
  }

  function queueBugMove() {
    window.clearTimeout(moveTimeout);
    if (!roundActive) return;
    const delay = 800 + Math.random() * 400;
    moveTimeout = window.setTimeout(() => {
      moveBug();
      queueBugMove();
    }, delay);
  }

  function moveBug() {
    if (!roundActive) return;
    const bugSize = bug.offsetWidth;
    const maxX = arena.clientWidth - bugSize;
    const maxY = arena.clientHeight - bugSize;
    const targetX = Math.random() * maxX;
    const targetY = Math.random() * maxY;
    bug.style.transform = `translate(${targetX}px, ${targetY}px)`;
  }

  function handleBugActivation(event) {
    if (!roundActive) return;
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();
    score += 1;
    updateScoreDisplay();
    toggleSubmitAvailability();
    spawnScorePulse();
  }

  function spawnScorePulse() {
    const pulse = document.createElement('span');
    pulse.textContent = '+1';
    pulse.className = 'score-pulse';
    const bugRect = bug.getBoundingClientRect();
    const arenaRect = arena.getBoundingClientRect();
    pulse.style.left = `${bugRect.left - arenaRect.left + 10}px`;
    pulse.style.top = `${bugRect.top - arenaRect.top - 10}px`;
    arena.appendChild(pulse);
    window.setTimeout(() => pulse.remove(), 600);
  }

  function handleSubmit() {
    if (roundActive) return;
    if (score === 0) {
      setControlMessage('Catch at least one bug before submitting.', 'error');
      return;
    }
    const name = playerNameInput.value.trim() || 'Anonymous';
    setControlMessage('Sending score…', 'info');
    submitBtn.disabled = true;
    overlaySubmit.disabled = true;
    fetch('/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, score })
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Bad response');
        }
        return response.json();
      })
      .then(() => {
        setControlMessage('Score submitted! Nice aim.', 'success');
        loadLeaderboard();
      })
      .catch(() => {
        setControlMessage('Could not submit score. Backend may be offline.', 'error');
      })
      .finally(() => {
        toggleSubmitAvailability();
        overlaySubmit.disabled = submitBtn.disabled;
      });
  }

  function loadLeaderboard() {
    leaderboardStatus.textContent = 'Loading scores…';
    fetch('/scores')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Bad response');
        }
        return response.json();
      })
      .then((data) => {
        const entries = Array.isArray(data) ? data : data.scores;
        const safeEntries = Array.isArray(entries) ? entries : [];
        renderLeaderboard(safeEntries);
        leaderboardStatus.textContent = safeEntries.length ? 'Fresh from HQ.' : 'No scores yet. Be the first!';
      })
      .catch(() => {
        leaderboardStatus.textContent = 'Leaderboard unavailable. Try again later.';
        renderLeaderboard([], false);
      });
  }

  function renderLeaderboard(entries, available = true) {
    if (!available) {
      leaderboardList.innerHTML = '';
      leaderboardList.hidden = true;
      return;
    }
    leaderboardList.hidden = false;
    leaderboardList.innerHTML = '';
    if (!entries || entries.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'leaderboard-empty';
      empty.textContent = 'No scores yet. Be the first!';
      leaderboardList.appendChild(empty);
      return;
    }
    entries.slice(0, 10).forEach((entry, index) => {
      const item = document.createElement('li');
      item.className = 'leaderboard-item';
      const label = document.createElement('span');
      label.className = 'leaderboard-rank';
      label.textContent = `#${index + 1} ${entry.name || 'Unknown'}`;
      const scoreSpan = document.createElement('span');
      scoreSpan.className = 'leaderboard-score';
      scoreSpan.textContent = entry.score ?? '-';
      item.append(label, scoreSpan);
      leaderboardList.appendChild(item);
    });
  }

  function mapOverlayButtonClick(event) {
    const action = event.currentTarget.dataset.action;
    if (action === 'restart') {
      startRound();
    }
    if (action === 'submit') {
      handleSubmit();
    }
  }

  function setControlMessage(message, tone) {
    controlStatus.textContent = message;
    controlStatus.classList.remove('success', 'error');
    if (tone === 'success') controlStatus.classList.add('success');
    if (tone === 'error') controlStatus.classList.add('error');
  }

  function wireEvents() {
    startBtn.addEventListener('click', startRound);
    submitBtn.addEventListener('click', handleSubmit);
    bug.addEventListener('click', handleBugActivation);
    bug.addEventListener('keydown', handleBugActivation);
    overlayRestart.addEventListener('click', mapOverlayButtonClick);
    overlaySubmit.addEventListener('click', mapOverlayButtonClick);
    refreshLeaderboardBtn.addEventListener('click', loadLeaderboard);
  }

  function init() {
    wireEvents();
    updateScoreDisplay();
    updateTimerDisplay();
    toggleOverlay(true);
    overlayTitle.textContent = 'Ready?';
    overlayScore.textContent = 'Click Start to begin.';
    overlaySubmit.disabled = true;
    loadLeaderboard();
  }

  init();
})();

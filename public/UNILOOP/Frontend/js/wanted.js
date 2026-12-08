// UNILOOP — Wanted Board Engine

document.addEventListener('DOMContentLoaded', function() {
  const wantedGrid = document.getElementById('wantedGrid');
  const tabs = document.querySelectorAll('#wantedCategoryTabs .filter-tab');
  const urgencySelect = document.getElementById('urgencyFilterSelect');
  const openModalBtn = document.getElementById('openPostWantedModalBtn');
  const closeModalBtn = document.getElementById('closeWantedModalBtn');
  const modal = document.getElementById('postWantedModal');
  const form = document.getElementById('postWantedForm');

  let currentCategory = 'All';
  let currentUrgency = 'All';

  const mockRequests = [
    {
      id: 'w1',
      title: 'Looking for Casio FX-991ES Plus or FX-991CW Calculator',
      category: 'Stationery & Academic',
      description: 'Urgent! Need a scientific calculator for upcoming BCA Semester 1 Discrete Math exam. Prefer working condition with intact keys.',
      budgetMin: 500,
      budgetMax: 900,
      urgency: 'Urgent (Needed this week)',
      requester: {
        name: 'Aditi Joshi',
        branch: 'BCA 1st Year',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
      }
    },
    {
      id: 'w2',
      title: 'Need Operating System Concepts (Silberschatz Dinosaur Book)',
      category: 'Books',
      description: 'Looking for 9th or 10th edition. Any condition is fine as long as pages are readable and intact for Sem 4 OS course.',
      budgetMin: 300,
      budgetMax: 500,
      urgency: 'Standard (Within 2 weeks)',
      requester: {
        name: 'Siddharth Rao',
        branch: 'B.Tech CSE 2nd Year',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
      }
    },
    {
      id: 'w3',
      title: 'Looking for Hostel Room Table Fan or USB Clip Fan',
      category: 'Hostel Essentials',
      description: 'Need a small low-noise desk or clip fan for hostel study table corner. AC doesn’t reach my side of the room.',
      budgetMin: 350,
      budgetMax: 600,
      urgency: 'Urgent (Needed this week)',
      requester: {
        name: 'Manish Kumar',
        branch: 'Mechanical 3rd Year',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80'
      }
    }
  ];

  function renderRequests() {
    const filtered = mockRequests.filter(item => {
      if (currentCategory !== 'All' && item.category !== currentCategory) return false;
      if (currentUrgency === 'Urgent' && !item.urgency.includes('Urgent')) return false;
      if (currentUrgency === 'Standard' && !item.urgency.includes('Standard')) return false;
      return true;
    });

    wantedGrid.innerHTML = filtered.map(item => {
      const isUrgent = item.urgency.includes('Urgent');
      const isFulfilled = item.status === 'Fulfilled';
      return `
        <div class="wanted-card ${isFulfilled ? 'fulfilled' : ''}" id="card-${item.id}">
          <div class="wanted-card-top">
            <span class="wanted-cat">${item.category}</span>
            <span class="urgency-badge ${isFulfilled ? 'urgency-standard' : (isUrgent ? 'urgency-urgent' : 'urgency-standard')}">
              ${isFulfilled ? '✅ Fulfilled' : (isUrgent ? '🔥 Urgent' : '⏳ Standard')}
            </span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="budget-row">
            <span class="budget-label">Target Budget:</span>
            <span class="budget-val">₹${item.budgetMin} – ₹${item.budgetMax}</span>
          </div>
          <div class="wanted-footer">
            <div class="requester-info">
              <img src="${item.requester.avatar}" alt="${item.requester.name}" class="requester-img">
              <div>
                <span class="requester-name">${item.requester.name}</span>
                <span class="requester-branch">${item.requester.branch}</span>
              </div>
            </div>
            <div class="wanted-actions" style="display: flex; gap: 6px; align-items: center;">
              <button type="button" class="btn btn-primary btn-sm express-interest-btn" data-id="${item.id}" data-name="${item.requester.name}">
                ${item.expressed ? 'Interest Sent ✔' : 'I Have This!'}
              </button>
              <button type="button" class="btn-text-muted btn-sm mark-fulfilled-btn" data-id="${item.id}" title="Demo toggle">
                ${isFulfilled ? 'Reopen' : 'Mark Done'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach event listeners for actions
    document.querySelectorAll('.express-interest-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const req = mockRequests.find(r => r.id === id);
        if (req) {
          req.expressed = !req.expressed;
          if (req.expressed) {
            window.showUniloopToast(`Expressed interest to ${req.requester.name}! Opening LoopChat...`);
            setTimeout(() => {
              window.location.href = `chat.html?wanted=${id}`;
            }, 1000);
          } else {
            window.showUniloopToast('Cancelled offer notification.');
          }
          renderRequests();
        }
      });
    });

    document.querySelectorAll('.mark-fulfilled-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const req = mockRequests.find(r => r.id === id);
        if (req) {
          req.status = req.status === 'Fulfilled' ? 'Open' : 'Fulfilled';
          window.showUniloopToast(req.status === 'Fulfilled' ? 'Request marked as Fulfilled on campus!' : 'Request reopened.');
          renderRequests();
        }
      });
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      currentCategory = this.getAttribute('data-category');
      renderRequests();
    });
  });

  urgencySelect.addEventListener('change', function() {
    currentUrgency = this.value;
    renderRequests();
  });

  if (openModalBtn) openModalBtn.addEventListener('click', () => modal.style.display = 'flex');
  if (closeModalBtn) closeModalBtn.addEventListener('click', () => modal.style.display = 'none');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const title = document.getElementById('wantTitle').value.trim();
      const category = document.getElementById('wantCategory').value;
      const urgency = document.getElementById('wantUrgency').value;
      const bMin = parseInt(document.getElementById('wantBudgetMin').value) || 300;
      const bMax = parseInt(document.getElementById('wantBudgetMax').value) || 600;
      const desc = document.getElementById('wantDesc').value.trim();

      mockRequests.unshift({
        id: 'w-' + Date.now(),
        title: title,
        category: category,
        description: desc,
        budgetMin: bMin,
        budgetMax: bMax,
        urgency: urgency,
        status: 'Open',
        requester: {
          name: 'Vaibhav Dutta',
          branch: 'BCA (AI & ML)',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'
        }
      });

      form.reset();
      modal.style.display = 'none';
      window.showUniloopToast('Your wanted request has been posted to the campus board!');
      renderRequests();
    });
  }

  renderRequests();
});

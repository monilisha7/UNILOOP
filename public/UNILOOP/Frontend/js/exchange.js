// UNILOOP — Loop Exchange Engine

document.addEventListener('DOMContentLoaded', function() {
  const exchangeGrid = document.getElementById('exchangeGrid');
  const modal = document.getElementById('proposeSwapModal');
  const closeBtn = document.getElementById('closeSwapModalBtn');
  const form = document.getElementById('proposeSwapForm');
  const targetText = document.getElementById('proposeSwapTargetText');

  const exchanges = [
    {
      id: 'ex-1',
      offered: {
        title: 'Casio Scientific Calculator FX-82ES Plus',
        category: 'Stationery & Academic',
        img: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=400&q=80',
        val: '₹650'
      },
      seeking: {
        title: 'Engineering Mini Drafter + Sheet Tube',
        category: 'Stationery & Academic',
        img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=400&q=80',
        val: '₹650 - ₹700'
      },
      user: 'Vikram C. (Tech Wing)',
      details: 'Finished my math requirement, starting Engineering Graphics next semester. Direct swap preferred!'
    },
    {
      id: 'ex-2',
      offered: {
        title: 'Data Structures in C++ (Mark Allen Weiss)',
        category: 'Books',
        img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
        val: '₹480'
      },
      seeking: {
        title: 'Artificial Intelligence: Modern Approach',
        category: 'Books',
        img: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777f?auto=format&fit=crop&w=400&q=80',
        val: '₹500'
      },
      user: 'Sneha P. (Academic Quad)',
      details: 'Cleared DSA exam with an A grade, taking elective in AI & Neural Networks this term.'
    }
  ];

  function renderExchanges() {
    exchangeGrid.innerHTML = exchanges.map(ex => {
      const isPending = ex.status === 'Proposal Pending';
      return `
        <div class="exchange-card">
          <div class="exchange-status-header" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 18px 0;">
            <span class="exchange-status-badge ${isPending ? 'pending' : 'open'}" style="font-size: 11px; font-weight: 700; color: ${isPending ? '#FCD34D' : '#6EE7B7'}; background: ${isPending ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)'}; padding: 3px 8px; border-radius: 999px;">
              ${isPending ? '⏳ Proposal In Review' : '🔄 Swap Available'}
            </span>
            <span style="font-size: 11px; color: var(--color-cyan);">Zero Cash Loop</span>
          </div>

          <div class="swap-visual-row">
            <div class="swap-side">
              <span class="swap-label-offered">Offering</span>
              <img src="${ex.offered.img}" alt="${ex.offered.title}">
              <h4>${ex.offered.title}</h4>
              <span style="font-size: 11px; color: var(--color-lime); font-weight: 600;">Est. ${ex.offered.val} · ${ex.offered.condition || 'Like New'}</span>
            </div>

            <div class="swap-icon-badge">⇄</div>

            <div class="swap-side">
              <span class="swap-label-seeking">Seeking</span>
              <img src="${ex.seeking.img}" alt="${ex.seeking.title}">
              <h4>${ex.seeking.title}</h4>
              <span style="font-size: 11px; color: var(--color-cyan); font-weight: 600;">Est. ${ex.seeking.val} · ${ex.seeking.condition || 'Good'}</span>
            </div>
          </div>

          <div class="exchange-body">
            <div class="exchange-details-box">
              "${ex.details}"
            </div>
            <div class="exchange-user-row">
              <span style="font-size: 12px; color: var(--color-text-muted);">Posted by ${ex.user}</span>
              <button class="btn btn-primary btn-sm propose-btn" data-id="${ex.id}" data-title="${ex.offered.title}">
                ${isPending ? 'Offer Sent ✔' : 'Propose Swap'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    document.querySelectorAll('.propose-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const title = this.getAttribute('data-title');
        form.setAttribute('data-target-id', id);
        targetText.textContent = 'Proposing an item trade for: ' + title;
        modal.style.display = 'flex';
      });
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', () => modal.style.display = 'none');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const targetId = form.getAttribute('data-target-id');
      const itemTitle = document.getElementById('swapItemTitle').value;
      const targetEx = exchanges.find(x => x.id === targetId);
      if (targetEx) {
        targetEx.status = 'Proposal Pending';
      }

      modal.style.display = 'none';
      form.reset();
      window.showUniloopToast(`Swap proposal for "${itemTitle}" sent to student via LoopChat!`);
      renderExchanges();
    });
  }

  renderExchanges();
});

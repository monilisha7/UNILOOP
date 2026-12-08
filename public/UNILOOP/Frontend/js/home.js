// UNILOOP — Homepage Interactions, 3D Tilt & Circular Impact Calculator

document.addEventListener('DOMContentLoaded', function() {
  // Staggered headline animation delay
  const words = document.querySelectorAll('.word-reveal');
  words.forEach((word, index) => {
    word.style.animationDelay = (index * 0.12) + 's';
  });

  // Desktop Mouse Movement Subtle 3D Parallax Tilt Response
  const heroStage = document.getElementById('heroVisualStage');
  const card1 = document.querySelector('.hero-card-calc');
  const card2 = document.querySelector('.hero-card-book');
  const pillBadge = document.querySelector('.floating-pill-ai');

  if (heroStage && card1 && card2) {
    heroStage.addEventListener('mousemove', function(e) {
      const rect = heroStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      card1.style.transform = `translate(${x * 16}px, ${y * 16}px) rotate(${x * 4}deg)`;
      card2.style.transform = `translate(${x * -14}px, ${y * -14}px) rotate(${x * -3}deg)`;
      if (pillBadge) {
        pillBadge.style.transform = `translateY(-50%) translate(${x * 8}px, ${y * 8}px)`;
      }
    });

    heroStage.addEventListener('mouseleave', function() {
      card1.style.transform = '';
      card2.style.transform = '';
      if (pillBadge) {
        pillBadge.style.transform = 'translateY(-50%)';
      }
    });
  }

  // Render Trending Campus Finds
  const previewGrid = document.getElementById('featuredPreviewGrid');
  if (previewGrid && window.UniloopService) {
    const products = window.UniloopService.getProducts().slice(0, 4);
    previewGrid.innerHTML = products.map(item => {
      const isFav = window.UniloopService.isWishlisted(item.id);
      const statusClass = item.status === 'Reserved' 
        ? 'status-reserved' 
        : (item.status === 'Looped' || item.status === 'Sold' ? 'status-looped' : 'status-available');
      const statusLabel = item.status || 'Available';

      return `
        <div class="product-card">
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <span class="status-badge-corner ${statusClass}">
              <span class="status-dot"></span>
              <span>${statusLabel}</span>
            </span>
            ${item.badge ? `<span class="product-badge" style="left: auto; right: 48px;">${item.badge}</span>` : ''}
            <button class="wishlist-btn ${isFav ? 'active' : ''}" data-id="${item.id}" aria-label="Toggle Wishlist">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </button>
          </div>
          <div class="product-body">
            <div class="product-meta-row">
              <span>${item.category}</span>
              <span>·</span>
              <span>${item.condition}</span>
            </div>
            <h3 class="product-title">${item.title}</h3>
            <div class="product-price-row">
              <span class="product-price">₹${item.price}</span>
              ${item.originalPrice ? `<span class="product-original-price">₹${item.originalPrice}</span>` : ''}
            </div>
            <a href="product.html?id=${item.id}" class="btn btn-secondary btn-sm btn-block" style="margin-bottom: 12px;">View Details</a>
            <div class="product-seller-row">
              <img src="${item.seller.avatar}" alt="${item.seller.name}" class="seller-avatar-mini">
              <span>${item.seller.name}</span>
              <span style="margin-left: auto;">${item.pickupLocation ? '📍 ' + item.pickupLocation.split('(')[0] : 'Campus'}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach wishlist listeners
    previewGrid.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const id = this.getAttribute('data-id');
        const active = window.UniloopService.toggleWishlist(id);
        this.classList.toggle('active', active);
        this.style.animation = 'heartPopAnim 0.35s ease';
        setTimeout(() => this.style.animation = '', 360);
        const svg = this.querySelector('svg');
        if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
      });
    });
  }

  // Interactive Impact Calculator (Feature 11)
  const impactBtns = document.querySelectorAll('.impact-choice-btn');
  const savingsVal = document.getElementById('impactSavingsVal');
  const carbonVal = document.getElementById('impactCarbonVal');

  impactBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      impactBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const saving = this.getAttribute('data-saving');
      const carbon = this.getAttribute('data-carbon');

      if (savingsVal) savingsVal.textContent = '₹' + saving;
      if (carbonVal) carbonVal.textContent = carbon + ' kg';
      
      savingsVal.style.animation = 'heartPopAnim 0.3s ease';
      carbonVal.style.animation = 'heartPopAnim 0.3s ease';
      setTimeout(() => {
        savingsVal.style.animation = '';
        carbonVal.style.animation = '';
      }, 350);
    });
  });
});

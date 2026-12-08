// UNILOOP — Marketplace Engine with Smart Search, Filters & Loop Status Badges

document.addEventListener('DOMContentLoaded', function() {
  const navSearch = document.getElementById('navSearchInput');
  const heroSearch = document.getElementById('heroSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const categoryTabs = document.querySelectorAll('.filter-tab');
  const conditionChips = document.querySelectorAll('.condition-chip');
  const sortSelect = document.getElementById('sortSelect');
  const productGrid = document.getElementById('productGrid');
  const resultsCount = document.getElementById('resultsCount');
  const emptyState = document.getElementById('emptyState');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const toolbarResetBtn = document.getElementById('toolbarResetBtn');
  
  // Price range filters
  const minPriceInput = document.getElementById('minPriceInput');
  const maxPriceInput = document.getElementById('maxPriceInput');
  const clearPriceBtn = document.getElementById('clearPriceBtn');
  const suggestionChips = document.querySelectorAll('.search-chip');

  // Filter state
  let currentCategory = 'All';
  let currentCondition = 'All';
  let currentSearch = '';
  let currentSort = 'latest';
  let currentMinPrice = null;
  let currentMaxPrice = null;

  // Read URL query parameters (?category=... or ?q=...)
  const params = new URLSearchParams(window.location.search);
  if (params.get('category')) {
    currentCategory = params.get('category');
  }
  if (params.get('q')) {
    currentSearch = params.get('q');
    if (heroSearch) heroSearch.value = currentSearch;
    if (navSearch) navSearch.value = currentSearch;
  }

  // Synchronize Hero and Navbar search inputs
  function syncSearch(val) {
    currentSearch = val.trim().toLowerCase();
    if (navSearch && navSearch.value !== val) navSearch.value = val;
    if (heroSearch && heroSearch.value !== val) heroSearch.value = val;
    if (clearSearchBtn) {
      clearSearchBtn.style.display = currentSearch ? 'block' : 'none';
    }

    // Update active suggestion chips
    suggestionChips.forEach(chip => {
      const q = chip.getAttribute('data-query').toLowerCase();
      chip.classList.toggle('active', currentSearch.includes(q));
    });

    renderProducts();
  }

  if (heroSearch) {
    heroSearch.addEventListener('input', e => syncSearch(e.target.value));
  }
  if (navSearch) {
    navSearch.addEventListener('input', e => syncSearch(e.target.value));
  }
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      syncSearch('');
      if (heroSearch) heroSearch.focus();
    });
  }

  // Search suggestion chips (Feature 10)
  suggestionChips.forEach(chip => {
    chip.addEventListener('click', function() {
      const query = this.getAttribute('data-query');
      if (currentSearch === query.toLowerCase()) {
        syncSearch('');
      } else {
        syncSearch(query);
      }
    });
  });

  // Price range inputs
  function updatePriceFilters() {
    const minVal = parseFloat(minPriceInput.value);
    const maxVal = parseFloat(maxPriceInput.value);
    currentMinPrice = !isNaN(minVal) ? minVal : null;
    currentMaxPrice = !isNaN(maxVal) ? maxVal : null;

    if (clearPriceBtn) {
      clearPriceBtn.style.display = (currentMinPrice !== null || currentMaxPrice !== null) ? 'inline-block' : 'none';
    }
    renderProducts();
  }

  if (minPriceInput) minPriceInput.addEventListener('input', updatePriceFilters);
  if (maxPriceInput) maxPriceInput.addEventListener('input', updatePriceFilters);
  if (clearPriceBtn) {
    clearPriceBtn.addEventListener('click', () => {
      minPriceInput.value = '';
      maxPriceInput.value = '';
      updatePriceFilters();
    });
  }

  // Category filter tabs
  categoryTabs.forEach(tab => {
    const cat = tab.getAttribute('data-category');
    if (cat === currentCategory) {
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    }

    tab.addEventListener('click', function() {
      categoryTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      currentCategory = this.getAttribute('data-category');
      renderProducts();
    });
  });

  // Condition filter chips
  conditionChips.forEach(chip => {
    chip.addEventListener('click', function() {
      conditionChips.forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      currentCondition = this.getAttribute('data-condition');
      renderProducts();
    });
  });

  // Sorting
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      currentSort = this.value;
      renderProducts();
    });
  }

  function resetAllFilters() {
    currentCategory = 'All';
    currentCondition = 'All';
    currentSearch = '';
    currentSort = 'latest';
    currentMinPrice = null;
    currentMaxPrice = null;
    if (heroSearch) heroSearch.value = '';
    if (navSearch) navSearch.value = '';
    if (minPriceInput) minPriceInput.value = '';
    if (maxPriceInput) maxPriceInput.value = '';
    if (clearPriceBtn) clearPriceBtn.style.display = 'none';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';
    categoryTabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-category') === 'All'));
    conditionChips.forEach(c => c.classList.toggle('active', c.getAttribute('data-condition') === 'All'));
    suggestionChips.forEach(c => c.classList.remove('active'));
    if (sortSelect) sortSelect.value = 'latest';
    renderProducts();
  }

  if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAllFilters);
  if (toolbarResetBtn) toolbarResetBtn.addEventListener('click', resetAllFilters);

  // Render product grid
  function renderProducts() {
    const allProducts = window.UniloopService.getProducts();

    let filtered = allProducts.filter(item => {
      // Category filter
      if (currentCategory !== 'All' && item.category !== currentCategory) {
        return false;
      }
      // Condition filter
      if (currentCondition !== 'All' && item.condition !== currentCondition) {
        return false;
      }
      // Price filters
      if (currentMinPrice !== null && item.price < currentMinPrice) {
        return false;
      }
      if (currentMaxPrice !== null && item.price > currentMaxPrice) {
        return false;
      }
      // Search matching title, category, tags, and description
      if (currentSearch) {
        const titleMatch = item.title.toLowerCase().includes(currentSearch);
        const catMatch = item.category.toLowerCase().includes(currentSearch);
        const descMatch = item.description.toLowerCase().includes(currentSearch);
        const tagMatch = item.tags && item.tags.some(t => t.toLowerCase().includes(currentSearch));
        if (!titleMatch && !catMatch && !descMatch && !tagMatch) {
          return false;
        }
      }
      return true;
    });

    // Sorting
    if (currentSort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    // Dynamic count (Feature 10)
    if (resultsCount) {
      resultsCount.textContent = `Showing ${filtered.length} of ${allProducts.length} items`;
    }

    if (filtered.length === 0) {
      productGrid.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';

    productGrid.innerHTML = filtered.map(item => {
      const isFav = window.UniloopService.isWishlisted(item.id);
      const statusClass = item.status === 'Reserved' 
        ? 'status-reserved' 
        : (item.status === 'Looped' || item.status === 'Sold' ? 'status-looped' : 'status-available');
      const statusLabel = item.status || 'Available';

      return `
        <div class="product-card" data-id="${item.id}">
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <!-- Loop Status Badge (Feature 7) -->
            <span class="status-badge-corner ${statusClass}">
              <span class="status-dot"></span>
              <span>${statusLabel}</span>
            </span>
            ${item.badge ? `<span class="product-badge" style="left: auto; right: 50px;">${item.badge}</span>` : ''}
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

    // Attach wishlist toggle handlers
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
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

  // Initial render
  renderProducts();
});

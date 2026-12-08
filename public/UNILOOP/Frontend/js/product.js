// UNILOOP — Product Details Script

document.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id') || 'prod-1';
  const product = window.UniloopService.getProductById(productId);

  // Populate UI
  document.getElementById('breadcrumbCategory').textContent = product.category;
  document.getElementById('breadcrumbTitle').textContent = product.title;
  document.title = product.title + ' — UNILOOP';

  const img = document.getElementById('detailImage');
  img.src = product.image;
  img.alt = product.title;

  document.getElementById('detailBadge').textContent = product.badge || 'Campus Listing';
  document.getElementById('detailCategory').textContent = product.category;
  document.getElementById('detailCondition').textContent = product.condition;
  document.getElementById('detailTime').textContent = product.createdAt;
  document.getElementById('detailTitle').textContent = product.title;
  document.getElementById('detailPrice').textContent = '₹' + product.price;

  // Status Badge (Feature 7)
  const statusBadge = document.getElementById('detailStatusBadge');
  const statusText = document.getElementById('detailStatusText');
  const currentStatus = product.status || 'Available';
  statusText.textContent = currentStatus;
  statusBadge.className = 'status-badge-corner ' + (
    currentStatus === 'Reserved' 
      ? 'status-reserved' 
      : (currentStatus === 'Looped' || currentStatus === 'Sold' ? 'status-looped' : 'status-available')
  );

  if (product.originalPrice) {
    document.getElementById('detailOriginalPrice').textContent = '₹' + product.originalPrice;
    const savings = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    document.getElementById('detailSavings').textContent = savings + '% off retail';
  } else {
    document.getElementById('detailOriginalPrice').style.display = 'none';
    document.getElementById('detailSavings').style.display = 'none';
  }

  document.getElementById('detailDesc').textContent = product.description;

  // Populate Campus Safe Spot Dropdown (Feature 8)
  const pickupSelect = document.getElementById('pickupLocationSelect');
  const spots = window.UniloopService.getPickupLocations();
  if (pickupSelect) {
    pickupSelect.innerHTML = spots.map(s => `
      <option value="${s}" ${s === product.pickupLocation ? 'selected' : ''}>${s}</option>
    `).join('');
  }

  // Seller info (Feature 9)
  document.getElementById('sellerName').textContent = product.seller.name;
  document.getElementById('sellerAvatar').src = product.seller.avatar;
  document.getElementById('sellerCampus').textContent = product.seller.campus + ' · ' + product.seller.branch;
  document.getElementById('sellerLoops').textContent = product.seller.completedLoops + ' loops completed';
  document.getElementById('sellerRating').textContent = '⭐ ' + product.seller.rating + ' rating';

  // Specs
  const specsGrid = document.getElementById('specsGrid');
  if (product.specs && Object.keys(product.specs).length > 0) {
    specsGrid.innerHTML = Object.entries(product.specs).map(([k, v]) => `
      <div class="spec-item">
        <span class="spec-key">${k}</span>
        <span class="spec-val">${v}</span>
      </div>
    `).join('');
  } else {
    document.getElementById('specsBox').style.display = 'none';
  }

  // Wishlist toggle (Feature 6)
  const wishBtn = document.getElementById('toggleWishlistBtn');
  const heartIcon = document.getElementById('wishlistHeartIcon');
  let isWish = window.UniloopService.isWishlisted(product.id);
  if (isWish) heartIcon.setAttribute('fill', 'currentColor');

  wishBtn.addEventListener('click', function() {
    isWish = window.UniloopService.toggleWishlist(product.id);
    heartIcon.setAttribute('fill', isWish ? 'currentColor' : 'none');
    wishBtn.style.animation = 'heartPopAnim 0.35s ease';
    setTimeout(() => wishBtn.style.animation = '', 360);
  });

  // Change Photo to Real One (Feature Request)
  const changePhotoBtn = document.getElementById('openChangePhotoBtn');
  if (changePhotoBtn) {
    changePhotoBtn.addEventListener('click', function() {
      window.openChangePhotoModal(product.id, function(newPhotoUrl) {
        img.src = newPhotoUrl;
      });
    });
  }

  // Loop It / Buy (Feature 12: Transparent Transaction Summary)
  const loopItBtn = document.getElementById('loopItBuyBtn');
  if (loopItBtn) {
    loopItBtn.addEventListener('click', function() {
      if (product.status === 'Looped' || product.status === 'Sold') {
        window.showUniloopToast('This campus item has already completed its loop!');
        return;
      }
      window.openTransactionSummaryModal(product.id);
    });
  }

  // Contact seller -> redirect to chat (Feature 5)
  const chatBtn = document.getElementById('contactSellerBtn');
  chatBtn.addEventListener('click', function() {
    window.location.href = 'chat.html?prod=' + product.id;
  });

  // Render related products
  const relatedGrid = document.getElementById('relatedGrid');
  const all = window.UniloopService.getProducts();
  const related = all.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);

  if (related.length > 0) {
    relatedGrid.innerHTML = related.map(item => `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${item.image}" alt="${item.title}">
        </div>
        <div class="product-body">
          <h4 style="font-size: 14px; margin-bottom: 6px;">${item.title}</h4>
          <span style="font-size: 16px; font-weight: 700; color: var(--color-lime);">₹${item.price}</span>
          <a href="product.html?id=${item.id}" class="btn btn-secondary btn-sm" style="margin-top: 10px;">View</a>
        </div>
      </div>
    `).join('');
  } else {
    relatedGrid.parentElement.style.display = 'none';
  }
});

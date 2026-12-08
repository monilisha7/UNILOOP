// UNILOOP — Create Listing & AI Price Simulator

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('createListingForm');
  const titleInput = document.getElementById('itemTitle');
  const categorySelect = document.getElementById('itemCategory');
  const conditionSelect = document.getElementById('itemCondition');
  const origPriceInput = document.getElementById('originalPrice');
  const productAgeSelect = document.getElementById('productAge');
  const sellingPriceInput = document.getElementById('sellingPrice');
  const descInput = document.getElementById('itemDescription');
  const pickupSpotSelect = document.getElementById('pickupSpot');

  // Photo preview & AI Vision Trigger (Feature 1)
  const uploadArea = document.getElementById('photoUploadArea');
  const fileInput = document.getElementById('photoFileInput');
  const placeholder = document.getElementById('uploadPlaceholder');
  const previewWrapper = document.getElementById('imagePreviewWrapper');
  const imagePreview = document.getElementById('imagePreview');
  const aiScanOverlay = document.getElementById('aiScanOverlay');
  
  // Vision card elements
  const aiVisionResultCard = document.getElementById('aiVisionResultCard');
  const visionDetectedTitle = document.getElementById('visionDetectedTitle');
  const visionConfidenceBadge = document.getElementById('visionConfidenceBadge');
  const visionSuggestedCategory = document.getElementById('visionSuggestedCategory');
  const visionSuggestedRange = document.getElementById('visionSuggestedRange');
  const autoFillVisionBtn = document.getElementById('autoFillVisionBtn');
  const dismissVisionBtn = document.getElementById('dismissVisionBtn');

  let selectedImageUrl = 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80';
  let currentVisionResult = null;

  function triggerAiVisionScan(imageUrl, keywordHint) {
    selectedImageUrl = imageUrl;
    imagePreview.src = imageUrl;
    placeholder.style.display = 'none';
    previewWrapper.style.display = 'block';
    aiScanOverlay.style.opacity = '1';
    aiScanOverlay.style.display = 'flex';
    aiVisionResultCard.style.display = 'none';

    // Simulate smart scanning duration (900ms)
    setTimeout(() => {
      aiScanOverlay.style.opacity = '0';
      setTimeout(() => {
        aiScanOverlay.style.display = 'none';
      }, 300);

      // Call simulation service
      currentVisionResult = window.UniloopService.simulateImageVision(keywordHint || imageUrl);
      
      visionDetectedTitle.textContent = currentVisionResult.detectedItem;
      visionConfidenceBadge.textContent = `${currentVisionResult.confidence} Match`;
      visionSuggestedCategory.textContent = currentVisionResult.suggestedCategory;
      visionSuggestedRange.textContent = `₹${currentVisionResult.suggestedPriceMin} – ₹${currentVisionResult.suggestedPriceMax}`;

      aiVisionResultCard.style.display = 'block';
      window.showUniloopToast(`✨ AI Vision: Recognized "${currentVisionResult.detectedItem}" (${currentVisionResult.suggestedCategory})`);
    }, 950);
  }

  uploadArea.addEventListener('click', (e) => {
    // Only open file dialog if clicked on placeholder or preview area, not preset buttons
    if (!e.target.closest('.preset-btn') && !e.target.closest('#aiVisionResultCard')) {
      fileInput.click();
    }
  });

  fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(evt) {
        triggerAiVisionScan(evt.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });

  // Preset photo pickers
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      if (this.id === 'openRealGalleryBtn') return;
      e.stopPropagation();
      const url = this.getAttribute('data-url');
      const type = this.getAttribute('data-type') || 'calculator';
      triggerAiVisionScan(url, type);
    });
  });

  const openRealGalleryBtn = document.getElementById('openRealGalleryBtn');
  if (openRealGalleryBtn) {
    openRealGalleryBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      window.openChangePhotoModal(null, function(chosenUrl) {
        triggerAiVisionScan(chosenUrl, chosenUrl);
      });
    });
  }

  // Auto-fill from Vision Card
  autoFillVisionBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (!currentVisionResult) return;

    titleInput.value = currentVisionResult.detectedItem;
    categorySelect.value = currentVisionResult.suggestedCategory;
    origPriceInput.value = currentVisionResult.originalPrice;
    sellingPriceInput.value = currentVisionResult.suggestedStartingPrice;
    descInput.value = `Selling my ${currentVisionResult.detectedItem} in ${conditionSelect.value} condition. Tested and working flawlessly. Ideal for college coursework and lab exams. Pickup at campus safe spots.`;

    recalculateAiEstimate();
    window.showUniloopToast('Listing auto-filled! You can adjust any field before publishing.');
  });

  dismissVisionBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    aiVisionResultCard.style.display = 'none';
  });

  // AI Price Check Simulator (Feature 2)
  const aiSuggestedPrice = document.getElementById('aiSuggestedPrice');
  const aiSavingsSub = document.getElementById('aiSavingsSub');
  const aiDepreciation = document.getElementById('aiDepreciation');
  const aiConditionFactor = document.getElementById('aiConditionFactor');
  const aiDemandFactor = document.getElementById('aiDemandFactor');
  const aiSuggestedStarting = document.getElementById('aiSuggestedStarting');
  const applyAiBtn = document.getElementById('applyAiPriceBtn');

  function recalculateAiEstimate() {
    const orig = parseFloat(origPriceInput.value) || 1600;
    const condition = conditionSelect.value;
    const age = parseInt(productAgeSelect.value) || 1;
    const cat = categorySelect.value;

    let conditionMultiplier = 0.55;
    if (condition === 'Brand New') conditionMultiplier = 0.85;
    else if (condition === 'Like New') conditionMultiplier = 0.65;
    else if (condition === 'Good') conditionMultiplier = 0.50;
    else if (condition === 'Fair') conditionMultiplier = 0.35;

    // Academic Calculators & Electronics hold higher demand & residual value
    let demandBoost = 0;
    if (cat === 'Stationery & Academic' || cat === 'Electronics') {
      demandBoost = 0.08;
      if (aiDemandFactor) aiDemandFactor.textContent = 'High Demand (+10% Exam Season)';
    } else {
      if (aiDemandFactor) aiDemandFactor.textContent = 'Moderate Campus Demand (+3%)';
    }

    const ageDiscount = (age - 1) * 0.05;
    const effectiveRate = Math.max(0.25, conditionMultiplier + demandBoost - ageDiscount);

    const minEstimate = Math.round((orig * (effectiveRate - 0.06)) / 10) * 10;
    const maxEstimate = Math.round((orig * (effectiveRate + 0.06)) / 10) * 10;
    const midEstimate = Math.round((orig * effectiveRate) / 10) * 10;

    aiSuggestedPrice.textContent = '₹' + minEstimate + ' – ₹' + maxEstimate;
    aiSavingsSub.textContent = 'Approx ' + Math.round((1 - effectiveRate) * 100) + '% below retail value';
    aiDepreciation.textContent = '-' + Math.round((1 - conditionMultiplier) * 100) + '% (' + age + ' Term' + (age > 1 ? 's' : '') + ')';
    aiConditionFactor.textContent = conditionMultiplier.toFixed(2) + 'x (' + condition + ')';
    if (aiSuggestedStarting) aiSuggestedStarting.textContent = '₹' + midEstimate;
    applyAiBtn.textContent = 'Apply Suggested Price (₹' + midEstimate + ')';
    applyAiBtn.setAttribute('data-price', midEstimate);
  }

  origPriceInput.addEventListener('input', recalculateAiEstimate);
  conditionSelect.addEventListener('change', recalculateAiEstimate);
  productAgeSelect.addEventListener('change', recalculateAiEstimate);
  categorySelect.addEventListener('change', recalculateAiEstimate);

  applyAiBtn.addEventListener('click', function() {
    const pr = this.getAttribute('data-price') || 950;
    sellingPriceInput.value = pr;
    window.showUniloopToast(`Applied AI benchmark: ₹${pr}`);
  });

  // Form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validation
    let valid = true;
    if (!titleInput.value.trim()) {
      document.getElementById('titleError').textContent = 'Please enter an item title.';
      valid = false;
    } else {
      document.getElementById('titleError').textContent = '';
    }

    if (!categorySelect.value) {
      document.getElementById('categoryError').textContent = 'Please select a category.';
      valid = false;
    } else {
      document.getElementById('categoryError').textContent = '';
    }

    if (!sellingPriceInput.value || parseFloat(sellingPriceInput.value) <= 0) {
      document.getElementById('priceError').textContent = 'Please enter a valid price.';
      valid = false;
    } else {
      document.getElementById('priceError').textContent = '';
    }

    if (!descInput.value.trim()) {
      document.getElementById('descError').textContent = 'Please provide a short description.';
      valid = false;
    } else {
      document.getElementById('descError').textContent = '';
    }

    if (!valid) return;

    // Dynamic current user attribution
    const activeStudent = (window.UniloopAuth && window.UniloopAuth.getUser()) || {
      id: 'student-campus',
      name: 'Campus Student',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      college: 'University Campus',
      branch: 'Student',
      stats: { itemsLooped: 1 }
    };

    // Create item
    const newItem = {
      id: 'prod-' + Date.now(),
      title: titleInput.value.trim(),
      category: categorySelect.value,
      condition: conditionSelect.value,
      price: parseFloat(sellingPriceInput.value),
      originalPrice: origPriceInput.value ? parseFloat(origPriceInput.value) : undefined,
      image: selectedImageUrl,
      badge: 'Fresh Drop',
      description: descInput.value.trim(),
      seller: {
        id: activeStudent.id,
        name: activeStudent.name,
        avatar: activeStudent.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        campus: activeStudent.college || 'Campus Tech Wing',
        branch: activeStudent.branch || 'Undergrad',
        rating: 5.0,
        completedLoops: (activeStudent.stats && activeStudent.stats.itemsLooped) || 1,
        verified: true
      },
      pickupLocation: pickupSpotSelect.value,
      status: 'Available',
      createdAt: 'Just now',
      tags: [categorySelect.value.toLowerCase(), conditionSelect.value.toLowerCase()]
    };

    window.UniloopService.addProduct(newItem);

    // Show success modal
    document.getElementById('successModal').style.display = 'flex';
  });

  recalculateAiEstimate();
});

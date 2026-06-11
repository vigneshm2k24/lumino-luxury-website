// ==================== DYNAMIC DATA & CONFIGS ====================

const PRODUCTS = {
  'sandalwood-noir': {
    id: 'sandalwood-noir',
    name: 'Sandalwood Noir',
    price: 65,
    scent: 'woody',
    subtitle: 'Woody • Intense',
    desc: 'Smoky cardamom, pure Australian sandalwood, and a deep base of warm amber wood. Intimate, meditative, and sophisticated. Hand-poured in a dark crystal-glass jar, individual numbered sticker.',
    topNote: 'Smoky Cardamom, Wild Sage',
    heartNote: 'Australian Sandalwood, Orris Root',
    baseNote: 'Warm Amber, White Cedarwood',
    color: '#1b1b1b',
    secColor: '#303030'
  },
  'french-lavender': {
    id: 'french-lavender',
    name: 'French Lavender',
    price: 65,
    scent: 'floral',
    subtitle: 'Floral • Calming',
    desc: 'Crushed lavender blossoms, subtle notes of wild sage, and a balancing ground of white cedarwood. Calming, pristine, and designed to cleanse domestic fatigue.',
    topNote: 'French Lavender, Sage',
    heartNote: 'Chamomile, Rosemary',
    baseNote: 'White Cedarwood, Vetiver',
    color: '#2c2825',
    secColor: '#423d38'
  },
  'vanilla-orchid': {
    id: 'vanilla-orchid',
    name: 'Vanilla Orchid',
    price: 65,
    scent: 'sweet',
    subtitle: 'Sweet • Warm',
    desc: 'Warm Madagascar vanilla beans, crushed sweet coconut, and a high-end topping of delicate night-blooming orchid. Cozy, soothing, and sweet.',
    topNote: 'Night-Blooming Orchid',
    heartNote: 'Madagascar Vanilla Bean',
    baseNote: 'Sweet Coconut, White Musk',
    color: '#15201c',
    secColor: '#24332f'
  },
  'jasmine-velvet': {
    id: 'jasmine-velvet',
    name: 'Jasmine Velvet',
    price: 70,
    scent: 'floral',
    subtitle: 'Floral • Romantic',
    desc: 'Night-blooming jasmine petals, soft fresh green tea leaves, and an anchoring note of subtle white musk. Delicate, floral, and romantic.',
    topNote: 'Green Tea Leaves, Bergamot',
    heartNote: 'Jasmine Petals, Red Rose',
    baseNote: 'White Musk, Warm Amber',
    color: '#33242e',
    secColor: '#4d3245'
  },
  'ocean-breeze': {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    price: 60,
    scent: 'fresh',
    subtitle: 'Fresh • Ocean',
    desc: 'Saline sea salt water, ozonic crushed eucalyptus leaves, and a cooling foundation of wet coastal driftwood. Clean, fresh, and atmospheric.',
    topNote: 'Eucalyptus Leaves, Sea Salt',
    heartNote: 'Dewy Lotus, Marine Ozone',
    baseNote: 'Wet Driftwood, Oakmoss',
    color: '#202c33',
    secColor: '#32454f'
  },
  'cedarwood-santal': {
    id: 'cedarwood-santal',
    name: 'Cedarwood Santal',
    price: 75,
    scent: 'woody',
    subtitle: 'Woody • Spicy',
    desc: 'Deep aromatic red cedar needles, dried warm sandalwood barks, and an infusion of spicy dark clove bud. Rich, warm, and sophisticated.',
    topNote: 'Red Cedar Needles, Clove Bud',
    heartNote: 'Sandalwood Bark, Leather',
    baseNote: 'Patchouli, Dark Vanilla',
    color: '#2c2415',
    secColor: '#3f331f'
  }
};

// ==================== STATE MANAGEMENT ====================

let cart = JSON.parse(localStorage.getItem('lumino_cart')) || [];
let activeView = 'home';
let selectedGiftBox = 'duo'; // duo or trio
let selectedGiftScents = [];
let giftBoxPrice = 130;

// ==================== CLIENT ROUTER ====================

function initRouter() {
  const handleRouteChange = () => {
    let hash = window.location.hash.substring(1) || 'home';
    
    // Check for product detail slug e.g. #details?id=sandalwood-noir
    let idParam = '';
    if (hash.startsWith('details')) {
      const parts = hash.split('?id=');
      hash = 'details';
      idParam = parts[1] || 'sandalwood-noir';
    }

    switchView(hash, idParam);
  };

  window.addEventListener('hashchange', handleRouteChange);
  
  // Set up initial view
  handleRouteChange();

  // Intercept all nav links with data-view
  document.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = link.getAttribute('data-view');
      const targetId = link.getAttribute('data-id');
      
      if (targetView === 'details' && targetId) {
        window.location.hash = `details?id=${targetId}`;
      } else {
        window.location.hash = targetView;
      }
      
      // Close mobile drawer
      closeMobileMenu();
    });
  });
}

function switchView(viewName, productId = '') {
  const views = document.querySelectorAll('.page-view');
  let viewFound = false;

  views.forEach(view => {
    if (view.id === `${viewName}-view`) {
      view.classList.add('active-view');
      viewFound = true;
    } else {
      view.classList.remove('active-view');
    }
  });

  if (!viewFound) {
    // Default back to home
    document.getElementById('home-view').classList.add('active-view');
    viewName = 'home';
  }

  activeView = viewName;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update active state in nav links
  document.querySelectorAll('header nav a').forEach(a => {
    if (a.getAttribute('data-view') === viewName) {
      a.classList.add('text-gold');
      a.classList.remove('text-charcoal/80');
    } else {
      a.classList.remove('text-gold');
      a.classList.add('text-charcoal/80');
    }
  });

  // Specific view load triggers
  if (viewName === 'details') {
    loadProductDetails(productId);
  }
  
  // Trigger GSAP ScrollTrigger refresh so calculations align with new page heights
  ScrollTrigger.refresh();
}

// ==================== BRAND EXPERIENCE DETAILS ====================

function loadProductDetails(id) {
  const prod = PRODUCTS[id] || PRODUCTS['sandalwood-noir'];
  
  document.getElementById('detail-breadcrumb-name').textContent = prod.name;
  document.getElementById('detail-subtitle').textContent = prod.subtitle;
  document.getElementById('detail-name').textContent = prod.name;
  document.getElementById('detail-price').textContent = `$${prod.price}`;
  document.getElementById('detail-desc').textContent = prod.desc;
  
  // Notes
  document.getElementById('detail-note-top').textContent = prod.topNote;
  document.getElementById('detail-note-heart').textContent = prod.heartNote;
  document.getElementById('detail-note-base').textContent = prod.baseNote;

  // Add to cart click
  const addBtn = document.getElementById('add-to-bag-direct');
  addBtn.onclick = () => {
    addToCart(prod.id, prod.name, prod.price);
    openCart();
  };

  // Update SVG inside details
  const detailSvg = document.getElementById('detail-candle-svg');
  if (detailSvg) {
    const jarRect = detailSvg.querySelector('rect');
    const lidEllipse = detailSvg.querySelector('ellipse');
    const labelText = document.getElementById('detail-candle-svg-label');
    
    if (jarRect) jarRect.setAttribute('fill', prod.color);
    if (lidEllipse) lidEllipse.setAttribute('fill', prod.secColor);
    if (labelText) labelText.textContent = prod.name.toUpperCase();
  }

  // Bind interactive 360 viewer trigger to detail page thumbnail
  const thumb360 = document.getElementById('detail-360-thumb');
  if (thumb360) {
    thumb360.onclick = () => {
      // Scroll smoothly down to the 360 canvas on home or trigger scroll inside details (for simplicity we can animate scroll to specifications)
      const container360 = document.getElementById('container-360');
      if (container360) {
        container360.scrollIntoView({ behavior: 'smooth' });
      }
    };
  }
}

// ==================== ATELIER CART SYSTEM ====================

function saveCart() {
  localStorage.setItem('lumino_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(id, name, price, isGiftBox = false, details = '') {
  const existingItem = cart.find(item => item.id === id && item.details === details);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id,
      name,
      price,
      quantity: 1,
      isGiftBox,
      details
    });
  }
  
  saveCart();
  
  // Luxury visual micro-feedback: expand cart badge
  const countBadge = document.getElementById('cart-count');
  countBadge.classList.add('scale-125');
  setTimeout(() => countBadge.classList.remove('scale-125'), 300);
}

function removeFromCart(id, details = '') {
  cart = cart.filter(item => !(item.id === id && item.details === details));
  saveCart();
}

function updateCartQty(id, details, change) {
  const item = cart.find(item => item.id === id && item.details === details);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id, details);
    } else {
      saveCart();
    }
  }
}

function updateCartUI() {
  const itemsContainer = document.getElementById('cart-items-container');
  const emptyMsg = document.getElementById('cart-empty-msg');
  const totalDisplay = document.getElementById('cart-total-price');
  const countBadge = document.getElementById('cart-count');
  
  // Count items
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countBadge.textContent = totalItems;

  if (cart.length === 0) {
    itemsContainer.innerHTML = '';
    itemsContainer.appendChild(emptyMsg);
    emptyMsg.classList.remove('hidden');
    totalDisplay.textContent = '$0.00';
    return;
  }

  emptyMsg.classList.add('hidden');
  itemsContainer.innerHTML = '';

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    
    const itemEl = document.createElement('div');
    itemEl.className = 'flex justify-between items-center border-b border-beige/40 pb-4';
    
    // Determine SVG preview color
    let candleColor = '#111';
    if (PRODUCTS[item.id]) {
      candleColor = PRODUCTS[item.id].color;
    } else if (item.isGiftBox) {
      candleColor = '#C8A97E'; // Gold color for custom bundle
    }

    itemEl.innerHTML = `
      <div class="flex items-center space-x-4">
        <div class="w-12 h-16 bg-beige/10 flex items-center justify-center border border-beige/30 rounded-sm">
          <svg class="w-8 h-10" viewBox="0 0 100 150">
            <rect x="25" y="40" width="50" height="90" rx="3" fill="${candleColor}" stroke="#C8A97E" stroke-width="0.5"/>
            <ellipse cx="50" cy="40" rx="25" ry="8" fill="#303030"/>
            <line x1="50" y1="40" x2="50" y2="30" stroke="#999" stroke-width="1.5"/>
          </svg>
        </div>
        <div>
          <h4 class="text-sm font-serif font-semibold text-charcoal">${item.name}</h4>
          ${item.details ? `<p class="text-[9px] text-charcoal/50 uppercase tracking-wider mt-1">${item.details}</p>` : ''}
          <span class="text-xs text-charcoal/60 mt-1 block font-medium">$${item.price}</span>
        </div>
      </div>
      
      <div class="flex flex-col items-end space-y-2">
        <div class="flex items-center space-x-3 border border-beige rounded-sm px-2 py-1 text-xs">
          <button class="qty-minus hover:text-gold" data-id="${item.id}" data-details="${item.details}">-</button>
          <span class="font-semibold px-1">${item.quantity}</span>
          <button class="qty-plus hover:text-gold" data-id="${item.id}" data-details="${item.details}">+</button>
        </div>
        <button class="cart-remove-btn text-[9px] uppercase tracking-widest text-charcoal/40 hover:text-gold" data-id="${item.id}" data-details="${item.details}">Remove</button>
      </div>
    `;
    
    itemsContainer.appendChild(itemEl);
  });

  totalDisplay.textContent = `$${subtotal.toFixed(2)}`;

  // Bind change triggers
  document.querySelectorAll('.qty-minus').forEach(btn => {
    btn.onclick = () => {
      updateCartQty(btn.getAttribute('data-id'), btn.getAttribute('data-details'), -1);
    };
  });
  
  document.querySelectorAll('.qty-plus').forEach(btn => {
    btn.onclick = () => {
      updateCartQty(btn.getAttribute('data-id'), btn.getAttribute('data-details'), 1);
    };
  });

  document.querySelectorAll('.cart-remove-btn').forEach(btn => {
    btn.onclick = () => {
      removeFromCart(btn.getAttribute('data-id'), btn.getAttribute('data-details'));
    };
  });
}

function openCart() {
  const drawer = document.getElementById('cart-drawer');
  const drawerInner = document.getElementById('cart-drawer-inner');
  drawer.classList.remove('pointer-events-none');
  drawer.classList.add('opacity-100');
  drawerInner.classList.remove('translate-x-full');
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  const drawerInner = document.getElementById('cart-drawer-inner');
  drawer.classList.add('pointer-events-none');
  drawer.classList.remove('opacity-100');
  drawerInner.classList.add('translate-x-full');
}

// ==================== INTERACTIVE GIFT BUILDER ====================

function initGiftBuilder() {
  const boxBtns = document.querySelectorAll('.gift-box-btn');
  const scentBtns = document.querySelectorAll('.gift-scent-btn');
  const charCounter = document.getElementById('char-counter');
  const cardTextarea = document.getElementById('gift-card-text');
  const cardPreviewBody = document.getElementById('preview-card-body');
  
  boxBtns.forEach(btn => {
    btn.onclick = () => {
      boxBtns.forEach(b => {
        b.classList.remove('gift-item-selected', 'border-2', 'border-charcoal');
        b.classList.add('border', 'border-beige');
      });
      btn.classList.add('gift-item-selected', 'border-2', 'border-charcoal');
      btn.classList.remove('border', 'border-beige');

      selectedGiftBox = btn.getAttribute('data-size');
      giftBoxPrice = parseInt(btn.getAttribute('data-price'));
      
      // Update limits based on box type
      const targetCount = selectedGiftBox === 'duo' ? 2 : 3;
      document.getElementById('step-2-title').textContent = `Select ${targetCount} Scent Signatures`;
      
      // Clear selected scents if they exceed limit
      if (selectedGiftScents.length > targetCount) {
        selectedGiftScents = selectedGiftScents.slice(0, targetCount);
        scentBtns.forEach(sb => {
          const sid = sb.getAttribute('data-id');
          if (!selectedGiftScents.includes(sid)) {
            sb.classList.remove('gift-item-selected', 'border-2', 'border-gold');
            sb.classList.add('border-beige');
          }
        });
      }
      
      updateGiftPreview();
    };
  });

  scentBtns.forEach(btn => {
    btn.onclick = () => {
      const scentId = btn.getAttribute('data-id');
      const limit = selectedGiftBox === 'duo' ? 2 : 3;

      if (selectedGiftScents.includes(scentId)) {
        selectedGiftScents = selectedGiftScents.filter(id => id !== scentId);
        btn.classList.remove('gift-item-selected', 'border-2', 'border-gold');
        btn.classList.add('border-beige');
      } else {
        if (selectedGiftScents.length < limit) {
          selectedGiftScents.push(scentId);
          btn.classList.add('gift-item-selected', 'border-2', 'border-gold');
          btn.classList.remove('border-beige');
        } else {
          // Micro interaction wiggle to show error limit exceeded
          btn.classList.add('animate-bounce');
          setTimeout(() => btn.classList.remove('animate-bounce'), 500);
        }
      }
      updateGiftPreview();
    };
  });

  cardTextarea.addEventListener('input', (e) => {
    const text = e.target.value;
    charCounter.textContent = `${text.length} / 150`;
    cardPreviewBody.textContent = text.length > 0 ? text : "No message written yet.";
  });

  document.getElementById('add-gift-to-bag').onclick = () => {
    const limit = selectedGiftBox === 'duo' ? 2 : 3;
    if (selectedGiftScents.length < limit) {
      alert(`Please select exactly ${limit} scents to complete your box curation.`);
      return;
    }

    const scentNames = selectedGiftScents.map(sid => PRODUCTS[sid].name).join(', ');
    const noteText = cardTextarea.value.trim();
    const details = `Scents: ${scentNames} | Msg: ${noteText ? `"${noteText}"` : 'None'}`;
    const name = selectedGiftBox === 'duo' ? 'The Duo Gift Chest' : 'The Trio Gift Chest';
    
    addToCart(`gift-box-${selectedGiftBox}`, name, giftBoxPrice, true, details);
    openCart();
    
    // Reset builder
    selectedGiftScents = [];
    scentBtns.forEach(sb => sb.classList.remove('gift-item-selected', 'border-2', 'border-gold'));
    cardTextarea.value = '';
    charCounter.textContent = '0 / 150';
    cardPreviewBody.textContent = 'No message written yet.';
    updateGiftPreview();
  };
}

function updateGiftPreview() {
  const titleDisplay = document.getElementById('preview-box-title');
  const priceDisplay = document.getElementById('preview-box-price');
  const scentsDisplay = document.getElementById('preview-scents-list');
  
  titleDisplay.textContent = selectedGiftBox === 'duo' ? 'The Duo Gift Chest' : 'The Trio Gift Chest';
  priceDisplay.textContent = `$${giftBoxPrice}`;
  
  if (selectedGiftScents.length === 0) {
    scentsDisplay.textContent = 'Scents: (None Selected)';
  } else {
    const names = selectedGiftScents.map(sid => PRODUCTS[sid].name).join(' & ');
    scentsDisplay.textContent = `Scents: ${names}`;
  }
}

// ==================== INTERACTIVE 360° CANVAS RENDERING ====================

function init360Viewer() {
  const canvas = document.getElementById('canvas-360');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width;
  let height = canvas.height;
  let cx = width / 2;
  let cy = height / 2 + 10;
  let radius = 65;
  let jarHeight = 160;
  
  let rotationAngle = 0; // in radians
  let isDragging = false;
  let startX = 0;

  // Render variables
  let labelText = "L U M I N O";
  let labelDesc = "SANDALWOOD NOIR";
  let jarColor = "#111111"; // Charcoal
  let goldAccent = "#C8A97E";
  let waxColor = "#f3ede3";

  function draw() {
    ctx.clearRect(0, 0, width, height);
    
    // 1. Soft Shadow Ellipse at bottom
    ctx.beginPath();
    let shadowGrad = ctx.createRadialGradient(cx, cy + jarHeight/2, 5, cx, cy + jarHeight/2, radius + 25);
    shadowGrad.addColorStop(0, 'rgba(0,0,0,0.35)');
    shadowGrad.addColorStop(0.5, 'rgba(0,0,0,0.15)');
    shadowGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadowGrad;
    ctx.ellipse(cx, cy + jarHeight/2 + 5, radius + 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Back inner wax (visible only if top is transparent or open, jar is open)
    // Draw the cylinder backing
    ctx.beginPath();
    ctx.fillStyle = jarColor;
    ctx.ellipse(cx, cy - jarHeight/2, radius, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Draw Jar Cylinder Body
    // Rounded rectangular shape
    ctx.beginPath();
    ctx.moveTo(cx - radius, cy - jarHeight/2);
    ctx.lineTo(cx - radius, cy + jarHeight/2);
    ctx.ellipse(cx, cy + jarHeight/2, radius, 14, 0, Math.PI, 0, true);
    ctx.lineTo(cx + radius, cy - jarHeight/2);
    ctx.ellipse(cx, cy - jarHeight/2, radius, 14, 0, 0, Math.PI, true);
    ctx.closePath();
    
    // Shaded metallic/matte charcoal linear gradient
    let jarGrad = ctx.createLinearGradient(cx - radius, 0, cx + radius, 0);
    jarGrad.addColorStop(0, '#2d2d2d');
    jarGrad.addColorStop(0.2, '#1a1a1a');
    jarGrad.addColorStop(0.5, '#0d0d0d');
    jarGrad.addColorStop(0.8, '#1b1b1b');
    jarGrad.addColorStop(1, '#080808');
    ctx.fillStyle = jarGrad;
    ctx.fill();

    // Golden Rim outline highlight
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(200, 169, 126, 0.4)';
    ctx.stroke();

    // 4. Draw Label (Approximating cylinder wrap)
    // The label centers around rotationAngle
    let cos = Math.cos(rotationAngle);
    let sin = Math.sin(rotationAngle);
    
    // If the label is facing the front
    if (cos > 0) {
      let labelWidth = 85 * cos;
      let labelX = cx + (radius - 1) * sin - labelWidth / 2;
      let labelY = cy - 20;
      let labelH = 75;

      // Draw paper texture background card
      ctx.fillStyle = '#F8F5F0';
      ctx.beginPath();
      // Draw with slight curvature mapping top/bottom ellipses
      let labelRadiusX = labelWidth / 2;
      ctx.moveTo(labelX, labelY);
      ctx.quadraticCurveTo(labelX + labelRadiusX, labelY + 4 * cos, labelX + labelWidth, labelY);
      ctx.lineTo(labelX + labelWidth, labelY + labelH);
      ctx.quadraticCurveTo(labelX + labelRadiusX, labelY + labelH + 4 * cos, labelX, labelY + labelH);
      ctx.closePath();
      ctx.fill();
      
      // Label inner gold border
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = goldAccent;
      ctx.beginPath();
      ctx.moveTo(labelX + 3, labelY + 3);
      ctx.quadraticCurveTo(labelX + labelRadiusX, labelY + 3 + 4 * cos, labelX + labelWidth - 3, labelY + 3);
      ctx.lineTo(labelX + labelWidth - 3, labelY + labelH - 3);
      ctx.quadraticCurveTo(labelX + labelRadiusX, labelY + labelH - 3 + 4 * cos, labelX + 3, labelY + labelH - 3);
      ctx.closePath();
      ctx.stroke();

      // Draw compressed typography inside the label
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#111111';
      
      // Brand Name
      ctx.font = `italic 11px Cormorant Garamond`;
      ctx.fillText(labelText, cx + (radius - 1) * sin, labelY + 28);
      
      // Scent Name
      ctx.font = `600 5.5px Inter`;
      ctx.fillText(labelDesc, cx + (radius - 1) * sin, labelY + 45);

      // Specs
      ctx.font = `300 4px Inter`;
      ctx.fillStyle = '#888';
      ctx.fillText("BATCH 04 • 70 HOURS", cx + (radius - 1) * sin, labelY + 58);
      ctx.restore();
    }

    // 5. Draw lit wick and flickering flame
    let wickX = cx;
    let wickY = cy - jarHeight/2 - 2;
    
    // Draw cotton wick
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#222222';
    ctx.beginPath();
    ctx.moveTo(wickX, wickY);
    ctx.lineTo(wickX, wickY - 8);
    ctx.stroke();

    // Flickering gold flame
    ctx.save();
    let flicker = Math.random() * 0.15;
    let flameW = 12 + flicker * 10;
    let flameH = 24 - flicker * 12;
    
    // Draw soft aura around flame
    let auraGrad = ctx.createRadialGradient(wickX, wickY - 18, 1, wickX, wickY - 18, 30);
    auraGrad.addColorStop(0, 'rgba(200, 169, 126, 0.45)');
    auraGrad.addColorStop(1, 'rgba(200, 169, 126, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(wickX, wickY - 18, 30, 0, Math.PI * 2);
    ctx.fill();

    // Flame paths
    ctx.beginPath();
    let flameGrad = ctx.createLinearGradient(wickX, wickY - 8, wickX, wickY - 8 - flameH);
    flameGrad.addColorStop(0, 'rgba(200, 80, 0, 0.9)');
    flameGrad.addColorStop(0.5, 'rgba(200, 169, 126, 0.95)');
    flameGrad.addColorStop(0.9, 'rgba(255, 255, 255, 1)');
    ctx.fillStyle = flameGrad;
    
    ctx.moveTo(wickX, wickY - 8);
    // Draw tear drop curves
    ctx.bezierCurveTo(wickX - flameW/2, wickY - 8, wickX - flameW/2, wickY - 8 - flameH * 0.6, wickX, wickY - 8 - flameH);
    ctx.bezierCurveTo(wickX + flameW/2, wickY - 8 - flameH * 0.6, wickX + flameW/2, wickY - 8, wickX, wickY - 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Event listners for interactive drag
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    let dx = e.clientX - startX;
    startX = e.clientX;
    rotationAngle += dx * 0.012; // speed scale
    draw();
  });

  // Touch triggers
  canvas.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
  });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    let dx = e.touches[0].clientX - startX;
    startX = e.touches[0].clientX;
    rotationAngle += dx * 0.015;
    draw();
  });

  // Simple auto loop when inactive
  setInterval(() => {
    if (!isDragging) {
      rotationAngle += 0.003;
      draw();
    }
  }, 30);
  
  draw();
}

// ==================== SCENT FILTER SYSTEM ====================

function initScentFilter() {
  const tabs = document.querySelectorAll('.scent-tab');
  const cards = document.querySelectorAll('#scent-container > div');

  tabs.forEach(tab => {
    tab.onclick = () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const profile = tab.getAttribute('data-scent');
      
      cards.forEach(card => {
        const cardProfile = card.getAttribute('data-scent-profile');
        if (profile === 'all' || cardProfile === profile) {
          gsap.to(card, { display: 'flex', opacity: 1, scale: 1, duration: 0.4 });
        } else {
          gsap.to(card, { display: 'none', opacity: 0, scale: 0.95, duration: 0.4 });
        }
      });
    };
  });
}

// ==================== LUXURY SHOP FILTER & SORT ====================

function initShopFilters() {
  const filterBtns = document.querySelectorAll('.shop-filter-btn');
  const sortSelect = document.getElementById('sort-select');
  const gridItems = document.querySelectorAll('#shop-grid > div');
  const shopGrid = document.getElementById('shop-grid');

  let activeFilter = 'all';

  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => {
        b.classList.remove('text-gold', 'font-semibold');
      });
      btn.classList.add('text-gold', 'font-semibold');
      
      activeFilter = btn.getAttribute('data-filter');
      applyShopFiltersAndSort();
    };
  });

  if (sortSelect) {
    sortSelect.onchange = () => {
      applyShopFiltersAndSort();
    };
  }

  function applyShopFiltersAndSort() {
    // 1. Filter elements
    let visibleItems = [];
    gridItems.forEach(item => {
      const scent = item.getAttribute('data-scent');
      if (activeFilter === 'all' || scent === activeFilter) {
        item.style.display = 'flex';
        visibleItems.push(item);
      } else {
        item.style.style = 'none';
        item.style.display = 'none';
      }
    });

    // 2. Sort items
    const sortVal = sortSelect ? sortSelect.value : 'featured';
    if (sortVal !== 'featured') {
      const sorted = [...visibleItems].sort((a, b) => {
        const priceA = parseFloat(a.getAttribute('data-price'));
        const priceB = parseFloat(b.getAttribute('data-price'));
        return sortVal === 'price-low' ? priceA - priceB : priceB - priceA;
      });
      
      // Clear grid and re-append in sorted order
      sorted.forEach(item => {
        shopGrid.appendChild(item);
      });
    }
  }
}

// ==================== AURA FOLLOW INTERACTION ====================

function initAuraGlow() {
  const aura = document.getElementById('cursor-aura');
  if (!aura) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  
  // Set initial position centered
  gsap.set(aura, { x: mouseX, y: mouseY });

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Check dark backgrounds to toggle body dark classes (for aura colors blend modes)
    const el = document.elementFromPoint(mouseX, mouseY);
    if (el) {
      const parentSec = el.closest('section');
      if (parentSec && (parentSec.classList.contains('bg-charcoal') || parentSec.tagName.toLowerCase() === 'footer')) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
    }
    
    gsap.to(aura, {
      x: mouseX,
      y: mouseY,
      duration: 0.6,
      ease: 'power3.out'
    });
  });
}

// ==================== EDITORIAL SCROLL REVEALS ====================

function initScrollReveals() {
  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Fade up sections on scroll
  const reveals = document.querySelectorAll('.reveal-up');
  reveals.forEach(el => {
    gsap.fromTo(el, 
      { opacity: 0, y: 35 },
      {
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Parallax Hero background image
  const heroBg = document.getElementById('hero-bg-img');
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: 'section.relative',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }
}

// ==================== MOBILE MENU DRAWER ====================

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-menu');
  const drawerInner = document.getElementById('mobile-menu-inner');
  const path = document.getElementById('menu-icon-path');

  let isOpen = false;

  btn.onclick = () => {
    isOpen = !isOpen;
    if (isOpen) {
      drawer.classList.remove('pointer-events-none', 'opacity-0');
      drawer.classList.add('opacity-100');
      drawerInner.classList.remove('-translate-x-full');
      path.setAttribute('d', 'M6 18L18 6M6 6l12 12'); // cross
    } else {
      closeMobileMenu();
    }
  };

  // Close drawer if background is clicked
  drawer.onclick = (e) => {
    if (e.target === drawer) {
      closeMobileMenu();
    }
  };

  // Click interceptor inside mobile menu
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = link.getAttribute('data-view');
      window.location.hash = targetView;
      closeMobileMenu();
    });
  });
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobile-menu');
  const drawerInner = document.getElementById('mobile-menu-inner');
  const path = document.getElementById('menu-icon-path');
  
  drawer.classList.add('pointer-events-none', 'opacity-0');
  drawer.classList.remove('opacity-100');
  drawerInner.classList.add('-translate-x-full');
  if (path) path.setAttribute('d', 'M4 6h16M4 12h16M4 18h16'); // bars
}

// ==================== DOM INSTANTIATION ====================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Router & View setup
  initRouter();

  // 2. Cart setup
  updateCartUI();
  
  const cartBtn = document.getElementById('cart-btn');
  const cartClose = document.getElementById('cart-close-btn');
  const cartDrawer = document.getElementById('cart-drawer');

  if (cartBtn) cartBtn.onclick = openCart;
  if (cartClose) cartClose.onclick = closeCart;
  
  if (cartDrawer) {
    cartDrawer.onclick = (e) => {
      if (e.target === cartDrawer) closeCart();
    };
  }

  // Proceed checkout mock
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      alert("Proceeding to secure luxury payment gateway. Thank you for collecting Lumino.");
    };
  }

  // Quick add selectors on cards
  document.querySelectorAll('.quick-add-btn').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = parseInt(btn.getAttribute('data-price'));
      addToCart(id, name, price);
      openCart();
    };
  });

  // Anchor links linking to detail page direct
  document.querySelectorAll('.shop-btn-direct').forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-id');
      window.location.hash = `details?id=${id}`;
    };
  });

  // 3. Components
  initAuraGlow();
  init360Viewer();
  initScentFilter();
  initGiftBuilder();
  initShopFilters();
  initMobileMenu();

  // 4. Scroll reveals (Delayed slightly for asset paint)
  setTimeout(() => {
    initScrollReveals();
  }, 100);

  // 5. Form handlers
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.onsubmit = (e) => {
      e.preventDefault();
      alert("Your concierge inquiry has been securely sent. A Lumino representative will connect shortly.");
      contactForm.reset();
    };
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.onsubmit = (e) => {
      e.preventDefault();
      document.getElementById('newsletter-success').classList.remove('hidden');
      newsletterForm.reset();
    };
  }
});

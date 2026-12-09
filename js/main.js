/* ==========================================================================
   Shree Umiya Namkeen - Keshod — Main Frontend JavaScript
   Purely static showcase interactions (localStorage cart, filters, UI)
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Product Catalog Data (Strictly ONLY TWO categories: namkeen, sweets)
  // ------------------------------------------------------------------------
  const PRODUCTS = [
    // NAMKEEN (6 items)
    {
      id: 'sev',
      category: 'namkeen',
      categoryLabel: 'Namkeen',
      cardTitle: 'Sev',
      title: 'Besan Sev',
      description: 'Light, crisp, golden gram-flour strands seasoned delicately with ajwain and mild spices. Perfect for tea-time snacking and chaats.',
      reviews: 124,
      image: 'images/namkeen/sev.jpg',
      gallery: [
        'images/namkeen/sev.jpg',
        'images/namkeen/mixture.jpg',
        'images/namkeen/aloo-sev.jpg'
      ],
      prices: {
        '250 g': { price: 85, mrp: 95 },
        '500 g': { price: 160, mrp: 180 },
        '1 kg': { price: 310, mrp: 350 }
      }
    },
    {
      id: 'mixture',
      category: 'namkeen',
      categoryLabel: 'Namkeen',
      cardTitle: 'Mixture',
      title: 'Mixture Namkeen',
      description: 'A classic and crunchy mixture made from sev, peanuts, lentils and aromatic spices.',
      reviews: 156,
      image: 'images/namkeen/mixture.jpg',
      gallery: [
        'images/namkeen/mixture.jpg',
        'images/namkeen/sev.jpg',
        'images/namkeen/chana-dal.jpg'
      ],
      prices: {
        '250 g': { price: 95, mrp: 105 },
        '500 g': { price: 180, mrp: 200 },
        '1 kg': { price: 350, mrp: 390 }
      }
    },
    {
      id: 'gathiya',
      category: 'namkeen',
      categoryLabel: 'Namkeen',
      cardTitle: 'Gathiya',
      title: 'Bhavnagari Gathiya',
      description: 'Authentic Gujarati melt-in-mouth crunchy gram-flour sticks flavored with black pepper, hing, and carom seeds.',
      reviews: 98,
      image: 'images/namkeen/gathiya.jpg',
      gallery: [
        'images/namkeen/gathiya.jpg',
        'images/namkeen/sev.jpg',
        'images/namkeen/mixture.jpg'
      ],
      prices: {
        '250 g': { price: 80, mrp: 90 },
        '500 g': { price: 150, mrp: 170 },
        '1 kg': { price: 290, mrp: 325 }
      }
    },
    {
      id: 'masala-peanuts',
      category: 'namkeen',
      categoryLabel: 'Namkeen',
      cardTitle: 'Masala Peanuts',
      title: 'Masala Peanuts',
      description: 'Crunchy roasted peanuts coated in a spiced gram-flour crust with tangy chaat masala, cloves, and black salt.',
      reviews: 142,
      image: 'images/namkeen/masala-peanuts.jpg',
      gallery: [
        'images/namkeen/masala-peanuts.jpg',
        'images/namkeen/chana-dal.jpg',
        'images/namkeen/mixture.jpg'
      ],
      prices: {
        '250 g': { price: 90, mrp: 100 },
        '500 g': { price: 170, mrp: 190 },
        '1 kg': { price: 330, mrp: 370 }
      }
    },
    {
      id: 'aloo-sev',
      category: 'namkeen',
      categoryLabel: 'Namkeen',
      cardTitle: 'Aloo Sev',
      title: 'Aloo Sev',
      description: 'Zesty potato and gram-flour bhujia noodles infused with mint, dry mango powder, and roasted cumin.',
      reviews: 112,
      image: 'images/namkeen/aloo-sev.jpg',
      gallery: [
        'images/namkeen/aloo-sev.jpg',
        'images/namkeen/sev.jpg',
        'images/namkeen/gathiya.jpg'
      ],
      prices: {
        '250 g': { price: 85, mrp: 95 },
        '500 g': { price: 160, mrp: 180 },
        '1 kg': { price: 310, mrp: 350 }
      }
    },
    {
      id: 'chana-dal',
      category: 'namkeen',
      categoryLabel: 'Namkeen',
      cardTitle: 'Chana Dal',
      title: 'Crispy Chana Dal',
      description: 'Golden-fried split Bengal gram seasoned with black pepper, amchur, and rock salt for a crisp savory bite.',
      reviews: 89,
      image: 'images/namkeen/chana-dal.jpg',
      gallery: [
        'images/namkeen/chana-dal.jpg',
        'images/namkeen/masala-peanuts.jpg',
        'images/namkeen/mixture.jpg'
      ],
      prices: {
        '250 g': { price: 80, mrp: 90 },
        '500 g': { price: 150, mrp: 170 },
        '1 kg': { price: 290, mrp: 325 }
      }
    },

    // SWEETS (6 items)
    {
      id: 'kaju-katli',
      category: 'sweets',
      categoryLabel: 'Sweets',
      cardTitle: 'Kaju Katli',
      title: 'Kaju Katli',
      description: 'Signature diamond-cut cashew fudge crafted from premium Goan cashews, slow-cooked sugar syrup, and pure edible silver varq.',
      reviews: 284,
      image: 'images/sweets/kaju-katli.jpg',
      gallery: [
        'images/sweets/kaju-katli.jpg',
        'images/sweets/mysore-pak.jpg',
        'images/sweets/motichoor-ladoo.jpg'
      ],
      prices: {
        '250 g': { price: 390, mrp: 435 },
        '500 g': { price: 760, mrp: 845 },
        '1 kg': { price: 1480, mrp: 1650 }
      }
    },
    {
      id: 'motichoor-ladoo',
      category: 'sweets',
      categoryLabel: 'Sweets',
      cardTitle: 'Motichoor Ladoo',
      title: 'Motichoor Ladoo',
      description: 'Delicate saffron-kissed boondi pearls soaked in cardamom sugar syrup, prepared in pure desi ghee and garnished with pistachios.',
      reviews: 215,
      image: 'images/sweets/motichoor-ladoo.jpg',
      gallery: [
        'images/sweets/motichoor-ladoo.jpg',
        'images/sweets/besan-ladoo.jpg',
        'images/sweets/kaju-katli.jpg'
      ],
      prices: {
        '250 g': { price: 215, mrp: 240 },
        '500 g': { price: 420, mrp: 470 },
        '1 kg': { price: 820, mrp: 910 }
      }
    },
    {
      id: 'besan-ladoo',
      category: 'sweets',
      categoryLabel: 'Sweets',
      cardTitle: 'Besan Ladoo',
      title: 'Besan Ladoo',
      description: 'Slow-roasted coarse chickpea flour blended with aromatic cow ghee, crushed green cardamom, and roasted almond slivers.',
      reviews: 178,
      image: 'images/sweets/besan-ladoo.jpg',
      gallery: [
        'images/sweets/besan-ladoo.jpg',
        'images/sweets/motichoor-ladoo.jpg',
        'images/sweets/mysore-pak.jpg'
      ],
      prices: {
        '250 g': { price: 185, mrp: 205 },
        '500 g': { price: 360, mrp: 400 },
        '1 kg': { price: 700, mrp: 780 }
      }
    },
    {
      id: 'rasgulla',
      category: 'sweets',
      categoryLabel: 'Sweets',
      cardTitle: 'Rasgulla',
      title: 'Sponge Rasgulla',
      description: 'Soft, pillowy fresh chhena dumplings gently poached in light fragrant rose and cardamom syrup.',
      reviews: 163,
      image: 'images/sweets/rasgulla.jpg',
      gallery: [
        'images/sweets/rasgulla.jpg',
        'images/sweets/gulab-jamun.jpg',
        'images/sweets/kaju-katli.jpg'
      ],
      prices: {
        '250 g': { price: 155, mrp: 175 },
        '500 g': { price: 300, mrp: 335 },
        '1 kg': { price: 580, mrp: 645 }
      }
    },
    {
      id: 'gulab-jamun',
      category: 'sweets',
      categoryLabel: 'Sweets',
      cardTitle: 'Gulab Jamun',
      title: 'Gulab Jamun',
      description: 'Rich khoya and paneer dumplings fried to a deep golden caramel hue and steeped in warm saffron-rose syrup.',
      reviews: 241,
      image: 'images/sweets/gulab-jamun.jpg',
      gallery: [
        'images/sweets/gulab-jamun.jpg',
        'images/sweets/rasgulla.jpg',
        'images/sweets/motichoor-ladoo.jpg'
      ],
      prices: {
        '250 g': { price: 165, mrp: 185 },
        '500 g': { price: 320, mrp: 355 },
        '1 kg': { price: 620, mrp: 690 }
      }
    },
    {
      id: 'mysore-pak',
      category: 'sweets',
      categoryLabel: 'Sweets',
      cardTitle: 'Mysore Pak',
      title: 'Ghee Mysore Pak',
      description: 'Traditional royal South Indian fudge with a rich porous golden crumb crafted from roasted gram flour and generous pure ghee.',
      reviews: 134,
      image: 'images/sweets/mysore-pak.jpg',
      gallery: [
        'images/sweets/mysore-pak.jpg',
        'images/sweets/besan-ladoo.jpg',
        'images/sweets/kaju-katli.jpg'
      ],
      prices: {
        '250 g': { price: 205, mrp: 230 },
        '500 g': { price: 400, mrp: 445 },
        '1 kg': { price: 780, mrp: 870 }
      }
    }
  ];

  const DEFAULT_CART = [
    { id: 'mixture', weight: '500 g', qty: 1 },
    { id: 'kaju-katli', weight: '500 g', qty: 1 }
  ];

  const CART_KEY = 'shreeji_cart_v1';

  // ------------------------------------------------------------------------
  // 2. Cart Helpers (localStorage)
  // ------------------------------------------------------------------------
  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw === null) {
        // Seed demo items once so Cart & Checkout showcase works immediately
        localStorage.setItem(CART_KEY, JSON.stringify(DEFAULT_CART));
        return DEFAULT_CART.slice();
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return DEFAULT_CART.slice();
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
    updateCartBadge();
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[1];
  }

  function addToCart(productId, weight, qty) {
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId && item.weight === weight);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, weight: weight, qty: qty });
    }
    saveCart(cart);
  }

  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
    badges.forEach((b) => {
      b.textContent = totalCount;
    });
  }

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function showToast(message) {
    let toast = document.getElementById('umiyanamkeenToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'umiyanamkeenToast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // ------------------------------------------------------------------------
  // 3. Header Interactions (Mobile Nav + Search Modal)
  // ------------------------------------------------------------------------
  function initNavigation() {
    const toggle = document.getElementById('mobileMenuToggle');
    const nav = document.getElementById('mainNavLinks');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    const searchBtn = document.getElementById('openSearchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('globalSearchResults');
    const closeSearchBtn = document.getElementById('closeSearchBtn');

    function renderSearch(query) {
      if (!searchResults) return;
      const q = (query || '').trim().toLowerCase();
      const matches = q
        ? PRODUCTS.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.cardTitle.toLowerCase().includes(q) ||
              p.categoryLabel.toLowerCase().includes(q) ||
              p.description.toLowerCase().includes(q)
          )
        : PRODUCTS.slice(0, 6);

      if (!matches.length) {
        searchResults.innerHTML =
          '<p style="padding:18px;text-align:center;color:var(--text-muted);">No sweets or namkeen found for "' +
          escapeHtml(q) +
          '".</p>';
        return;
      }

      searchResults.innerHTML = matches
        .map(
          (p) => `
          <a class="search-result-item" href="product-details.html?id=${p.id}">
            <img src="${p.image}" alt="${escapeHtml(p.title)}">
            <div class="search-result-meta">
              <div class="search-result-title">${escapeHtml(p.title)}</div>
              <div class="search-result-cat">${escapeHtml(p.categoryLabel)} • 500 g</div>
            </div>
            <div class="search-result-price">${formatINR(p.prices['500 g'].price)}</div>
          </a>
        `
        )
        .join('');
    }

    if (searchBtn && searchOverlay) {
      searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('open');
        renderSearch('');
        setTimeout(() => searchInput && searchInput.focus(), 60);
      });

      if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', () => {
          searchOverlay.classList.remove('open');
        });
      }

      searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
          searchOverlay.classList.remove('open');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay.classList.contains('open')) {
          searchOverlay.classList.remove('open');
        }
      });

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          renderSearch(e.target.value);
        });
      }
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ------------------------------------------------------------------------
  // 4. Category Catalog Filtering (Namkeen & Sweets Pages)
  // ------------------------------------------------------------------------
  function initCatalogPage(category) {
    const grid = document.getElementById('catalogProductGrid');
    if (!grid) return;

    const priceCheckboxes = Array.from(document.querySelectorAll('input[name="priceFilter"]'));
    const weightCheckboxes = Array.from(document.querySelectorAll('input[name="weightFilter"]'));
    const resetBtn = document.getElementById('resetFiltersBtn');

    function getActiveWeight() {
      const checked = weightCheckboxes.filter((c) => c.checked).map((c) => c.value);
      return checked.length ? checked[0] : '500 g';
    }

    function matchesPrice(price, ranges) {
      if (!ranges.length) return true;
      return ranges.some((range) => {
        if (range === 'under-100') return price < 100;
        if (range === '100-200') return price >= 100 && price <= 200;
        if (range === '200-500') return price > 200 && price <= 500;
        if (range === '100-250') return price >= 100 && price <= 250;
        if (range === '250-500') return price > 250 && price <= 500;
        return true;
      });
    }

    function renderCatalog() {
      const activeWeight = getActiveWeight();
      const activePriceRanges = priceCheckboxes.filter((c) => c.checked).map((c) => c.value);

      const items = PRODUCTS.filter((p) => {
        if (p.category !== category) return false;
        const unitPrice = p.prices[activeWeight].price;
        return matchesPrice(unitPrice, activePriceRanges);
      });

      if (resetBtn) {
        const hasFilters = activePriceRanges.length > 0 || weightCheckboxes.some((c) => c.checked);
        resetBtn.style.display = hasFilters ? 'inline-block' : 'none';
      }

      if (!items.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3 style="margin-bottom:8px;">No products match the selected filters</h3>
            <p style="color:var(--text-muted);margin-bottom:16px;">Try clearing your price or weight filters to view all ${category} items.</p>
            <button type="button" class="btn btn-maroon btn-sm" id="inlineResetBtn">Reset Filters</button>
          </div>
        `;
        const inlineReset = document.getElementById('inlineResetBtn');
        if (inlineReset) inlineReset.addEventListener('click', clearAllFilters);
        return;
      }

      grid.innerHTML = items
        .map((p) => {
          const unitPrice = p.prices[activeWeight].price;
          return `
            <article class="product-card">
              <a href="product-details.html?id=${p.id}&weight=${encodeURIComponent(activeWeight)}" class="product-img-wrap">
                <img src="${p.image}" alt="${escapeHtml(p.cardTitle)}" loading="lazy">
              </a>
              <h3 class="product-title">${escapeHtml(p.cardTitle)}</h3>
              <p class="product-price-line">${formatINR(unitPrice)} / ${escapeHtml(activeWeight)}</p>
              <a href="product-details.html?id=${p.id}&weight=${encodeURIComponent(activeWeight)}" class="btn btn-maroon">View Details</a>
            </article>
          `;
        })
        .join('');
    }

    function clearAllFilters() {
      priceCheckboxes.forEach((c) => (c.checked = false));
      weightCheckboxes.forEach((c) => (c.checked = false));
      renderCatalog();
    }

    priceCheckboxes.forEach((cb) => cb.addEventListener('change', renderCatalog));
    weightCheckboxes.forEach((cb) =>
      cb.addEventListener('change', (e) => {
        // Keep single active weight display crisp when clicked, or allow unchecking
        if (e.target.checked) {
          weightCheckboxes.forEach((other) => {
            if (other !== e.target) other.checked = false;
          });
        }
        renderCatalog();
      })
    );
    if (resetBtn) resetBtn.addEventListener('click', clearAllFilters);

    renderCatalog();
  }

  // ------------------------------------------------------------------------
  // 5. Product Details Page
  // ------------------------------------------------------------------------
  function initProductDetailsPage() {
    const container = document.getElementById('productDetailRoot');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const product = getProductById(params.get('id') || 'mixture');
    let selectedWeight = params.get('weight') && product.prices[params.get('weight')] ? params.get('weight') : '500 g';
    let qty = 1;

    // Update Breadcrumb
    const bcCategory = document.getElementById('detailBcCategory');
    const bcProduct = document.getElementById('detailBcProduct');
    if (bcCategory) {
      bcCategory.textContent = product.categoryLabel;
      bcCategory.href = product.category === 'namkeen' ? 'namkeen.html' : 'sweets.html';
    }
    if (bcProduct) {
      bcProduct.textContent = product.cardTitle;
    }
    document.title = `${product.title} | Shree Umiya Namkeen - Keshod`;

    const mainImg = document.getElementById('detailMainImg');
    const thumbsWrap = document.getElementById('detailThumbs');
    const titleEl = document.getElementById('detailTitle');
    const reviewsEl = document.getElementById('detailReviews');
    const descEl = document.getElementById('detailDesc');
    const weightButtons = Array.from(document.querySelectorAll('.weight-btn'));
    const priceEl = document.getElementById('detailPrice');
    const mrpEl = document.getElementById('detailMrp');
    const discountEl = document.getElementById('detailDiscount');
    const qtyValueEl = document.getElementById('detailQtyValue');
    const qtyMinusBtn = document.getElementById('detailQtyMinus');
    const qtyPlusBtn = document.getElementById('detailQtyPlus');
    const addBtn = document.getElementById('detailAddToCartBtn');

    if (titleEl) titleEl.textContent = product.title;
    if (reviewsEl) reviewsEl.textContent = `(${product.reviews} Reviews)`;
    if (descEl) descEl.textContent = product.description;

    if (mainImg) {
      mainImg.src = product.image;
      mainImg.alt = product.title;
    }

    if (thumbsWrap) {
      thumbsWrap.innerHTML = product.gallery
        .map(
          (src, idx) => `
          <button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${src}" aria-label="View angle ${idx + 1}">
            <img src="${src}" alt="${escapeHtml(product.title)} view ${idx + 1}">
          </button>
        `
        )
        .join('');

      thumbsWrap.querySelectorAll('.thumb-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          thumbsWrap.querySelectorAll('.thumb-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          if (mainImg) mainImg.src = btn.dataset.src;
        });
      });
    }

    function updatePriceDisplay() {
      const info = product.prices[selectedWeight];
      const off = Math.round(((info.mrp - info.price) / info.mrp) * 100);
      if (priceEl) priceEl.textContent = formatINR(info.price);
      if (mrpEl) mrpEl.textContent = formatINR(info.mrp);
      if (discountEl) discountEl.textContent = `${off}% OFF`;

      weightButtons.forEach((b) => {
        b.classList.toggle('active', b.dataset.weight === selectedWeight);
      });
    }

    weightButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedWeight = btn.dataset.weight;
        updatePriceDisplay();
      });
    });

    if (qtyMinusBtn && qtyPlusBtn && qtyValueEl) {
      qtyMinusBtn.addEventListener('click', () => {
        if (qty > 1) {
          qty -= 1;
          qtyValueEl.textContent = qty;
        }
      });
      qtyPlusBtn.addEventListener('click', () => {
        if (qty < 20) {
          qty += 1;
          qtyValueEl.textContent = qty;
        }
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToCart(product.id, selectedWeight, qty);
        showToast(
          `<span>Added <strong>${escapeHtml(product.title)}</strong> (${selectedWeight} × ${qty})</span> <a href="cart.html">View Cart →</a>`
        );
      });
    }

    updatePriceDisplay();
  }

  // ------------------------------------------------------------------------
  // 6. Cart Page
  // ------------------------------------------------------------------------
  function initCartPage() {
    const tbody = document.getElementById('cartTableBody');
    if (!tbody) return;

    const countEl = document.getElementById('cartItemCountText');
    const subtotalEl = document.getElementById('cartSubtotal');
    const totalEl = document.getElementById('cartTotal');
    const tableWrap = document.getElementById('cartContentWrap');
    const emptyWrap = document.getElementById('cartEmptyWrap');
    const restoreBtn = document.getElementById('restoreDemoCartBtn');

    function renderCart() {
      const cart = getCart();
      const totalItems = cart.reduce((s, item) => s + item.qty, 0);
      if (countEl) countEl.textContent = `(${totalItems} ${totalItems === 1 ? 'item' : 'items'})`;

      if (!cart.length) {
        if (tableWrap) tableWrap.style.display = 'none';
        if (emptyWrap) emptyWrap.style.display = 'block';
        return;
      }

      if (tableWrap) tableWrap.style.display = 'block';
      if (emptyWrap) emptyWrap.style.display = 'none';

      let subtotal = 0;

      tbody.innerHTML = cart
        .map((item, idx) => {
          const p = getProductById(item.id);
          const unitPrice = (p.prices[item.weight] || p.prices['500 g']).price;
          const lineTotal = unitPrice * item.qty;
          subtotal += lineTotal;

          return `
            <tr>
              <td>
                <div class="cart-product-cell">
                  <img src="${p.image}" alt="${escapeHtml(p.title)}">
                  <div>
                    <a href="product-details.html?id=${p.id}" class="cart-product-name">${escapeHtml(p.title)}</a>
                    <div class="cart-product-weight">${escapeHtml(item.weight)}</div>
                  </div>
                </div>
              </td>
              <td style="font-weight:600;">${formatINR(unitPrice)}</td>
              <td>
                <div class="qty-stepper">
                  <button type="button" data-action="dec" data-idx="${idx}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
                </div>
              </td>
              <td style="font-weight:700;color:var(--text-dark);">${formatINR(lineTotal)}</td>
              <td style="text-align:right;">
                <button type="button" class="cart-remove-btn" data-action="remove" data-idx="${idx}" aria-label="Remove item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </td>
            </tr>
          `;
        })
        .join('');

      if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
      if (totalEl) totalEl.textContent = formatINR(subtotal);

      tbody.querySelectorAll('button[data-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          const action = btn.dataset.action;
          const updated = getCart();
          if (!updated[idx]) return;

          if (action === 'inc') {
            updated[idx].qty = Math.min(20, updated[idx].qty + 1);
          } else if (action === 'dec') {
            if (updated[idx].qty > 1) {
              updated[idx].qty -= 1;
            } else {
              updated.splice(idx, 1);
            }
          } else if (action === 'remove') {
            updated.splice(idx, 1);
          }
          saveCart(updated);
          renderCart();
        });
      });
    }

    if (restoreBtn) {
      restoreBtn.addEventListener('click', () => {
        saveCart(DEFAULT_CART.slice());
        renderCart();
      });
    }

    renderCart();
  }

  // ------------------------------------------------------------------------
  // 7. Checkout Page (Static Showcase)
  // ------------------------------------------------------------------------
  function initCheckoutPage() {
    const itemsContainer = document.getElementById('checkoutOrderItems');
    if (!itemsContainer) return;

    const subtotalEl = document.getElementById('checkoutSubtotal');
    const totalEl = document.getElementById('checkoutTotal');
    const form = document.getElementById('checkoutForm');
    const confirmationBox = document.getElementById('checkoutConfirmation');

    const cart = getCart();
    const displayCart = cart.length ? cart : DEFAULT_CART;

    let subtotal = 0;
    itemsContainer.innerHTML = displayCart
      .map((item) => {
        const p = getProductById(item.id);
        const unitPrice = (p.prices[item.weight] || p.prices['500 g']).price;
        const lineTotal = unitPrice * item.qty;
        subtotal += lineTotal;

        return `
          <div class="checkout-item">
            <div class="checkout-item-left">
              <img src="${p.image}" alt="${escapeHtml(p.title)}">
              <div>
                <div style="font-weight:600;color:var(--text-dark);font-size:0.94rem;">${escapeHtml(p.title)}</div>
                <div style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(item.weight)} × ${item.qty}</div>
              </div>
            </div>
            <div style="font-weight:600;color:var(--text-dark);">${formatINR(lineTotal)}</div>
          </div>
        `;
      })
      .join('');

    if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
    if (totalEl) totalEl.textContent = formatINR(subtotal);

    if (form && confirmationBox) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('fullName').value.trim();
        const mobile = document.getElementById('mobileNumber').value.trim();
        const address = document.getElementById('deliveryAddress').value.trim();

        if (!name || !mobile || !address) return;

        const demoOrderId = 'SW12345';
        confirmationBox.style.display = 'block';
        confirmationBox.innerHTML = `
          <h3 style="margin-bottom:6px;color:#065f46;">Order Placed Successfully! (Static Demo)</h3>
          <p style="margin-bottom:12px;">Thank you, <strong>${escapeHtml(name)}</strong>. Your showcase order ID is <strong>${demoOrderId}</strong>. No payment was charged because this is a static website.</p>
          <a href="order-tracking.html?id=${demoOrderId}" class="btn btn-maroon btn-sm">Track Your Order →</a>
        `;
        confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 8. Contact Us Page (WhatsApp Integration)
  // ------------------------------------------------------------------------
  function initContactPage() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('contactFeedback');
    if (!form || !feedback) return;

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name) {
        if (nameInput) nameInput.focus();
        return;
      }
      if (!email || (emailInput && !emailInput.checkValidity())) {
        if (emailInput) {
          emailInput.reportValidity();
          emailInput.focus();
        }
        return;
      }
      if (!message) {
        if (messageInput) messageInput.focus();
        return;
      }

      const whatsappNumber = '919974712738';
      const whatsappMessage =
        'Hello Shree Umiya Namkeen!\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n\n' +
        'Message:\n' +
        message + '\n\n' +
        'I am contacting you through your website.';

      const whatsappUrl =
        'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(whatsappMessage);

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      feedback.style.display = 'block';
      feedback.innerHTML =
        '<strong>Opening WhatsApp for ' + escapeHtml(name) + '...</strong> ' +
        'Please review and send your pre-filled message in WhatsApp. ' +
        '<a href="' + escapeHtml(whatsappUrl) + '" target="_blank" rel="noopener noreferrer" style="color:#065f46;font-weight:600;text-decoration:underline;">Click here if WhatsApp did not open</a>.';

      form.reset();
    });
  }

  // ------------------------------------------------------------------------
  // 9. Order Tracking Page (Static Demo)
  // ------------------------------------------------------------------------
  function initOrderTrackingPage() {
    const form = document.getElementById('trackingForm');
    if (!form) return;

    const input = document.getElementById('trackingOrderInput');
    const steps = Array.from(document.querySelectorAll('.step-item'));
    const statusBox = document.getElementById('trackingStatusBox');
    const chips = Array.from(document.querySelectorAll('.sample-chip'));

    const DEMO_ORDERS = {
      SW12345: {
        step: 3,
        status: 'Out for Delivery',
        eta: 'Expected Today by 7:30 PM',
        detail: 'Your freshly packed Mixture Namkeen & Kaju Katli box is out for delivery in Keshod.'
      },
      SW12346: {
        step: 4,
        status: 'Delivered',
        eta: 'Delivered Yesterday at 5:15 PM',
        detail: 'Your Shree Umiya festive sweets hamper was safely delivered.'
      },
      SW12347: {
        step: 2,
        status: 'Processing',
        eta: 'Dispatching Today',
        detail: 'Our halwai kitchen is freshly preparing and sealing your order.'
      }
    };

    function applyTracking(rawId) {
      const id = (rawId || 'SW12345').trim().toUpperCase() || 'SW12345';
      if (input) input.value = id;

      const record = DEMO_ORDERS[id] || {
        step: 1,
        status: 'Order Placed',
        eta: 'Estimated Delivery: 2–3 Days',
        detail: `Static demo tracking preview for Order ID ${id}.`
      };

      steps.forEach((stepEl, index) => {
        const stepNum = index + 1;
        stepEl.classList.remove('completed', 'active');
        if (stepNum < record.step) {
          stepEl.classList.add('completed');
        } else if (stepNum === record.step) {
          stepEl.classList.add('active');
        }
      });

      if (statusBox) {
        statusBox.innerHTML = `
          <div>
            <div style="font-size:0.82rem;color:var(--text-muted);">Order ID: <strong>${escapeHtml(id)}</strong></div>
            <div style="font-weight:700;font-size:1.05rem;color:var(--maroon-dark);margin:2px 0;">Status: ${escapeHtml(record.status)}</div>
            <div style="font-size:0.88rem;color:var(--text-body);">${escapeHtml(record.detail)}</div>
          </div>
          <div style="font-size:0.86rem;font-weight:600;color:var(--maroon);background:#fff;padding:8px 14px;border-radius:8px;border:1px solid var(--border);">
            ${escapeHtml(record.eta)}
          </div>
        `;
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      applyTracking(input.value);
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        applyTracking(chip.dataset.orderId);
      });
    });

    const params = new URLSearchParams(window.location.search);
    applyTracking(params.get('id') || 'SW12345');
  }

  // ------------------------------------------------------------------------
  // Bootstrap on DOM Ready
  // ------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initNavigation();

    const page = document.body.dataset.page;
    if (page === 'namkeen') initCatalogPage('namkeen');
    if (page === 'sweets') initCatalogPage('sweets');
    if (page === 'product-details') initProductDetailsPage();
    if (page === 'cart') initCartPage();
    if (page === 'checkout') initCheckoutPage();
    if (page === 'contact') initContactPage();
    if (page === 'order-tracking') initOrderTrackingPage();
  });
})();

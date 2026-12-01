/* ==========================================================================
   Steam Store UI — Interactive Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_CART_KEY = 'steam_ui_cart_v1';
  const STORAGE_WISHLIST_KEY = 'steam_ui_wishlist_v1';

  const state = {
    heroIndex: 0,
    heroTimer: null,
    heroPaused: false,
    activeTab: 'trending',
    activeGenre: 'All',
    hoveredGameId: null,
    cart: loadStorage(STORAGE_CART_KEY, []),
    wishlist: loadStorage(STORAGE_WISHLIST_KEY, []),
    wallet: 2450
  };

  // DOM References
  const heroStage = document.getElementById('hero-stage');
  const heroDots = document.getElementById('hero-dots');
  const heroPrevBtn = document.getElementById('hero-prev');
  const heroNextBtn = document.getElementById('hero-next');
  const heroCarousel = document.getElementById('hero-carousel');
  const specialsGrid = document.getElementById('specials-grid');
  const catalogList = document.getElementById('catalog-list');
  const catalogPreviewPanel = document.getElementById('catalog-preview-panel');
  const activeFilterPill = document.getElementById('active-filter-pill');
  const activeFilterLabel = document.getElementById('active-filter-label');
  const clearFilterBtn = document.getElementById('clear-filter-btn');

  const searchInput = document.getElementById('store-search-input');
  const searchBtn = document.getElementById('store-search-btn');
  const searchDropdown = document.getElementById('search-dropdown');

  const modalBackdrop = document.getElementById('game-modal-backdrop');
  const modalContent = document.getElementById('game-modal-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const cartBackdrop = document.getElementById('cart-drawer-backdrop');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartCountEl = document.getElementById('cart-count');
  const cartTotalEl = document.getElementById('cart-total-amount');
  const cartSavingsRow = document.getElementById('cart-savings-row');
  const cartSavingsEl = document.getElementById('cart-savings-amount');
  const openCartBtn = document.getElementById('open-cart-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const checkoutBtn = document.getElementById('checkout-btn');
  const clearCartBtn = document.getElementById('clear-cart-btn');

  const wishlistBackdrop = document.getElementById('wishlist-drawer-backdrop');
  const wishlistItemsContainer = document.getElementById('wishlist-items-container');
  const wishlistCountEl = document.getElementById('wishlist-count');
  const openWishlistBtn = document.getElementById('open-wishlist-btn');
  const wishlistCloseBtn = document.getElementById('wishlist-close-btn');

  const userWalletEl = document.getElementById('user-wallet');
  const userNameEl = document.getElementById('user-name');
  const userAvatarEl = document.getElementById('user-avatar');
  const logoutBtn = document.getElementById('logout-btn');
  const toastContainer = document.getElementById('toast-container');

  // Populate logged-in user info & bind Sign Out
  const currentUser = window.ComsueAuth ? window.ComsueAuth.getUser() : null;
  if (currentUser) {
    if (userNameEl) userNameEl.textContent = currentUser.username;
    if (userAvatarEl) userAvatarEl.textContent = currentUser.username.charAt(0).toUpperCase();
  }
  if (logoutBtn && window.ComsueAuth) {
    logoutBtn.addEventListener('click', () => {
      window.ComsueAuth.logout();
    });
  }

  // ========================================================================
  // Utilities
  // ========================================================================
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getDiscountedPrice(game) {
    if (game.price === 0) return 0;
    if (!game.discount) return game.price;
    return Math.round(game.price * (1 - game.discount / 100));
  }

  function formatTHB(amount) {
    if (amount === 0) return 'Free To Play';
    return '฿' + amount.toLocaleString('en-US');
  }

  function renderPriceBlock(game) {
    const finalPrice = getDiscountedPrice(game);
    if (game.price === 0) {
      return `<div class="price-block"><span class="price-regular">Free To Play</span></div>`;
    }
    if (game.discount > 0) {
      return `
        <div class="price-block">
          <span class="discount-pct">-${game.discount}%</span>
          <div class="price-values">
            <span class="price-original">฿${game.price.toLocaleString('en-US')}</span>
            <span class="price-final">฿${finalPrice.toLocaleString('en-US')}</span>
          </div>
        </div>
      `;
    }
    return `<div class="price-block"><span class="price-regular">฿${game.price.toLocaleString('en-US')}</span></div>`;
  }

  function renderPlatformIcons(platforms) {
    const icons = {
      win: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" title="Windows"><path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.2L21 2.8V11.5H11.5V4.2ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21.2L11.5 19.8V12.5Z"/></svg>`,
      mac: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" title="macOS"><path d="M18.7 19.5c-.8 1.2-1.7 2.4-3 2.4-1.3 0-1.7-.8-3.2-.8-1.5 0-2 .8-3.2.8-1.3 0-2.3-1.3-3.1-2.5C4.5 17 3.2 12.5 5 9.4c.9-1.5 2.5-2.5 4.2-2.5 1.3 0 2.5.9 3.3.9.8 0 2.3-1.1 3.9-.9.7 0 2.5.3 3.7 2-.1.1-2.2 1.3-2.2 3.9 0 3.1 2.7 4.1 2.8 4.2-.1.1-.4 1.5-2 2.5zM15.6 5.2c.7-.8 1.1-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.5 2.9-1.4z"/></svg>`,
      linux: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" title="SteamOS / Linux"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9.5" cy="10" r="1.4"/><circle cx="14.5" cy="10" r="1.4"/><path d="M9 15c1.5 1.2 4.5 1.2 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`
    };
    return `<span class="platform-icons">${platforms.map((p) => icons[p] || '').join('')}</span>`;
  }

  function showToast(message, isSuccess = false) {
    const toast = document.createElement('div');
    toast.className = `toast ${isSuccess ? 'toast-success' : ''}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function getGameById(id) {
    return STEAM_GAMES.find((g) => g.id === id);
  }

  // ========================================================================
  // 1. Featured & Recommended Hero Carousel
  // ========================================================================
  const featuredGames = STEAM_GAMES.filter((g) => g.categories.includes('featured'));

  function renderHeroCarousel() {
    const game = featuredGames[state.heroIndex];
    if (!game) return;

    heroStage.innerHTML = `
      <div class="hero-main-media">
        <img src="${game.coverImage}" alt="${game.title}" class="hero-main-img" id="hero-active-img" />
      </div>
      <div class="hero-info-panel">
        <h3 class="hero-game-title">${game.title}</h3>
        <div class="hero-thumbs">
          ${game.screenshots
            .slice(0, 4)
            .map(
              (src, idx) => `
              <button type="button" class="hero-thumb-btn ${idx === 0 ? 'active' : ''}" data-shot="${src}" aria-label="Preview screenshot ${idx + 1}">
                <img src="${src}" alt="${game.title} preview ${idx + 1}" />
              </button>
            `
            )
            .join('')}
        </div>
        <div class="hero-status-row">
          <div class="hero-status-label">${game.statusLabel}</div>
          <div class="hero-tags">
            ${game.tags.slice(0, 3).map((t) => `<span class="steam-tag-pill">${t}</span>`).join('')}
          </div>
        </div>
        <div class="hero-bottom-bar">
          ${renderPriceBlock(game)}
          ${renderPlatformIcons(game.platforms)}
        </div>
      </div>
    `;

    // Hover thumbnail swaps main hero image (signature Steam behavior!)
    const activeImg = document.getElementById('hero-active-img');
    const thumbBtns = heroStage.querySelectorAll('.hero-thumb-btn');
    thumbBtns.forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        activeImg.src = btn.dataset.shot;
        thumbBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        activeImg.src = btn.dataset.shot;
        thumbBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Clicking the hero stage opens the Game Detail Modal
    heroStage.onclick = () => openGameModal(game.id);

    // Render dots
    heroDots.innerHTML = featuredGames
      .map(
        (g, idx) => `
        <button
          type="button"
          class="carousel-dot ${idx === state.heroIndex ? 'active' : ''}"
          data-slide="${idx}"
          aria-label="Go to slide ${idx + 1}: ${g.title}"
          aria-selected="${idx === state.heroIndex}"
        ></button>
      `
      )
      .join('');

    heroDots.querySelectorAll('.carousel-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.heroIndex = Number(dot.dataset.slide);
        renderHeroCarousel();
        resetHeroTimer();
      });
    });
  }

  function nextHeroSlide() {
    state.heroIndex = (state.heroIndex + 1) % featuredGames.length;
    renderHeroCarousel();
  }

  function prevHeroSlide() {
    state.heroIndex = (state.heroIndex - 1 + featuredGames.length) % featuredGames.length;
    renderHeroCarousel();
  }

  function resetHeroTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => {
      if (!state.heroPaused) nextHeroSlide();
    }, 6000);
  }

  heroPrevBtn.addEventListener('click', () => {
    prevHeroSlide();
    resetHeroTimer();
  });

  heroNextBtn.addEventListener('click', () => {
    nextHeroSlide();
    resetHeroTimer();
  });

  heroCarousel.addEventListener('mouseenter', () => {
    state.heroPaused = true;
  });

  heroCarousel.addEventListener('mouseleave', () => {
    state.heroPaused = false;
  });

  // ========================================================================
  // 2. Special Offers Section
  // ========================================================================
  function renderSpecialOffers() {
    const specials = STEAM_GAMES.filter((g) => g.discount > 0).slice(0, 6);
    specialsGrid.innerHTML = specials
      .map(
        (game) => `
        <article class="deal-card" data-game-id="${game.id}" tabindex="0">
          <div class="deal-card-img-wrap">
            <img src="${game.coverImage}" alt="${game.title}" class="deal-card-img" loading="lazy" />
          </div>
          <div class="deal-card-body">
            <div class="deal-label">${game.dealLabel || 'SPECIAL OFFER'}</div>
            <div class="deal-ends">${game.dealEnds || 'Limited time offer'}</div>
            <h3 class="deal-title">${game.title}</h3>
            <div class="deal-footer">
              ${renderPlatformIcons(game.platforms)}
              ${renderPriceBlock(game)}
            </div>
          </div>
        </article>
      `
      )
      .join('');

    specialsGrid.querySelectorAll('.deal-card').forEach((card) => {
      card.addEventListener('click', () => openGameModal(card.dataset.gameId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGameModal(card.dataset.gameId);
        }
      });
    });
  }

  // ========================================================================
  // 3. Tabbed Game Catalog + Live Hover Preview Panel
  // ========================================================================
  function getFilteredCatalogGames() {
    let list = STEAM_GAMES.filter((g) => g.categories.includes(state.activeTab));
    if (state.activeGenre !== 'All') {
      list = STEAM_GAMES.filter((g) => g.genres.includes(state.activeGenre));
    }
    return list;
  }

  function renderPreviewPanel(game) {
    if (!game) {
      catalogPreviewPanel.innerHTML = `<p style="color:#101822;font-size:13px;">Hover over a game to preview details.</p>`;
      return;
    }

    catalogPreviewPanel.innerHTML = `
      <h3 class="preview-title">${game.title}</h3>
      <div class="preview-review-box">
        <div class="preview-review-label">Overall user reviews:</div>
        <div class="preview-review-score">${game.reviewSummary} <span style="color:#8f98a0;font-weight:400;">(${game.reviewCount})</span></div>
      </div>
      <div class="preview-tags">
        ${game.tags.map((tag) => `<span class="preview-tag">${tag}</span>`).join('')}
      </div>
      <div class="preview-screenshots">
        ${game.screenshots
          .slice(0, 3)
          .map((src, i) => `<img src="${src}" alt="${game.title} screenshot ${i + 1}" class="preview-shot" />`)
          .join('')}
      </div>
    `;
  }

  function renderCatalog() {
    const games = getFilteredCatalogGames();

    // Update active filter pill visibility
    if (state.activeGenre !== 'All') {
      activeFilterPill.hidden = false;
      activeFilterLabel.textContent = state.activeGenre;
    } else {
      activeFilterPill.hidden = true;
    }

    if (games.length === 0) {
      catalogList.innerHTML = `
        <div class="catalog-empty-state">
          No games matched this filter. Try clearing the genre filter to explore all titles.
        </div>
      `;
      renderPreviewPanel(null);
      return;
    }

    if (!games.some((g) => g.id === state.hoveredGameId)) {
      state.hoveredGameId = games[0].id;
    }

    catalogList.innerHTML = games
      .map(
        (game) => `
        <div class="catalog-row ${game.id === state.hoveredGameId ? 'active-preview' : ''}" data-game-id="${game.id}" tabindex="0">
          <img src="${game.coverImage}" alt="${game.title}" class="catalog-row-thumb" loading="lazy" />
          <div class="catalog-row-info">
            <div class="catalog-row-title">${game.title}</div>
            <div class="catalog-row-meta">
              ${renderPlatformIcons(game.platforms)}
              <span class="catalog-row-tags">${game.tags.join(', ')}</span>
            </div>
          </div>
          ${renderPriceBlock(game)}
        </div>
      `
      )
      .join('');

    const rows = catalogList.querySelectorAll('.catalog-row');
    rows.forEach((row) => {
      const id = row.dataset.gameId;
      row.addEventListener('mouseenter', () => {
        if (state.hoveredGameId === id) return;
        state.hoveredGameId = id;
        rows.forEach((r) => r.classList.toggle('active-preview', r.dataset.gameId === id));
        renderPreviewPanel(getGameById(id));
      });
      row.addEventListener('click', () => openGameModal(id));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGameModal(id);
        }
      });
    });

    renderPreviewPanel(getGameById(state.hoveredGameId));
  }

  function setCatalogTab(tabName, scrollToCatalog = false) {
    state.activeTab = tabName;
    state.activeGenre = 'All';
    syncFilterUI();
    renderCatalog();
    if (scrollToCatalog) {
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setGenreFilter(genre, scrollToCatalog = true) {
    state.activeGenre = genre;
    syncFilterUI();
    renderCatalog();
    if (scrollToCatalog) {
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function syncFilterUI() {
    document.querySelectorAll('.catalog-tab').forEach((tab) => {
      const isActive = state.activeGenre === 'All' && tab.dataset.tab === state.activeTab;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.sidebar-link[data-filter-genre]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filterGenre === state.activeGenre);
    });
  }

  // Bind tabs, sidebar, subnav, and category tiles
  document.querySelectorAll('.catalog-tab').forEach((tab) => {
    tab.addEventListener('click', () => setCatalogTab(tab.dataset.tab, false));
  });

  document.querySelectorAll('[data-filter-tab]').forEach((btn) => {
    btn.addEventListener('click', () => setCatalogTab(btn.dataset.filterTab, true));
  });

  document.querySelectorAll('[data-filter-genre]').forEach((btn) => {
    btn.addEventListener('click', () => setGenreFilter(btn.dataset.filterGenre, true));
  });

  document.querySelectorAll('.subnav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.subnav-link').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.quickFilter;
      if (target === 'all') {
        state.activeGenre = 'All';
        syncFilterUI();
        renderCatalog();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCatalogTab(target, true);
      }
    });
  });

  document.getElementById('browse-specials-btn').addEventListener('click', () => {
    setCatalogTab('special', true);
  });

  clearFilterBtn.addEventListener('click', () => {
    state.activeGenre = 'All';
    syncFilterUI();
    renderCatalog();
  });

  // ========================================================================
  // 4. Live Search Dropdown
  // ========================================================================
  function updateSearchDropdown() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      searchDropdown.classList.remove('open');
      searchDropdown.innerHTML = '';
      return;
    }

    const matches = STEAM_GAMES.filter(
      (g) =>
        g.title.toLowerCase().includes(query) ||
        g.tags.some((t) => t.toLowerCase().includes(query)) ||
        g.genres.some((gn) => gn.toLowerCase().includes(query))
    ).slice(0, 6);

    if (matches.length === 0) {
      searchDropdown.innerHTML = `<div class="search-empty">No results for "${searchInput.value.trim()}"</div>`;
    } else {
      searchDropdown.innerHTML = matches
        .map((game) => {
          const finalPrice = getDiscountedPrice(game);
          return `
            <button type="button" class="search-result-item" data-game-id="${game.id}">
              <img src="${game.coverImage}" alt="${game.title}" class="search-result-thumb" />
              <div class="search-result-info">
                <div class="search-result-title">${game.title}</div>
                <div class="search-result-price">${formatTHB(finalPrice)}${game.discount ? ` (-${game.discount}%)` : ''}</div>
              </div>
            </button>
          `;
        })
        .join('');

      searchDropdown.querySelectorAll('.search-result-item').forEach((item) => {
        item.addEventListener('click', () => {
          searchDropdown.classList.remove('open');
          searchInput.value = '';
          openGameModal(item.dataset.gameId);
        });
      });
    }

    searchDropdown.classList.add('open');
  }

  searchInput.addEventListener('input', updateSearchDropdown);
  searchInput.addEventListener('focus', updateSearchDropdown);
  searchBtn.addEventListener('click', updateSearchDropdown);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box-wrap')) {
      searchDropdown.classList.remove('open');
    }
  });

  // ========================================================================
  // 5. Game Detail Modal
  // ========================================================================
  function openGameModal(gameId) {
    const game = getGameById(gameId);
    if (!game) return;

    const inCart = state.cart.includes(game.id);
    const inWishlist = state.wishlist.includes(game.id);

    modalContent.innerHTML = `
      <h2 class="modal-header-title" id="modal-game-title">${game.title}</h2>
      <div class="modal-grid">
        <div class="modal-gallery">
          <img src="${game.coverImage}" alt="${game.title}" class="modal-gallery-main" id="modal-main-img" />
          <div class="modal-gallery-thumbs">
            ${game.screenshots
              .slice(0, 4)
              .map(
                (src, idx) => `
                <button type="button" class="modal-thumb ${idx === 0 ? 'active' : ''}" data-shot="${src}">
                  <img src="${src}" alt="${game.title} screenshot ${idx + 1}" />
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="modal-details-col">
          <p class="modal-description">${game.description}</p>
          <div class="modal-meta-table">
            <span class="modal-meta-key">ALL REVIEWS</span>
            <span class="modal-meta-val">${game.reviewSummary} (${game.reviewCount})</span>
            <span class="modal-meta-key">RELEASE DATE</span>
            <span class="modal-meta-val">${game.releaseDate}</span>
            <span class="modal-meta-key">DEVELOPER</span>
            <span class="modal-meta-val">${game.developer}</span>
            <span class="modal-meta-key">PLATFORMS</span>
            <span class="modal-meta-val">${renderPlatformIcons(game.platforms)}</span>
          </div>
          <div class="modal-tags">
            ${game.tags.map((t) => `<span class="modal-tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="modal-purchase-bar">
        <div class="modal-purchase-title">Buy ${game.title}</div>
        <div class="modal-purchase-actions">
          ${renderPriceBlock(game)}
          <button type="button" class="btn-steam-blue ${inWishlist ? 'wishlisted' : ''}" id="modal-wishlist-btn">
            ${inWishlist ? '✓ In Wishlist' : '+ Add to Wishlist'}
          </button>
          <button type="button" class="btn-steam-green" id="modal-cart-btn">
            ${inCart ? 'In Cart — View Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    `;

    // Gallery thumbnail clicks
    const mainImg = document.getElementById('modal-main-img');
    const thumbs = modalContent.querySelectorAll('.modal-thumb');
    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        mainImg.src = btn.dataset.shot;
        thumbs.forEach((t) => t.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Cart button
    document.getElementById('modal-cart-btn').addEventListener('click', () => {
      if (state.cart.includes(game.id)) {
        closeGameModal();
        openCartDrawer();
      } else {
        addToCart(game.id);
        openGameModal(game.id);
      }
    });

    // Wishlist button
    document.getElementById('modal-wishlist-btn').addEventListener('click', () => {
      toggleWishlist(game.id);
      openGameModal(game.id);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeGameModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', closeGameModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeGameModal();
  });

  // ========================================================================
  // 6. Cart & Wishlist State + Drawers
  // ========================================================================
  function syncBadges() {
    cartCountEl.textContent = String(state.cart.length);
    wishlistCountEl.textContent = String(state.wishlist.length);
    userWalletEl.textContent = '฿' + state.wallet.toLocaleString('en-US', { minimumFractionDigits: 2 });
  }

  function addToCart(gameId) {
    const game = getGameById(gameId);
    if (!game) return;
    if (state.cart.includes(gameId)) {
      showToast(`${game.title} is already in your cart.`);
      return;
    }
    state.cart.push(gameId);
    saveStorage(STORAGE_CART_KEY, state.cart);
    syncBadges();
    renderCartDrawer();
    showToast(`Added "${game.title}" to your cart.`, true);
  }

  function removeFromCart(gameId) {
    state.cart = state.cart.filter((id) => id !== gameId);
    saveStorage(STORAGE_CART_KEY, state.cart);
    syncBadges();
    renderCartDrawer();
  }

  function toggleWishlist(gameId) {
    const game = getGameById(gameId);
    if (!game) return;
    if (state.wishlist.includes(gameId)) {
      state.wishlist = state.wishlist.filter((id) => id !== gameId);
      showToast(`Removed "${game.title}" from your wishlist.`);
    } else {
      state.wishlist.push(gameId);
      showToast(`Added "${game.title}" to your wishlist.`, true);
    }
    saveStorage(STORAGE_WISHLIST_KEY, state.wishlist);
    syncBadges();
    renderWishlistDrawer();
  }

  function renderCartDrawer() {
    const items = state.cart.map(getGameById).filter(Boolean);
    if (items.length === 0) {
      cartItemsContainer.innerHTML = `<div class="drawer-empty">Your shopping cart is empty.<br/>Click any game to add it to your cart.</div>`;
      cartTotalEl.textContent = '฿0';
      cartSavingsRow.hidden = true;
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = '0.5';
      return;
    }

    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';

    let subtotal = 0;
    let totalSavings = 0;

    cartItemsContainer.innerHTML = items
      .map((game) => {
        const finalPrice = getDiscountedPrice(game);
        subtotal += finalPrice;
        totalSavings += game.price - finalPrice;
        return `
          <div class="drawer-item">
            <img src="${game.coverImage}" alt="${game.title}" class="drawer-item-thumb" />
            <div class="drawer-item-info">
              <div class="drawer-item-title">${game.title}</div>
              <div class="drawer-item-bottom">
                <span class="drawer-item-price">${formatTHB(finalPrice)}</span>
                <button type="button" class="drawer-text-btn" data-remove-cart="${game.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    cartItemsContainer.querySelectorAll('[data-remove-cart]').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(btn.dataset.removeCart));
    });

    cartTotalEl.textContent = '฿' + subtotal.toLocaleString('en-US');
    if (totalSavings > 0) {
      cartSavingsRow.hidden = false;
      cartSavingsEl.textContent = '-฿' + totalSavings.toLocaleString('en-US');
    } else {
      cartSavingsRow.hidden = true;
    }
  }

  function renderWishlistDrawer() {
    const items = state.wishlist.map(getGameById).filter(Boolean);
    if (items.length === 0) {
      wishlistItemsContainer.innerHTML = `<div class="drawer-empty">Your wishlist is empty.<br/>Save your favorite games for later!</div>`;
      return;
    }

    wishlistItemsContainer.innerHTML = items
      .map((game) => {
        const finalPrice = getDiscountedPrice(game);
        return `
          <div class="drawer-item">
            <img src="${game.coverImage}" alt="${game.title}" class="drawer-item-thumb" />
            <div class="drawer-item-info">
              <div class="drawer-item-title">${game.title}</div>
              <div class="drawer-item-bottom">
                <span class="drawer-item-price">${formatTHB(finalPrice)}</span>
                <div class="drawer-item-actions">
                  <button type="button" class="drawer-text-btn accent" data-move-cart="${game.id}">Add to Cart</button>
                  <button type="button" class="drawer-text-btn" data-remove-wish="${game.id}">Remove</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    wishlistItemsContainer.querySelectorAll('[data-move-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.moveCart);
      });
    });

    wishlistItemsContainer.querySelectorAll('[data-remove-wish]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(btn.dataset.removeWish));
    });
  }

  function openCartDrawer() {
    renderCartDrawer();
    cartBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    cartBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function openWishlistDrawer() {
    renderWishlistDrawer();
    wishlistBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeWishlistDrawer() {
    wishlistBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  openCartBtn.addEventListener('click', openCartDrawer);
  cartCloseBtn.addEventListener('click', closeCartDrawer);
  cartBackdrop.addEventListener('click', (e) => {
    if (e.target === cartBackdrop) closeCartDrawer();
  });

  openWishlistBtn.addEventListener('click', openWishlistDrawer);
  wishlistCloseBtn.addEventListener('click', closeWishlistDrawer);
  wishlistBackdrop.addEventListener('click', (e) => {
    if (e.target === wishlistBackdrop) closeWishlistDrawer();
  });

  clearCartBtn.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    state.cart = [];
    saveStorage(STORAGE_CART_KEY, state.cart);
    syncBadges();
    renderCartDrawer();
    showToast('Cleared all items from your cart.');
  });

  checkoutBtn.addEventListener('click', () => {
    const items = state.cart.map(getGameById).filter(Boolean);
    if (items.length === 0) return;
    const total = items.reduce((sum, g) => sum + getDiscountedPrice(g), 0);
    if (total <= state.wallet) {
      state.wallet -= total;
    }
    state.cart = [];
    saveStorage(STORAGE_CART_KEY, state.cart);
    syncBadges();
    renderCartDrawer();
    closeCartDrawer();
    showToast(`Purchase complete! ${items.length} game(s) added to your Comsue Gaming Library.`, true);
  });

  document.getElementById('install-steam-btn').addEventListener('click', () => {
    showToast('Comsue Gaming Client installer demo — ready to play!');
  });

  // Escape key closes modals & drawers
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeGameModal();
      closeCartDrawer();
      closeWishlistDrawer();
      searchDropdown.classList.remove('open');
    }
  });

  // ========================================================================
  // Initialize
  // ========================================================================
  syncBadges();
  renderHeroCarousel();
  resetHeroTimer();
  renderSpecialOffers();
  renderCatalog();
})();

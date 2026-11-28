/**
 * ============================================================================
 * ROYAL INVITE STUDIO — STOREFRONT APPLICATION LOGIC
 * ============================================================================
 * Compatible with both local file:// viewing and HTTP/HTTPS hosting.
 * Reads all products, packages, and business details from window.ROYAL_INVITE_CONFIG.
 * ============================================================================
 */

(function () {
  "use strict";

  const cfg = window.ROYAL_INVITE_CONFIG;
  if (!cfg) {
    console.error("ROYAL_INVITE_CONFIG is missing. Ensure shop/config.js is loaded first.");
    return;
  }

  const STORAGE_KEY = "royal_invite_studio_cart_v1";
  const THEME_STORAGE_KEY = "royal_invite_studio_theme_v1";

  const FAQ_ITEMS = [
    {
      q: "Can I preview the actual invitation before placing an order?",
      a: "Yes. Every wedding and birthday design includes a Live Preview button that opens the actual interactive HTML invitation inside a desktop or mobile frame so you can test animations, seals, music toggles, and RSVPs."
    },
    {
      q: "What is included in the starting package prices?",
      a: "Starting packages range from Basic (₹299) to Signature (₹1,999). Each tier defines the level of customization, animation, and personalization. Final pricing may vary if you request extra event pages, custom artwork, or additional languages."
    },
    {
      q: "How do I place an order on WhatsApp?",
      a: "Click 'Buy Now' on any card, submit the Custom Order Form, or add multiple designs to your Shopping Cart and click 'Place Order on WhatsApp'. Your pre-filled summary opens in WhatsApp — simply press Send to submit your request to our team."
    },
    {
      q: "Can I order multiple cards or compare different packages in my cart?",
      a: "Yes. You can add multiple wedding or birthday designs to your cart, or even add the same design under different packages (for example, Standard and Luxury) to compare totals before messaging us."
    },
    {
      q: "Do you support Hindi, Nikah (Arabic/Urdu), and Christian wedding formats?",
      a: "Yes. Our catalog includes dedicated Devanagari Hindi wedding cards, an Emerald Royal Nikah invitation with Bismillah calligraphy, and a Christian Holy Matrimony suite, alongside English and bilingual editions."
    },
    {
      q: "Will my cart stay saved if I refresh the page?",
      a: "Yes. Your shopping cart is automatically saved in your browser's localStorage and remains available when you refresh or revisit in the same browser."
    }
  ];

  // Application state
  const state = {
    cart: loadCart(),
    selectedPackages: {}, // productId -> packageId
    wedding: { category: "All", search: "", sort: "featured" },
    birthday: { category: "All", search: "", sort: "featured" },
    activePreviewId: null,
    activeDetailId: null,
    detailQty: 1,
    toastTimer: null
  };

  // Initialize default package per product
  cfg.products.forEach((p) => {
    state.selectedPackages[p.id] = p.defaultPackageId || cfg.packages[0].id;
  });

  // --------------------------------------------------------------------------
  // HELPERS
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function getProductById(id) {
    return cfg.products.find((p) => p.id === id) || null;
  }

  function getPackageById(id) {
    return cfg.packages.find((pkg) => pkg.id === id) || cfg.packages[0];
  }

  function getPackagePrice(product, packageId) {
    const pkg = getPackageById(packageId);
    if (product && product.packagePrices && typeof product.packagePrices[pkg.id] === "number") {
      return product.packagePrices[pkg.id];
    }
    return pkg.price;
  }

  function getProductStartingPrice(product) {
    if (typeof product.startingPrice === "number") {
      return product.startingPrice;
    }
    return Math.min(...cfg.packages.map((pk) => getPackagePrice(product, pk.id)));
  }

  function buildWhatsAppUrl(message) {
    const cleanIntl = String(cfg.business.whatsappIntl || "919027523282").replace(/\D/g, "");
    return `https://wa.me/${cleanIntl}?text=${encodeURIComponent(message)}`;
  }

  function openWhatsAppWithMessage(message) {
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    return url;
  }

  function showToast(text) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  function generateOrderId() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `RIS-${y}${m}${d}-${rand}`;
  }

  function validatePhone(val) {
    const digits = String(val || "").replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }

  // --------------------------------------------------------------------------
  // CART STORAGE & OPERATIONS
  // --------------------------------------------------------------------------
  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) =>
          item &&
          getProductById(item.productId) &&
          getPackageById(item.packageId) &&
          Number(item.quantity) >= 1
      );
    } catch (err) {
      console.warn("Unable to read cart from localStorage:", err);
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (err) {
      console.warn("Unable to persist cart to localStorage:", err);
    }
  }

  function getCartItemCount() {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      if (!product) return sum;
      return sum + getPackagePrice(product, item.packageId) * item.quantity;
    }, 0);
  }

  function addToCart(productId, packageId, quantity = 1, customNote = "") {
    const product = getProductById(productId);
    const pkg = getPackageById(packageId);
    if (!product || !pkg) return;

    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const existing = state.cart.find(
      (item) => item.productId === product.id && item.packageId === pkg.id
    );

    if (existing) {
      existing.quantity += qty;
      if (customNote && !existing.note) {
        existing.note = customNote;
      }
    } else {
      state.cart.push({
        productId: product.id,
        packageId: pkg.id,
        quantity: qty,
        note: customNote || ""
      });
    }

    saveCart();
    updateCartBadge(true);
    renderCartDrawer();
    showToast(`Added "${product.name}" (${pkg.name}) to cart`);
  }

  function updateCartQuantity(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    const next = item.quantity + delta;
    if (next < 1) return;
    item.quantity = next;
    saveCart();
    updateCartBadge(false);
    renderCartDrawer();
  }

  function updateCartPackage(index, newPackageId) {
    const item = state.cart[index];
    if (!item) return;
    if (item.packageId === newPackageId) return;

    const duplicateIndex = state.cart.findIndex(
      (other, i) => i !== index && other.productId === item.productId && other.packageId === newPackageId
    );

    if (duplicateIndex !== -1) {
      state.cart[duplicateIndex].quantity += item.quantity;
      if (item.note && !state.cart[duplicateIndex].note) {
        state.cart[duplicateIndex].note = item.note;
      }
      state.cart.splice(index, 1);
    } else {
      item.packageId = newPackageId;
    }

    saveCart();
    updateCartBadge(false);
    renderCartDrawer();
  }

  function updateCartNote(index, note) {
    if (!state.cart[index]) return;
    state.cart[index].note = note;
    saveCart();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveCart();
    updateCartBadge(false);
    renderCartDrawer();
  }

  function updateCartBadge(animate) {
    const badge = document.getElementById("headerCartCount");
    const mobileBadge = document.getElementById("mobileDrawerCartCount");
    const btn = document.getElementById("openCartBtn");
    const count = getCartItemCount();
    if (badge) badge.textContent = String(count);
    if (mobileBadge) mobileBadge.textContent = String(count);
    if (animate && btn) {
      btn.classList.remove("is-bouncing");
      void btn.offsetWidth;
      btn.classList.add("is-bouncing");
    }
  }

  // --------------------------------------------------------------------------
  // RENDERING: PRODUCT CARDS & CATALOGS
  // --------------------------------------------------------------------------
  function buildPackageOptionsHtml(product, selectedPkgId) {
    return cfg.packages
      .map((pkg) => {
        const price = getPackagePrice(product, pkg.id);
        const selected = pkg.id === selectedPkgId ? "selected" : "";
        return `<option value="${escapeHtml(pkg.id)}" ${selected}>${escapeHtml(pkg.name)} – ${formatINR(price)}</option>`;
      })
      .join("");
  }

  function createProductCardHtml(product) {
    const selectedPkgId = state.selectedPackages[product.id] || product.defaultPackageId || cfg.packages[0].id;
    const selectedPrice = getPackagePrice(product, selectedPkgId);
    const startingPrice = getProductStartingPrice(product);
    const typeLabel = product.type === "wedding" ? "Wedding" : "Birthday";

    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-card__media">
          <a href="#product-${escapeHtml(product.id)}" data-action="detail" data-id="${escapeHtml(product.id)}" aria-label="View details for ${escapeHtml(product.name)}">
            <img src="${escapeHtml(product.thumbnail)}" alt="${escapeHtml(product.name)} invitation preview" loading="lazy" width="800" height="560">
          </a>
          <div class="product-card__badges">
            <span class="badge badge--type">${typeLabel}</span>
            ${product.featured ? '<span class="badge badge--featured">★ Featured</span>' : ""}
          </div>
          <div class="product-card__quick">
            <button type="button" class="quick-pill" data-action="preview" data-id="${escapeHtml(product.id)}">
              ▶ Live Preview
            </button>
          </div>
        </div>

        <div class="product-card__body">
          <div class="product-card__cats">
            ${product.categories.map((cat) => `<span class="cat-chip">${escapeHtml(cat)}</span>`).join("")}
          </div>

          <h3 class="product-card__title">
            <a href="#product-${escapeHtml(product.id)}" data-action="detail" data-id="${escapeHtml(product.id)}">
              ${escapeHtml(product.name)}
            </a>
          </h3>

          <p class="product-card__desc">${escapeHtml(product.shortDescription)}</p>

          <div class="product-card__pricing">
            <div class="price-block">
              <span class="price-block__label">Starting ${formatINR(startingPrice)} · Selected</span>
              <span class="price-block__amount" data-price-display="${escapeHtml(product.id)}">${formatINR(selectedPrice)}</span>
            </div>
            <label class="sr-only" for="pkg-${escapeHtml(product.id)}">Select package for ${escapeHtml(product.name)}</label>
            <select id="pkg-${escapeHtml(product.id)}" class="pkg-select" data-action="card-pkg" data-id="${escapeHtml(product.id)}">
              ${buildPackageOptionsHtml(product, selectedPkgId)}
            </select>
          </div>

          <div class="product-card__actions">
            <button type="button" class="btn btn--outline btn--sm" data-action="preview" data-id="${escapeHtml(product.id)}">
              Live Preview
            </button>
            <button type="button" class="btn btn--outline btn--sm" data-action="detail" data-id="${escapeHtml(product.id)}">
              Details
            </button>
            <button type="button" class="btn btn--primary btn--sm" data-action="add-cart" data-id="${escapeHtml(product.id)}">
              Add to Cart
            </button>
            <button type="button" class="btn btn--whatsapp btn--sm" data-action="buy-now" data-id="${escapeHtml(product.id)}">
              Order Now
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeatured() {
    const grid = document.getElementById("featuredGrid");
    if (!grid) return;
    const featured = cfg.products.filter((p) => p.featured);
    grid.innerHTML = featured.map(createProductCardHtml).join("");
  }

  function filterAndSortProducts(type) {
    const filterState = state[type];
    const q = filterState.search.trim().toLowerCase();

    let list = cfg.products.filter((p) => p.type === type);

    if (filterState.category !== "All") {
      list = list.filter((p) => p.categories.includes(filterState.category));
    }

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      );
    }

    if (filterState.sort === "price-asc") {
      list.sort((a, b) => getProductStartingPrice(a) - getProductStartingPrice(b));
    } else if (filterState.sort === "price-desc") {
      list.sort((a, b) => getProductStartingPrice(b) - getProductStartingPrice(a));
    } else if (filterState.sort === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }

  function renderCatalog(type) {
    const grid = document.getElementById(type === "wedding" ? "weddingGrid" : "birthdayGrid");
    const meta = document.getElementById(type === "wedding" ? "weddingResultsMeta" : "birthdayResultsMeta");
    if (!grid) return;

    const total = cfg.products.filter((p) => p.type === type).length;
    const filtered = filterAndSortProducts(type);

    if (meta) {
      meta.textContent = `Showing ${filtered.length} of ${total} ${type} designs`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 0.75rem; font-weight:600;">No ${type} designs matched your current filter or search.</p>
          <button type="button" class="btn btn--outline btn--sm" data-action="reset-filter" data-type="${type}">
            Reset Filters
          </button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(createProductCardHtml).join("");
  }

  function renderFilterPills(type) {
    const container = document.getElementById(type === "wedding" ? "weddingFilterPills" : "birthdayFilterPills");
    if (!container) return;
    const categories = cfg.filters[type] || ["All"];
    const active = state[type].category;

    container.innerHTML = categories
      .map(
        (cat) => `
        <button type="button"
          class="filter-pill ${cat === active ? "is-active" : ""}"
          data-filter-type="${type}"
          data-filter-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // RENDERING: PACKAGES & FAQ
  // --------------------------------------------------------------------------
  function renderPackages() {
    const grid = document.getElementById("packagesGrid");
    const disclaimer = document.getElementById("pricingDisclaimer");
    if (disclaimer) disclaimer.textContent = cfg.business.disclaimer;
    if (!grid) return;

    grid.innerHTML = cfg.packages
      .map(
        (pkg) => `
        <article class="package-card ${pkg.popular ? "package-card--popular" : ""}">
          <span class="package-card__badge">${escapeHtml(pkg.badge)}</span>
          <h3 class="package-card__name">${escapeHtml(pkg.name)}</h3>
          <div class="package-card__price">
            ${formatINR(pkg.price)}
            <small>Starting price · Customization may vary</small>
          </div>
          <p style="margin:0; font-size:0.84rem; color:var(--charcoal-soft);">${escapeHtml(pkg.summary)}</p>
          <ul class="package-card__features">
            ${pkg.features.map((feat) => `<li>${escapeHtml(feat)}</li>`).join("")}
          </ul>
          <a href="#custom-order" class="btn ${pkg.popular ? "btn--gold" : "btn--primary"} btn--sm btn--block" data-action="pick-package" data-pkg="${escapeHtml(pkg.id)}">
            Select ${escapeHtml(pkg.name)}
          </a>
        </article>
      `
      )
      .join("");
  }

  function renderFaq() {
    const list = document.getElementById("faqList");
    if (!list) return;
    list.innerHTML = FAQ_ITEMS.map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer">${escapeHtml(item.a)}</div>
      </div>
    `
    ).join("");
  }

  // --------------------------------------------------------------------------
  // WHATSAPP ORDER MESSAGE (SINGLE DESIGN)
  // --------------------------------------------------------------------------
  function orderSingleProductOnWhatsApp(productId, packageId) {
    const product = getProductById(productId);
    const pkg = getPackageById(packageId);
    if (!product || !pkg) return;

    const price = getPackagePrice(product, pkg.id);
    const categoryLabel = product.type === "wedding" ? "Wedding" : "Birthday";
    const message = [
      `Hello ${cfg.business.name}!`,
      "",
      "I want to order an invitation card.",
      "",
      `Card Name: ${product.name}`,
      `Category: ${categoryLabel}`,
      `Package: ${pkg.name}`,
      `Price: ${formatINR(price)} (Starting Price)`,
      "",
      "Please share the customization process and next steps."
    ].join("\n");

    openWhatsAppWithMessage(message);
    showToast("Opening WhatsApp with your selected design — press Send to inquire.");
  }

  // --------------------------------------------------------------------------
  // LIVE PREVIEW MODAL
  // --------------------------------------------------------------------------
  function openPreviewModal(productId) {
    const product = getProductById(productId);
    if (!product) return;
    state.activePreviewId = product.id;

    const modal = document.getElementById("previewModal");
    const title = document.getElementById("previewModalTitle");
    const sub = document.getElementById("previewModalSub");
    const iframe = document.getElementById("previewIframe");
    const newTab = document.getElementById("previewOpenNewTabBtn");
    const pkgSelect = document.getElementById("previewPackageSelect");

    const selectedPkg = state.selectedPackages[product.id] || product.defaultPackageId;

    if (title) title.textContent = product.name;
    if (sub) sub.textContent = `${product.type === "wedding" ? "Wedding" : "Birthday"} · ${product.categories.join(" · ")}`;
    if (newTab) newTab.href = product.previewPath;
    if (pkgSelect) pkgSelect.innerHTML = buildPackageOptionsHtml(product, selectedPkg);
    if (iframe) iframe.src = product.previewPath;

    if (modal) modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closePreviewModal() {
    const modal = document.getElementById("previewModal");
    const iframe = document.getElementById("previewIframe");
    if (iframe) iframe.src = "about:blank";
    if (modal) modal.classList.remove("is-open");
    state.activePreviewId = null;
    if (!hasAnyOpenModal()) {
      document.body.style.overflow = "";
    }
  }

  // --------------------------------------------------------------------------
  // PRODUCT DETAIL MODAL
  // --------------------------------------------------------------------------
  function openDetailModal(productId) {
    const product = getProductById(productId);
    if (!product) return;
    state.activeDetailId = product.id;
    state.detailQty = 1;

    const modal = document.getElementById("detailModal");
    const title = document.getElementById("detailModalTitle");
    const sub = document.getElementById("detailModalSub");
    const body = document.getElementById("detailModalBody");

    const selectedPkgId = state.selectedPackages[product.id] || product.defaultPackageId;
    const price = getPackagePrice(product, selectedPkgId);
    const images = product.galleryImages && product.galleryImages.length ? product.galleryImages : [product.thumbnail];

    const similar = cfg.products
      .filter((other) => other.type === product.type && other.id !== product.id)
      .sort((a, b) => {
        const overlapA = a.categories.filter((c) => product.categories.includes(c)).length;
        const overlapB = b.categories.filter((c) => product.categories.includes(c)).length;
        return overlapB - overlapA;
      })
      .slice(0, 3);

    if (title) title.textContent = product.name;
    if (sub) sub.textContent = `${product.type === "wedding" ? "Wedding Invitation" : "Birthday Invitation"} · ${product.categories.join(" · ")}`;

    if (body) {
      body.innerHTML = `
        <div class="detail-grid">
          <div>
            <div class="detail-gallery__main">
              <img id="detailMainImg" src="${escapeHtml(images[0])}" alt="${escapeHtml(product.name)} preview">
            </div>
            ${
              images.length > 1
                ? `<div class="detail-thumbs">
                    ${images
                      .map(
                        (img, idx) => `
                        <button type="button" class="detail-thumb ${idx === 0 ? "is-active" : ""}" data-action="detail-thumb" data-src="${escapeHtml(img)}">
                          <img src="${escapeHtml(img)}" alt="Thumbnail ${idx + 1}">
                        </button>
                      `
                      )
                      .join("")}
                  </div>`
                : ""
            }
            <div style="margin-top:1rem; display:flex; gap:0.65rem; flex-wrap:wrap;">
              <button type="button" class="btn btn--primary" data-action="preview" data-id="${escapeHtml(product.id)}">
                ▶ Launch Live Interactive Preview
              </button>
              <a href="${escapeHtml(product.previewPath)}" target="_blank" rel="noopener" class="btn btn--outline">
                Open Original HTML ↗
              </a>
            </div>
          </div>

          <div>
            <div class="product-card__cats" style="margin-bottom:0.75rem;">
              ${product.categories.map((cat) => `<span class="cat-chip">${escapeHtml(cat)}</span>`).join("")}
            </div>
            <p style="margin:0 0 1rem; color:var(--text-soft);">${escapeHtml(product.description)}</p>

            <h3 style="margin:0 0 0.4rem; font-family:var(--font-serif); font-size:1.35rem; color:var(--heading);">
              Included Design Features
            </h3>
            <ul class="detail-features">
              ${product.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>

            <div style="padding:0.9rem; border-radius:var(--radius-sm); background:var(--bg-chip); border:1px solid var(--border); margin-bottom:1.1rem; font-size:0.86rem;">
              <strong>Customization Options:</strong> ${escapeHtml(product.customizationInfo)}
            </div>

            <div class="product-card__pricing" style="margin-bottom:1rem;">
              <div class="price-block">
                <span class="price-block__label">Selected Package Price</span>
                <span class="price-block__amount" id="detailPriceDisplay">${formatINR(price)}</span>
              </div>
              <select id="detailPackageSelect" class="pkg-select" data-action="detail-pkg" data-id="${escapeHtml(product.id)}">
                ${buildPackageOptionsHtml(product, selectedPkgId)}
              </select>
            </div>

            <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.85rem;">
              <span style="font-size:0.84rem; font-weight:700;">Quantity:</span>
              <div class="qty-control">
                <button type="button" data-action="detail-qty" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span id="detailQtyValue">1</span>
                <button type="button" data-action="detail-qty" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <span style="font-size:0.78rem; color:var(--muted);">Starting price · Final price may vary with customization</span>
            </div>

            <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
              <button type="button" class="btn btn--primary" data-action="detail-add-cart" data-id="${escapeHtml(product.id)}">
                Add to Cart
              </button>
              <button type="button" class="btn btn--whatsapp" data-action="detail-buy-now" data-id="${escapeHtml(product.id)}">
                Order Now on WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div class="similar-section">
          <h3 style="margin:0; font-family:var(--font-serif); font-size:1.45rem; color:var(--heading);">
            Similar Designs You May Like
          </h3>
          <div class="similar-grid">
            ${similar
              .map(
                (sim) => `
                <button type="button" class="similar-card" data-action="detail" data-id="${escapeHtml(sim.id)}">
                  <img src="${escapeHtml(sim.thumbnail)}" alt="${escapeHtml(sim.name)}" loading="lazy">
                  <div class="similar-card__info">
                    <strong>${escapeHtml(sim.name)}</strong>
                    <span>Starting ${formatINR(getProductStartingPrice(sim))}</span>
                  </div>
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (modal) modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeDetailModal() {
    const modal = document.getElementById("detailModal");
    if (modal) modal.classList.remove("is-open");
    state.activeDetailId = null;
    if (!hasAnyOpenModal()) {
      document.body.style.overflow = "";
    }
  }

  // --------------------------------------------------------------------------
  // SHOPPING CART DRAWER & CHECKOUT MODAL
  // --------------------------------------------------------------------------
  function openCartDrawer() {
    renderCartDrawer();
    const drawer = document.getElementById("cartBackdrop");
    if (drawer) drawer.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("cartBackdrop");
    if (drawer) drawer.classList.remove("is-open");
    if (!hasAnyOpenModal()) {
      document.body.style.overflow = "";
    }
  }

  function renderCartDrawer() {
    const itemsEl = document.getElementById("cartItemsContainer");
    const footerEl = document.getElementById("cartDrawerFooter");
    const subtitleEl = document.getElementById("cartDrawerSubtitle");
    if (!itemsEl || !footerEl) return;

    const count = getCartItemCount();
    if (subtitleEl) {
      subtitleEl.textContent = `${count} ${count === 1 ? "item" : "items"} selected`;
    }

    if (state.cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="empty-state" style="margin-top:1rem;">
          <p style="margin:0 0 0.5rem; font-family:var(--font-serif); font-size:1.45rem; color:var(--heading);">
            Your cart is currently empty
          </p>
          <p style="margin:0 0 1.2rem; font-size:0.86rem;">
            Explore our wedding and birthday suites, preview them live, and add your favorites here.
          </p>
          <div style="display:flex; gap:0.5rem; justify-content:center; flex-wrap:wrap;">
            <a href="#wedding-catalog" class="btn btn--primary btn--sm" data-action="close-cart-jump">Browse Weddings</a>
            <a href="#birthday-catalog" class="btn btn--gold btn--sm" data-action="close-cart-jump">Browse Birthdays</a>
          </div>
        </div>
      `;
      footerEl.innerHTML = `
        <button type="button" class="btn btn--outline btn--block" data-action="close-cart">
          Continue Shopping
        </button>
      `;
      return;
    }

    itemsEl.innerHTML = state.cart
      .map((item, index) => {
        const product = getProductById(item.productId);
        if (!product) return "";
        const unitPrice = getPackagePrice(product, item.packageId);
        const lineTotal = unitPrice * item.quantity;
        const catLabel = product.type === "wedding" ? "Wedding" : "Birthday";

        return `
          <div class="cart-item" data-cart-index="${index}">
            <img class="cart-item__img" src="${escapeHtml(product.thumbnail)}" alt="${escapeHtml(product.name)}">
            <div>
              <h4 class="cart-item__title">${escapeHtml(product.name)}</h4>
              <div class="cart-item__meta">${catLabel} · Unit: ${formatINR(unitPrice)} · Line: <strong>${formatINR(lineTotal)}</strong></div>

              <label class="sr-only" for="cart-pkg-${index}">Package</label>
              <select id="cart-pkg-${index}" class="pkg-select" style="width:100%; max-width:none;" data-action="cart-pkg" data-index="${index}">
                ${buildPackageOptionsHtml(product, item.packageId)}
              </select>

              <input type="text"
                class="cart-item__note"
                placeholder="Optional note (e.g. names, date, language)"
                value="${escapeHtml(item.note || "")}"
                data-action="cart-note"
                data-index="${index}">

              <div class="cart-item__controls">
                <div class="qty-control">
                  <button type="button" data-action="cart-qty" data-index="${index}" data-delta="-1" aria-label="Decrease quantity">−</button>
                  <span>${item.quantity}</span>
                  <button type="button" data-action="cart-qty" data-index="${index}" data-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-action="cart-remove" data-index="${index}">
                  Remove
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const subtotal = getCartSubtotal();
    footerEl.innerHTML = `
      <div class="cart-total-row">
        <span>Subtotal (${count} ${count === 1 ? "item" : "items"})</span>
        <strong>${formatINR(subtotal)}</strong>
      </div>
      <div class="cart-total-row cart-total-row--grand">
        <span>Estimated Total</span>
        <span>${formatINR(subtotal)}</span>
      </div>
      <p style="margin:0; font-size:0.75rem; color:var(--muted);">
        Starting prices shown. Final quote confirmed on WhatsApp after reviewing customization.
      </p>
      <button type="button" class="btn btn--whatsapp btn--block" id="proceedToCheckoutBtn">
        Proceed to Checkout
      </button>
      <button type="button" class="btn btn--outline btn--block" data-action="close-cart">
        Continue Shopping
      </button>
    `;
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast("Your cart is empty. Add an invitation first.");
      return;
    }
    closeCartDrawer();
    renderCheckoutSummary();

    const err = document.getElementById("checkoutError");
    const notice = document.getElementById("checkoutNotice");
    if (err) err.classList.remove("is-visible");
    if (notice) notice.classList.remove("is-visible");

    const modal = document.getElementById("checkoutModal");
    if (modal) modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeCheckoutModal() {
    const modal = document.getElementById("checkoutModal");
    if (modal) modal.classList.remove("is-open");
    if (!hasAnyOpenModal()) {
      document.body.style.overflow = "";
    }
  }

  function renderCheckoutSummary() {
    const container = document.getElementById("checkoutOrderSummary");
    if (!container) return;

    const total = getCartSubtotal();
    const itemsHtml = state.cart
      .map((item, idx) => {
        const product = getProductById(item.productId);
        const pkg = getPackageById(item.packageId);
        if (!product || !pkg) return "";
        const unit = getPackagePrice(product, pkg.id);
        const lineTotal = unit * item.quantity;
        return `
          <div style="padding:0.65rem 0; border-bottom:1px solid rgba(214,178,110,0.2);">
            <div style="display:flex; justify-content:space-between; gap:0.75rem;">
              <strong>${idx + 1}. ${escapeHtml(product.name)}</strong>
              <strong>${formatINR(lineTotal)}</strong>
            </div>
            <div style="font-size:0.8rem; color:rgba(253,251,247,0.78);">
              ${product.type === "wedding" ? "Wedding" : "Birthday"} · ${escapeHtml(pkg.name)} (${formatINR(unit)}) × ${item.quantity}
              ${item.note ? `<br>Note: ${escapeHtml(item.note)}` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      ${itemsHtml}
      <div class="summary-row" style="margin-top:1rem; font-size:1.15rem;">
        <span>Total Amount</span>
        <strong style="color:var(--gold-light);">${formatINR(total)}</strong>
      </div>
      <p style="margin:0.8rem 0 0; font-size:0.78rem; color:rgba(253,251,247,0.74);">
        Your order is only submitted after you press <strong>Send</strong> inside WhatsApp. Your cart remains saved until you clear it.
      </p>
    `;
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById("checkoutError");
    const noticeEl = document.getElementById("checkoutNotice");

    const name = document.getElementById("chkName").value.trim();
    const phone = document.getElementById("chkWhatsapp").value.trim();
    const email = document.getElementById("chkEmail").value.trim();
    const city = document.getElementById("chkCity").value.trim();
    const eventDate = document.getElementById("chkEventDate").value.trim();
    const notes = document.getElementById("chkNotes").value.trim();

    if (!name || !validatePhone(phone) || !city || !eventDate || !notes) {
      if (errEl) {
        errEl.textContent = "Please fill in Full Name, a valid 10-digit WhatsApp Number, City, Event Date, and Customization Requirements.";
        errEl.classList.add("is-visible");
      }
      return;
    }

    if (errEl) errEl.classList.remove("is-visible");

    const orderId = generateOrderId();
    const total = getCartSubtotal();

    const orderLines = state.cart.map((item, idx) => {
      const product = getProductById(item.productId);
      const pkg = getPackageById(item.packageId);
      const unit = getPackagePrice(product, pkg.id);
      const lineTotal = unit * item.quantity;
      const cat = product.type === "wedding" ? "Wedding" : "Birthday";
      return [
        `${idx + 1}. Card Name: ${product.name}`,
        `   Category: ${cat}`,
        `   Package: ${pkg.name}`,
        `   Quantity: ${item.quantity}`,
        `   Price: ${formatINR(lineTotal)}${item.note ? `\n   Item Note: ${item.note}` : ""}`
      ].join("\n");
    });

    const msg = [
      `Hello ${cfg.business.name}!`,
      "",
      "I want to place an order.",
      "",
      `Order ID: ${orderId}`,
      "",
      `Customer Name: ${name}`,
      `WhatsApp Number: ${phone}`,
      email ? `Email: ${email}` : null,
      `City: ${city}`,
      `Event Date: ${eventDate}`,
      "",
      "ORDER DETAILS:",
      "",
      orderLines.join("\n\n"),
      "",
      `Total Amount: ${formatINR(total)} (Starting Price)`,
      "",
      "Customization Requirements:",
      notes,
      "",
      "Please confirm my order and share the next steps."
    ]
      .filter((line) => line !== null)
      .join("\n");

    const waUrl = openWhatsAppWithMessage(msg);

    if (noticeEl) {
      noticeEl.innerHTML = `
        <strong>WhatsApp Ready — Order ID: ${escapeHtml(orderId)}</strong><br>
        WhatsApp has been opened with your complete order details. <strong>Please press "Send" in WhatsApp</strong> to submit your order to Royal Invite Studio (your order is not confirmed until the WhatsApp message is sent).
        <div style="margin-top:0.65rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
          <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="btn btn--whatsapp btn--sm">Re-open WhatsApp Message</a>
          <button type="button" class="btn btn--outline btn--sm" id="clearCartAfterOrderBtn">Clear Cart</button>
        </div>
      `;
      noticeEl.classList.add("is-visible");
    }
  }

  // --------------------------------------------------------------------------
  // CUSTOM ORDER FORM
  // --------------------------------------------------------------------------
  function populateCustomOrderCards() {
    const catSelect = document.getElementById("orderCategory");
    const cardSelect = document.getElementById("orderCard");
    if (!catSelect || !cardSelect) return;

    const type = catSelect.value;
    const filtered = cfg.products.filter((p) => p.type === type);
    cardSelect.innerHTML = filtered
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`)
      .join("");
  }

  function populateCustomOrderPackages() {
    const cardSelect = document.getElementById("orderCard");
    const pkgSelect = document.getElementById("orderPackage");
    if (!pkgSelect) return;

    const product = getProductById(cardSelect ? cardSelect.value : null);
    const current = pkgSelect.value || (product ? product.defaultPackageId : cfg.packages[0].id);

    pkgSelect.innerHTML = cfg.packages
      .map((pkg) => {
        const price = product ? getPackagePrice(product, pkg.id) : pkg.price;
        return `<option value="${escapeHtml(pkg.id)}" ${pkg.id === current ? "selected" : ""}>${escapeHtml(pkg.name)} – ${formatINR(price)}</option>`;
      })
      .join("");
  }

  function updateCustomSummary() {
    const rowsEl = document.getElementById("customSummaryRows");
    if (!rowsEl) return;

    const cat = document.getElementById("orderCategory").value === "wedding" ? "Wedding" : "Birthday";
    const product = getProductById(document.getElementById("orderCard").value);
    const pkg = getPackageById(document.getElementById("orderPackage").value);
    const price = product ? getPackagePrice(product, pkg.id) : pkg.price;
    const honoree = document.getElementById("orderHonoree").value.trim() || "—";
    const dateVal = document.getElementById("orderDate").value || "—";
    const venue = document.getElementById("orderVenue").value.trim() || "—";
    const lang = document.getElementById("orderLanguage").value || "English";

    rowsEl.innerHTML = `
      <div class="summary-row"><span>Category</span><strong>${escapeHtml(cat)}</strong></div>
      <div class="summary-row"><span>Design</span><strong>${escapeHtml(product ? product.name : "—")}</strong></div>
      <div class="summary-row"><span>Package</span><strong>${escapeHtml(pkg.name)}</strong></div>
      <div class="summary-row"><span>Honoree(s)</span><strong>${escapeHtml(honoree)}</strong></div>
      <div class="summary-row"><span>Event Date</span><strong>${escapeHtml(dateVal)}</strong></div>
      <div class="summary-row"><span>Venue</span><strong>${escapeHtml(venue)}</strong></div>
      <div class="summary-row"><span>Language</span><strong>${escapeHtml(lang)}</strong></div>
      <div class="summary-row" style="font-size:1.1rem; color:var(--gold-light);">
        <span>Starting Price</span>
        <strong>${formatINR(price)}</strong>
      </div>
    `;
  }

  function handleCustomOrderSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById("customOrderError");
    const noticeEl = document.getElementById("customOrderNotice");

    const custName = document.getElementById("custName").value.trim();
    const custWhatsapp = document.getElementById("custWhatsapp").value.trim();
    const category = document.getElementById("orderCategory").value === "wedding" ? "Wedding" : "Birthday";
    const product = getProductById(document.getElementById("orderCard").value);
    const pkg = getPackageById(document.getElementById("orderPackage").value);
    const honoree = document.getElementById("orderHonoree").value.trim();
    const eventDate = document.getElementById("orderDate").value.trim();
    const venue = document.getElementById("orderVenue").value.trim();
    const language = document.getElementById("orderLanguage").value;
    const notes = document.getElementById("orderNotes").value.trim();

    if (!custName || !validatePhone(custWhatsapp) || !product || !pkg || !honoree || !eventDate || !venue) {
      if (errEl) {
        errEl.textContent = "Please complete all required fields including a valid 10-digit WhatsApp number, honoree name, event date, and venue.";
        errEl.classList.add("is-visible");
      }
      return;
    }

    if (errEl) errEl.classList.remove("is-visible");

    const price = getPackagePrice(product, pkg.id);
    const msg = [
      `Hello ${cfg.business.name}!`,
      "",
      "I want to place a custom invitation card order.",
      "",
      `Customer Name: ${custName}`,
      `Customer WhatsApp: ${custWhatsapp}`,
      `Category: ${category}`,
      `Card Name: ${product.name}`,
      `Package: ${pkg.name}`,
      `Starting Price: ${formatINR(price)}`,
      "",
      `Bride/Groom or Birthday Person: ${honoree}`,
      `Event Date: ${eventDate}`,
      `Venue: ${venue}`,
      `Preferred Language: ${language}`,
      notes ? `Customization Requirements: ${notes}` : "Customization Requirements: Standard personalization",
      "",
      "Please review my details and share the next steps."
    ].join("\n");

    const waUrl = openWhatsAppWithMessage(msg);

    if (noticeEl) {
      noticeEl.innerHTML = `
        <strong>Order Summary Ready for WhatsApp!</strong><br>
        WhatsApp has opened with your customization details for <em>${escapeHtml(product.name)}</em> (${escapeHtml(pkg.name)} – ${formatINR(price)}).
        <strong>Please press "Send" inside WhatsApp</strong> to submit your order — it is not received until sent.
        <div style="margin-top:0.55rem;">
          <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="btn btn--whatsapp btn--sm">Open WhatsApp Again</a>
        </div>
      `;
      noticeEl.classList.add("is-visible");
    }
  }

  function hasAnyOpenModal() {
    return ["previewModal", "detailModal", "checkoutModal", "cartBackdrop", "mobileNavBackdrop"].some((id) => {
      const el = document.getElementById(id);
      return el && el.classList.contains("is-open");
    });
  }

  function syncBodyScroll() {
    const locked = hasAnyOpenModal();
    document.body.classList.toggle("no-scroll", locked);
    document.body.style.overflow = locked ? "hidden" : "";
  }

  // --------------------------------------------------------------------------
  // THEME SWITCHER (LIGHT / DARK + SYSTEM PREFERENCE + LOCALSTORAGE)
  // --------------------------------------------------------------------------
  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (err) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme, persist = false) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "dark" ? "#07130F" : "#113B2F");
    }

    const isDark = resolved === "dark";
    const headerBtn = document.getElementById("headerThemeToggle");
    const mobileBtn = document.getElementById("mobileThemeToggle");
    const headerLabel = document.getElementById("headerThemeLabel");
    const mobileLabel = document.getElementById("mobileThemeLabel");
    const mobileSub = document.getElementById("mobileThemeSub");

    if (headerBtn) {
      headerBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      headerBtn.setAttribute("aria-label", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
    }
    if (mobileBtn) {
      mobileBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      mobileBtn.setAttribute("aria-label", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
    }
    if (headerLabel) headerLabel.textContent = isDark ? "Dark" : "Light";
    if (mobileLabel) mobileLabel.textContent = isDark ? "Dark Mode" : "Light Mode";
    if (mobileSub) mobileSub.textContent = isDark ? "Dark Mode active" : "Light Mode active";

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, resolved);
      } catch (err) {}
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next, true);
    showToast(next === "dark" ? "Dark Mode enabled" : "Light Mode enabled");
  }

  // --------------------------------------------------------------------------
  // MOBILE SLIDE-IN HAMBURGER MENU
  // --------------------------------------------------------------------------
  function openMobileMenu() {
    const backdrop = document.getElementById("mobileNavBackdrop");
    const btn = document.getElementById("mobileMenuBtn");
    if (backdrop) {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
    }
    if (btn) {
      btn.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      btn.setAttribute("aria-label", "Close navigation menu");
    }
    syncBodyScroll();
  }

  function closeMobileMenu(restoreFocus = false) {
    const backdrop = document.getElementById("mobileNavBackdrop");
    const btn = document.getElementById("mobileMenuBtn");
    if (backdrop) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }
    if (btn) {
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Open navigation menu");
      if (restoreFocus) btn.focus();
    }
    syncBodyScroll();
  }

  // --------------------------------------------------------------------------
  // HYDRATE BUSINESS CONFIG & BIND EVENTS
  // --------------------------------------------------------------------------
  function applyBusinessConfig() {
    const disp = cfg.business.whatsappDisplay;
    const url = cfg.business.whatsappUrl;

    const topDisp = document.getElementById("topWhatsappDisplay");
    const brandHeader = document.getElementById("brandNameHeader");
    const footerBrand = document.getElementById("footerBrandName");
    const footerDisp = document.getElementById("footerWhatsappDisplay");
    const footerHours = document.getElementById("footerHours");
    const yearEl = document.getElementById("currentYear");

    if (topDisp) topDisp.textContent = disp;
    if (brandHeader) brandHeader.textContent = cfg.business.name;
    if (footerBrand) footerBrand.textContent = cfg.business.name;
    if (footerDisp) footerDisp.textContent = disp;
    if (footerHours) footerHours.textContent = cfg.business.supportHours;
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    ["mobileWhatsappBtn", "directStudioWhatsappLink", "footerWhatsappBtn", "floatingWhatsappBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });
  }

  function bindEvents() {
    // Delegated click handler for product grids, modals, cart, FAQ, packages
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (target) {
        const action = target.dataset.action;
        const id = target.dataset.id;

        if (action === "preview") {
          e.preventDefault();
          openPreviewModal(id);
        } else if (action === "detail") {
          e.preventDefault();
          openDetailModal(id);
        } else if (action === "add-cart") {
          const pkgId = state.selectedPackages[id] || getProductById(id).defaultPackageId;
          addToCart(id, pkgId, 1);
        } else if (action === "buy-now") {
          const pkgId = state.selectedPackages[id] || getProductById(id).defaultPackageId;
          orderSingleProductOnWhatsApp(id, pkgId);
        } else if (action === "reset-filter") {
          const type = target.dataset.type;
          state[type] = { category: "All", search: "", sort: "featured" };
          const searchInput = document.getElementById(type === "wedding" ? "weddingSearch" : "birthdaySearch");
          const sortSelect = document.getElementById(type === "wedding" ? "weddingSort" : "birthdaySort");
          if (searchInput) searchInput.value = "";
          if (sortSelect) sortSelect.value = "featured";
          renderFilterPills(type);
          renderCatalog(type);
        } else if (action === "pick-package") {
          const pkgId = target.dataset.pkg;
          const orderPkg = document.getElementById("orderPackage");
          if (orderPkg && pkgId) {
            orderPkg.value = pkgId;
            updateCustomSummary();
            showToast(`Selected ${getPackageById(pkgId).name} package in Custom Order Form`);
          }
        } else if (action === "detail-thumb") {
          const mainImg = document.getElementById("detailMainImg");
          if (mainImg) mainImg.src = target.dataset.src;
          document.querySelectorAll(".detail-thumb").forEach((b) => b.classList.remove("is-active"));
          target.classList.add("is-active");
        } else if (action === "detail-qty") {
          const delta = parseInt(target.dataset.delta, 10) || 0;
          state.detailQty = Math.max(1, state.detailQty + delta);
          const qtySpan = document.getElementById("detailQtyValue");
          if (qtySpan) qtySpan.textContent = String(state.detailQty);
        } else if (action === "detail-add-cart") {
          const pkgId = state.selectedPackages[id] || getProductById(id).defaultPackageId;
          addToCart(id, pkgId, state.detailQty);
        } else if (action === "detail-buy-now") {
          const pkgId = state.selectedPackages[id] || getProductById(id).defaultPackageId;
          orderSingleProductOnWhatsApp(id, pkgId);
        } else if (action === "cart-qty") {
          updateCartQuantity(parseInt(target.dataset.index, 10), parseInt(target.dataset.delta, 10));
        } else if (action === "cart-remove") {
          removeCartItem(parseInt(target.dataset.index, 10));
        } else if (action === "close-cart" || action === "close-cart-jump") {
          closeCartDrawer();
        }
        return;
      }

      // Filter pills
      const pill = e.target.closest("[data-filter-cat]");
      if (pill) {
        const type = pill.dataset.filterType;
        state[type].category = pill.dataset.filterCat;
        renderFilterPills(type);
        renderCatalog(type);
        return;
      }

      // FAQ toggle
      const faqBtn = e.target.closest(".faq-question");
      if (faqBtn) {
        const item = faqBtn.closest(".faq-item");
        const isOpen = item.classList.toggle("is-open");
        faqBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        return;
      }

      // Proceed to checkout button inside cart footer
      if (e.target.closest("#proceedToCheckoutBtn")) {
        openCheckoutModal();
        return;
      }

      // Clear cart button after order notice
      if (e.target.closest("#clearCartAfterOrderBtn")) {
        state.cart = [];
        saveCart();
        updateCartBadge(false);
        renderCartDrawer();
        closeCheckoutModal();
        showToast("Cart cleared.");
      }
    });

    // Package dropdown changes on product cards, detail modal, preview modal, cart
    document.addEventListener("change", (e) => {
      const target = e.target;
      if (target.dataset.action === "card-pkg") {
        const id = target.dataset.id;
        const pkgId = target.value;
        state.selectedPackages[id] = pkgId;
        const product = getProductById(id);
        const price = getPackagePrice(product, pkgId);
        document.querySelectorAll(`[data-price-display="${id}"]`).forEach((el) => {
          el.textContent = formatINR(price);
        });
        document.querySelectorAll(`[data-action="card-pkg"][data-id="${id}"]`).forEach((sel) => {
          sel.value = pkgId;
        });
      } else if (target.dataset.action === "detail-pkg") {
        const id = target.dataset.id;
        const pkgId = target.value;
        state.selectedPackages[id] = pkgId;
        const product = getProductById(id);
        const price = getPackagePrice(product, pkgId);
        const display = document.getElementById("detailPriceDisplay");
        if (display) display.textContent = formatINR(price);
        document.querySelectorAll(`[data-price-display="${id}"]`).forEach((el) => {
          el.textContent = formatINR(price);
        });
        document.querySelectorAll(`[data-action="card-pkg"][data-id="${id}"]`).forEach((sel) => {
          sel.value = pkgId;
        });
      } else if (target.id === "previewPackageSelect" && state.activePreviewId) {
        const id = state.activePreviewId;
        const pkgId = target.value;
        state.selectedPackages[id] = pkgId;
        const product = getProductById(id);
        const price = getPackagePrice(product, pkgId);
        document.querySelectorAll(`[data-price-display="${id}"]`).forEach((el) => {
          el.textContent = formatINR(price);
        });
        document.querySelectorAll(`[data-action="card-pkg"][data-id="${id}"]`).forEach((sel) => {
          sel.value = pkgId;
        });
      } else if (target.dataset.action === "cart-pkg") {
        updateCartPackage(parseInt(target.dataset.index, 10), target.value);
      }
    });

    // Cart item note input
    document.addEventListener("input", (e) => {
      if (e.target.dataset.action === "cart-note") {
        updateCartNote(parseInt(e.target.dataset.index, 10), e.target.value);
      }
    });

    // Search & Sort listeners
    ["wedding", "birthday"].forEach((type) => {
      const searchEl = document.getElementById(type === "wedding" ? "weddingSearch" : "birthdaySearch");
      const sortEl = document.getElementById(type === "wedding" ? "weddingSort" : "birthdaySort");

      if (searchEl) {
        searchEl.addEventListener("input", (e) => {
          state[type].search = e.target.value;
          renderCatalog(type);
        });
      }
      if (sortEl) {
        sortEl.addEventListener("change", (e) => {
          state[type].sort = e.target.value;
          renderCatalog(type);
        });
      }
    });

    // Preview modal controls
    document.getElementById("closePreviewModalBtn").addEventListener("click", closePreviewModal);
    document.getElementById("previewBackBtn").addEventListener("click", closePreviewModal);
    document.getElementById("previewAddToCartBtn").addEventListener("click", () => {
      if (!state.activePreviewId) return;
      const pkgId = document.getElementById("previewPackageSelect").value;
      addToCart(state.activePreviewId, pkgId, 1);
    });
    document.getElementById("previewOrderNowBtn").addEventListener("click", () => {
      if (!state.activePreviewId) return;
      const pkgId = document.getElementById("previewPackageSelect").value;
      orderSingleProductOnWhatsApp(state.activePreviewId, pkgId);
    });

    document.querySelectorAll(".viewport-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".viewport-toggle button").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const stage = document.getElementById("previewStage");
        if (stage) {
          stage.classList.toggle("is-mobile-frame", btn.dataset.viewport === "mobile");
        }
      });
    });

    // Detail, Cart & Checkout open/close
    document.getElementById("closeDetailModalBtn").addEventListener("click", closeDetailModal);
    document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
    document.getElementById("footerOpenCartLink").addEventListener("click", (e) => {
      e.preventDefault();
      openCartDrawer();
    });
    document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
    document.getElementById("closeCheckoutModalBtn").addEventListener("click", closeCheckoutModal);
    document.getElementById("backToCartFromCheckoutBtn").addEventListener("click", () => {
      closeCheckoutModal();
      openCartDrawer();
    });

    // Backdrop click closing
    document.getElementById("previewModal").addEventListener("click", (e) => {
      if (e.target.id === "previewModal") closePreviewModal();
    });
    document.getElementById("detailModal").addEventListener("click", (e) => {
      if (e.target.id === "detailModal") closeDetailModal();
    });
    document.getElementById("checkoutModal").addEventListener("click", (e) => {
      if (e.target.id === "checkoutModal") closeCheckoutModal();
    });
    document.getElementById("cartBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "cartBackdrop") closeCartDrawer();
    });

    // Escape key closes modals/drawers
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (document.getElementById("checkoutModal").classList.contains("is-open")) closeCheckoutModal();
      else if (document.getElementById("cartBackdrop").classList.contains("is-open")) closeCartDrawer();
      else if (document.getElementById("detailModal").classList.contains("is-open")) closeDetailModal();
      else if (document.getElementById("previewModal").classList.contains("is-open")) closePreviewModal();
      else if (document.getElementById("mobileNavBackdrop").classList.contains("is-open")) closeMobileMenu(true);
    });

    // Checkout form
    document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

    // Custom order form
    const orderCategory = document.getElementById("orderCategory");
    const orderCard = document.getElementById("orderCard");
    orderCategory.addEventListener("change", () => {
      populateCustomOrderCards();
      populateCustomOrderPackages();
      updateCustomSummary();
    });
    orderCard.addEventListener("change", () => {
      populateCustomOrderPackages();
      updateCustomSummary();
    });
    ["orderPackage", "orderHonoree", "orderDate", "orderVenue", "orderLanguage"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCustomSummary);
      if (el) el.addEventListener("change", updateCustomSummary);
    });
    document.getElementById("customOrderForm").addEventListener("submit", handleCustomOrderSubmit);
    document.getElementById("addCustomFormToCartBtn").addEventListener("click", () => {
      const cardId = document.getElementById("orderCard").value;
      const pkgId = document.getElementById("orderPackage").value;
      const honoree = document.getElementById("orderHonoree").value.trim();
      const dateVal = document.getElementById("orderDate").value.trim();
      const notes = document.getElementById("orderNotes").value.trim();
      const combinedNote = [honoree, dateVal, notes].filter(Boolean).join(" | ");
      addToCart(cardId, pkgId, 1, combinedNote);
    });

    // Theme toggles (desktop header + mobile drawer + OS preference listener)
    const headerThemeToggle = document.getElementById("headerThemeToggle");
    const mobileThemeToggle = document.getElementById("mobileThemeToggle");
    if (headerThemeToggle) headerThemeToggle.addEventListener("click", toggleTheme);
    if (mobileThemeToggle) mobileThemeToggle.addEventListener("click", toggleTheme);

    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handleMq = (ev) => {
        try {
          if (!localStorage.getItem(THEME_STORAGE_KEY)) {
            applyTheme(ev.matches ? "dark" : "light", false);
          }
        } catch (err) {}
      };
      if (mq.addEventListener) mq.addEventListener("change", handleMq);
    }

    // Mobile slide-in navigation drawer
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");
    const closeMobileMenuBtn = document.getElementById("closeMobileMenuBtn");
    const mobileMenuCartBtn = document.getElementById("mobileMenuCartBtn");

    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener("click", () => {
        const isOpen = mobileNavBackdrop && mobileNavBackdrop.classList.contains("is-open");
        if (isOpen) closeMobileMenu();
        else openMobileMenu();
      });
    }
    if (closeMobileMenuBtn) {
      closeMobileMenuBtn.addEventListener("click", () => closeMobileMenu(true));
    }
    if (mobileNavBackdrop) {
      mobileNavBackdrop.addEventListener("click", (e) => {
        if (e.target === mobileNavBackdrop) closeMobileMenu();
      });
      mobileNavBackdrop.querySelectorAll("a.mobile-nav__link").forEach((link) => {
        link.addEventListener("click", () => closeMobileMenu());
      });
    }
    if (mobileMenuCartBtn) {
      mobileMenuCartBtn.addEventListener("click", () => {
        closeMobileMenu();
        openCartDrawer();
      });
    }

    // Copy website link
    document.getElementById("copySiteLinkBtn").addEventListener("click", async () => {
      const link = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(link);
        } else {
          const tmp = document.createElement("input");
          tmp.value = link;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }
        showToast("Website link copied to clipboard!");
      } catch (err) {
        showToast("Copy failed — please copy the address bar URL.");
      }
    });

    // Scroll effects (sticky shadow & back-to-top button)
    const header = document.getElementById("siteHeader");
    const backTop = document.getElementById("backToTopBtn");
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY || window.pageYOffset;
        if (header) header.classList.toggle("is-scrolled", y > 16);
        if (backTop) backTop.classList.toggle("is-visible", y > 450);
      },
      { passive: true }
    );
    if (backTop) {
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // --------------------------------------------------------------------------
  // BOOTSTRAP
  // --------------------------------------------------------------------------
  applyTheme(getPreferredTheme(), false);
  applyBusinessConfig();
  renderFeatured();
  renderFilterPills("wedding");
  renderCatalog("wedding");
  renderFilterPills("birthday");
  renderCatalog("birthday");
  renderPackages();
  renderFaq();
  populateCustomOrderCards();
  populateCustomOrderPackages();
  updateCustomSummary();
  updateCartBadge(false);
  renderCartDrawer();
  bindEvents();
})();

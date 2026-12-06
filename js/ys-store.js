/* =====================================================================
   YEŞİL SEPET - Veri deposu (store) ve yardımcılar
   ---------------------------------------------------------------------
   Tüm içerik localStorage'da tutulur. İlk açılışta ys-data.js'teki
   varsayılan içerik yüklenir. Admin panel bu depoyu günceller.
   Sunucu tarafı kod YOKTUR.
   ===================================================================== */
(function (w) {
  "use strict";

  var KEYS = { products: "ys_products", announcements: "ys_announcements",
               recipes: "ys_recipes", cart: "ys_cart", favorites: "ys_favorites" };

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var S = w.YS_SEED || { products: [], announcements: [], recipes: [], categories: [], stats: {} };

  var Store = {
    categories: S.categories,
    stats: S.stats,

    /* ---------- Ürünler ---------- */
    getProducts: function () { return load(KEYS.products, S.products).slice(); },
    getProduct: function (id) { return this.getProducts().filter(function (p) { return p.id === id; })[0]; },
    getProductsByCategory: function (cat) {
      return this.getProducts().filter(function (p) { return p.category === cat; });
    },
    saveProducts: function (list) { save(KEYS.products, list); },
    addProduct: function (p) {
      var list = this.getProducts();
      p.id = p.id || ("p" + Date.now());
      list.push(p); this.saveProducts(list); return p;
    },
    deleteProduct: function (id) {
      this.saveProducts(this.getProducts().filter(function (p) { return p.id !== id; }));
    },

    /* ---------- Duyurular ---------- */
    getAnnouncements: function () {
      var list = load(KEYS.announcements, S.announcements).slice();
      // en yeniden en eskiye
      list.sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
      return list;
    },
    getAnnouncement: function (id) {
      return this.getAnnouncements().filter(function (a) { return a.id === id; })[0];
    },
    saveAnnouncements: function (list) { save(KEYS.announcements, list); },
    addAnnouncement: function (a) {
      var list = load(KEYS.announcements, S.announcements).slice();
      a.id = a.id || ("a" + Date.now());
      list.push(a); this.saveAnnouncements(list); return a;
    },
    deleteAnnouncement: function (id) {
      this.saveAnnouncements(load(KEYS.announcements, S.announcements)
        .filter(function (a) { return a.id !== id; }));
    },

    /* ---------- Tarifler ---------- */
    getRecipes: function () { return load(KEYS.recipes, S.recipes).slice(); },
    getRecipe: function (id) { return this.getRecipes().filter(function (r) { return r.id === id; })[0]; },

    /* ---------- Sepet ---------- */
    getCart: function () { return load(KEYS.cart, []); },
    cartCount: function () {
      return this.getCart().reduce(function (s, i) { return s + i.qty; }, 0);
    },
    addToCart: function (id, qty) {
      qty = qty || 1;
      var cart = this.getCart(), found = false;
      cart.forEach(function (i) { if (i.id === id) { i.qty += qty; found = true; } });
      if (!found) cart.push({ id: id, qty: qty });
      save(KEYS.cart, cart);
      this._emitCart();
      return this.cartCount();
    },
    setQty: function (id, qty) {
      var cart = this.getCart().filter(function (i) { return !(i.id === id && qty <= 0); });
      cart.forEach(function (i) { if (i.id === id) i.qty = qty; });
      save(KEYS.cart, cart); this._emitCart();
    },
    removeFromCart: function (id) {
      save(KEYS.cart, this.getCart().filter(function (i) { return i.id !== id; }));
      this._emitCart();
    },
    clearCart: function () { save(KEYS.cart, []); this._emitCart(); },
    cartDetailed: function () {
      var self = this;
      return this.getCart().map(function (i) {
        var p = self.getProduct(i.id);
        return p ? { product: p, qty: i.qty, line: p.price * i.qty } : null;
      }).filter(Boolean);
    },
    cartTotal: function () {
      return this.cartDetailed().reduce(function (s, i) { return s + i.line; }, 0);
    },
    _emitCart: function () {
      try { w.dispatchEvent(new CustomEvent("ys:cart-changed")); } catch (e) {}
    },

    /* ---------- Favoriler ---------- */
    getFavorites: function () { return load(KEYS.favorites, []); },
    isFavorite: function (id) { return this.getFavorites().indexOf(id) !== -1; },
    favCount: function () { return this.getFavorites().length; },
    toggleFavorite: function (id) {
      var favs = this.getFavorites(), i = favs.indexOf(id), nowFav;
      if (i === -1) { favs.push(id); nowFav = true; }
      else { favs.splice(i, 1); nowFav = false; }
      save(KEYS.favorites, favs); this._emitFav();
      return nowFav;
    },
    removeFavorite: function (id) {
      save(KEYS.favorites, this.getFavorites().filter(function (f) { return f !== id; }));
      this._emitFav();
    },
    favoriteProducts: function () {
      var self = this;
      return this.getFavorites().map(function (id) { return self.getProduct(id); }).filter(Boolean);
    },
    _emitFav: function () {
      try { w.dispatchEvent(new CustomEvent("ys:fav-changed")); } catch (e) {}
    },

    /* ---------- Sıfırlama ---------- */
    resetAll: function () {
      [KEYS.products, KEYS.announcements, KEYS.recipes].forEach(function (k) {
        localStorage.removeItem(k);
      });
    }
  };

  /* ---------- Biçimlendirme yardımcıları ---------- */
  Store.fmt = function (n) {
    return "₺" + Number(n).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  Store.fmtDate = function (iso) {
    if (!iso) return "";
    var d = new Date(iso);
    return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  };
  Store.tagLabel = function (t) {
    var map = { organik: "Organik", yerel: "Yerel Üretim", vegan: "Vegan",
                glutensiz: "Glutensiz", katkısız: "Katkısız", "serbest-gezen": "Serbest Gezen" };
    return map[t] || t;
  };
  Store.typeBadge = function (t) {
    var map = { kampanya: "bg-danger", duyuru: "bg-primary", firsat: "bg-secondary" };
    return map[t] || "bg-primary";
  };
  Store.typeLabel = function (t) {
    var map = { kampanya: "Kampanya", duyuru: "Duyuru", firsat: "Fırsat" };
    return map[t] || t;
  };
  Store.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  Store.param = function (name) {
    return new URLSearchParams(w.location.search).get(name);
  };

  /* ---------- Yıldız gösterimi (HTML) ---------- */
  Store.stars = function (rating) {
    var html = "", r = Math.round(rating * 2) / 2, i;
    for (i = 1; i <= 5; i++) {
      var icon = r >= i ? "star-full" : (r >= i - 0.5 ? "star-half" : "");
      if (icon) html += '<svg width="16" height="16" class="text-warning"><use xlink:href="#' + icon + '"></use></svg>';
      else html += '<svg width="16" height="16" class="text-secondary opacity-25"><use xlink:href="#star-full"></use></svg>';
    }
    return '<span class="rating">' + html + "</span>";
  };

  /* ---------- Ürün kartı (HTML) ---------- */
  Store.productCard = function (p) {
    var off = p.oldPrice && p.oldPrice > p.price
      ? '<span class="badge border border-dark-subtle rounded-0 fw-normal px-1 fs-7 lh-1 text-body-tertiary">%' +
        Math.round((1 - p.price / p.oldPrice) * 100) + " İNDİRİM</span>" : "";
    var old = p.oldPrice && p.oldPrice > p.price ? "<del>" + Store.fmt(p.oldPrice) + "</del>" : "";
    var tags = (p.tags || []).slice(0, 2).map(function (t) {
      return '<span class="badge rounded-pill bg-success-subtle text-success-emphasis fw-normal me-1">' +
             Store.esc(Store.tagLabel(t)) + "</span>";
    }).join("");
    return '' +
      '<div class="product-item h-100">' +
        '<figure class="position-relative">' +
          '<a href="urun.html?id=' + p.id + '" title="' + Store.esc(p.name) + '">' +
            '<img src="' + p.image + '" alt="' + Store.esc(p.name) + '" class="tab-image">' +
          "</a>" +
          '<button type="button" class="ys-fav-btn' + (Store.isFavorite(p.id) ? " active" : "") +
            '" data-id="' + p.id + '" title="Favorilere ekle" aria-label="Favorilere ekle">' +
            '<svg width="20" height="20"><use xlink:href="#heart"></use></svg></button>' +
        "</figure>" +
        '<div class="d-flex flex-column text-center">' +
          '<div class="mb-1">' + tags + "</div>" +
          '<h3 class="fs-6 fw-normal"><a href="urun.html?id=' + p.id + '" class="text-dark text-decoration-none">' +
            Store.esc(p.name) + "</a></h3>" +
          "<div>" + Store.stars(p.rating) + ' <span class="text-muted fs-7">(' + (p.reviews || 0) + ")</span></div>" +
          '<div class="d-flex justify-content-center align-items-center gap-2">' +
            old + '<span class="text-dark fw-semibold">' + Store.fmt(p.price) + "</span>" + off +
          "</div>" +
          '<div class="text-muted fs-7">/ ' + Store.esc(p.unit) + "</div>" +
          '<div class="fs-7 mb-2">' + (p.stock > 0
              ? '<span class="text-success fw-semibold">● Stokta</span> <span class="text-muted">(' + p.stock + " " + Store.esc(p.unit) + ")</span>"
              : '<span class="text-danger fw-semibold">Tükendi</span>') + "</div>" +
          '<div class="button-area p-3 pt-0">' +
            '<div class="row g-1 mt-2">' +
              '<div class="col-3"><input type="number" min="1" class="form-control border-dark-subtle input-number quantity" value="1"></div>' +
              '<div class="col-7"><a href="#" class="btn btn-primary rounded-1 p-2 fs-7 btn-cart" data-id="' + p.id + '">' +
                '<svg width="18" height="18"><use xlink:href="#cart"></use></svg> Sepete Ekle</a></div>' +
              '<div class="col-2"><a href="urun.html?id=' + p.id + '" class="btn btn-outline-dark rounded-1 p-2 fs-6">' +
                '<svg width="18" height="18"><use xlink:href="#arrow-right"></use></svg></a></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>";
  };

  /* "Sepete Ekle" butonlarını bağla (olay delegasyonu) */
  Store.bindCartButtons = function (root) {
    (root || document).addEventListener("click", function (e) {
      var btn = e.target.closest(".btn-cart");
      if (!btn) return;
      e.preventDefault();
      var qtyInput = btn.closest(".product-item, .product-single")
        ? btn.closest(".product-item, .product-single").querySelector(".quantity, #quantity") : null;
      var qty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
      Store.addToCart(btn.getAttribute("data-id"), qty);
      Store.toast(qty + " adet sepete eklendi");
    });
  };

  /* "Favori" (kalp) butonlarını bağla (olay delegasyonu) */
  Store.bindFavButtons = function (root) {
    (root || document).addEventListener("click", function (e) {
      var btn = e.target.closest(".ys-fav-btn");
      if (!btn) return;
      e.preventDefault();
      var id = btn.getAttribute("data-id");
      var nowFav = Store.toggleFavorite(id);
      btn.classList.toggle("active", nowFav);
      // Aynı ürünün sayfadaki tüm kalplerini eşitle
      document.querySelectorAll('.ys-fav-btn[data-id="' + id + '"]').forEach(function (b) {
        b.classList.toggle("active", nowFav);
      });
      Store.toast(nowFav ? "Favorilere eklendi" : "Favorilerden çıkarıldı");
    });
  };

  /* Basit toast bildirimi */
  Store.toast = function (msg) {
    var el = document.createElement("div");
    el.className = "ys-toast";
    el.innerHTML = '<svg width="20" height="20"><use xlink:href="#check"></use></svg> ' + Store.esc(msg);
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("show"); });
    setTimeout(function () { el.classList.remove("show"); setTimeout(function () { el.remove(); }, 300); }, 2200);
  };

  /* ---------- Seed sürüm kontrolü ----------
     İçerik (ürün/duyuru/tarif) güncellendiğinde bu sürüm artırılır.
     Tarayıcıda kayıtlı eski veri varsa otomatik temizlenir; böylece
     güncel görseller ve içerik her zaman görünür. */
  var SEED_VERSION = "2026-12-06-v4";
  try {
    if (localStorage.getItem("ys_ver") !== SEED_VERSION) {
      [KEYS.products, KEYS.announcements, KEYS.recipes].forEach(function (k) { localStorage.removeItem(k); });
      localStorage.setItem("ys_ver", SEED_VERSION);
    }
  } catch (e) {}

  /* ---------- Basit kullanıcı girişi (veritabanı yok) ----------
     İki rol vardır:
       • admin  → yönetim paneline (admin.html) erişebilir
       • user   → giriş yapabilir ama panele erişemez (yetkisi yok)  */
  Store.auth = {
    USERS: {
      "inci":  { pass: "1234", role: "admin", name: "İnci (Yönetici)" },
      "inci1": { pass: "1234", role: "user",  name: "İnci (Üye)" }
    },
    login: function (u, p) {
      var key = (u || "").trim().toLowerCase();
      var acc = this.USERS[key];
      if (acc && acc.pass === p) {
        try {
          sessionStorage.setItem("ys_auth", "1");
          sessionStorage.setItem("ys_user", key);
          sessionStorage.setItem("ys_role", acc.role);
        } catch (e) {}
        return acc.role;            // "admin" | "user" (truthy) ya da false
      }
      return false;
    },
    isLoggedIn: function () {
      try { return sessionStorage.getItem("ys_auth") === "1"; } catch (e) { return false; }
    },
    role: function () {
      try { return sessionStorage.getItem("ys_role") || ""; } catch (e) { return ""; }
    },
    isAdmin: function () { return this.role() === "admin"; },
    username: function () {
      try { return sessionStorage.getItem("ys_user") || ""; } catch (e) { return ""; }
    },
    displayName: function () {
      var a = this.USERS[this.username()];
      return a ? a.name : this.username();
    },
    logout: function () {
      try {
        sessionStorage.removeItem("ys_auth");
        sessionStorage.removeItem("ys_user");
        sessionStorage.removeItem("ys_role");
      } catch (e) {}
    }
  };

  w.Store = Store;
})(window);

/* =====================================================================
   YEŞİL SEPET - Sayfa render yardımcıları
   Ortak bileşenleri (hero, kategori, duyuru kartı+modal, ürün grid,
   tarif, istatistik, sayfa başlığı) tüm sayfalarda üretir.
   ===================================================================== */
(function (w) {
  "use strict";
  var E = Store.esc;

  var YSPages = {

    /* ---- Hero slider (otomatik, tıklanabilir ürün tanıtımı) ---- */
    renderHero: function (id) {
      var el = document.getElementById(id); if (!el) return;
      var items = Store.getProducts().slice(0, 4);
      el.innerHTML = items.map(function (p) {
        return '<div class="swiper-slide">' +
          '<a href="urun.html?id=' + p.id + '" class="text-decoration-none">' +
            '<div class="row align-items-center ys-hero-slide p-4 g-3">' +
              '<div class="col-7">' +
                '<span class="ys-tag mb-2 d-inline-block">' + E(Store.tagLabel((p.tags || [])[0] || "organik")) + "</span>" +
                '<h3 class="fw-bold text-secondary">' + E(p.name) + "</h3>" +
                '<p class="text-muted small mb-2">' + E(p.desc).slice(0, 90) + "...</p>" +
                '<div class="d-flex align-items-center gap-2 mb-3">' +
                  (p.oldPrice ? '<del class="text-muted">' + Store.fmt(p.oldPrice) + "</del>" : "") +
                  '<span class="fs-4 fw-bold text-primary">' + Store.fmt(p.price) + "</span>" +
                  '<span class="text-muted">/ ' + E(p.unit) + "</span>" +
                "</div>" +
                '<span class="btn btn-primary rounded-pill px-4">İncele <svg width="16" height="16"><use xlink:href="#arrow-right"></use></svg></span>' +
              "</div>" +
              '<div class="col-5 text-center"><img src="' + p.image + '" class="img-fluid ys-hero-img" alt="' + E(p.name) + '"></div>' +
            "</div>" +
          "</a></div>";
      }).join("");
    },

    /* ---- Kategoriler ---- */
    renderCategories: function (id) {
      var el = document.getElementById(id); if (!el) return;
      el.innerHTML = Store.categories.map(function (c) {
        return '<div class="col"><a href="urunler.html?cat=' + c.id + '" class="text-decoration-none">' +
          '<div class="card border-0 text-center p-3 h-100 ys-feature-card" style="background:#fff;border:1px solid #f0f0f0!important">' +
            '<div class="ys-stat-ico mx-auto"><svg width="30" height="30"><use xlink:href="#' + c.icon + '"></use></svg></div>' +
            '<h6 class="mb-0 text-secondary">' + E(c.name) + "</h6>" +
            '<small class="text-muted">' + Store.getProductsByCategory(c.id).length + " ürün</small>" +
          "</div></a></div>";
      }).join("");
    },

    /* ---- Ürün grid ---- */
    renderProductGrid: function (id, list) {
      var el = document.getElementById(id); if (!el) return;
      if (!list.length) { el.innerHTML = '<div class="col-12 text-center text-muted py-5">Bu kritere uygun ürün bulunamadı.</div>'; return; }
      el.innerHTML = list.map(function (p) { return '<div class="col">' + Store.productCard(p) + "</div>"; }).join("");
    },

    /* ---- Duyuru kartları + modal ---- */
    renderAnnouncementCards: function (id, limit) {
      var el = document.getElementById(id); if (!el) return;
      var list = Store.getAnnouncements();
      if (limit) list = list.slice(0, limit);
      el.innerHTML = list.map(function (a) {
        return '<div class="col-md-6 col-lg-4">' +
          '<div class="card ys-ann-card shadow-sm" data-ann="' + a.id + '">' +
            '<div class="position-relative"><img src="' + a.image + '" alt="' + E(a.title) + '">' +
              '<span class="badge ' + Store.typeBadge(a.type) + ' position-absolute top-0 start-0 m-2">' + Store.typeLabel(a.type) + "</span></div>" +
            '<div class="card-body">' +
              '<small class="text-muted d-flex align-items-center gap-1"><svg width="14" height="14"><use xlink:href="#clock"></use></svg> ' + Store.fmtDate(a.date) + "</small>" +
              '<h5 class="card-title mt-1 text-secondary fs-6">' + E(a.title) + "</h5>" +
              '<p class="card-text text-muted small">' + E(a.summary) + "</p>" +
              '<span class="text-primary fw-semibold small">Detayları Gör &rarr;</span>' +
            "</div>" +
          "</div></div>";
      }).join("");
      // kart tıklama → modal
      el.querySelectorAll("[data-ann]").forEach(function (card) {
        card.classList.add("cursor-pointer");
        card.addEventListener("click", function () { YSPages.openAnnouncement(card.getAttribute("data-ann")); });
      });
    },

    openAnnouncement: function (annId) {
      var a = Store.getAnnouncement(annId); if (!a) return;
      var atts = (a.attachments || []).map(function (f) {
        var icon = f.type === "pdf" ? "📄" : (f.type === "word" ? "📝" : "🖼️");
        return '<a href="#" class="list-group-item list-group-item-action d-flex align-items-center gap-2" ' +
          'onclick="Store.toast(\'Demo: ' + E(f.name) + ' indirilecek\');return false;">' +
          icon + " " + E(f.name) + '<span class="badge bg-light text-muted ms-auto text-uppercase">' + E(f.type) + "</span></a>";
      }).join("");
      var html =
        '<div class="position-relative"><img src="' + a.image + '" class="w-100" style="height:240px;object-fit:cover" alt="">' +
          '<button type="button" class="btn btn-light rounded-circle position-absolute top-0 end-0 m-2 p-2" data-bs-dismiss="modal"><svg width="18" height="18"><use xlink:href="#close"></use></svg></button>' +
          '<span class="badge ' + Store.typeBadge(a.type) + ' position-absolute bottom-0 start-0 m-3">' + Store.typeLabel(a.type) + "</span></div>" +
        '<div class="modal-body p-4">' +
          '<small class="text-muted d-flex align-items-center gap-1"><svg width="14" height="14"><use xlink:href="#clock"></use></svg> ' + Store.fmtDate(a.date) + "</small>" +
          '<h3 class="text-secondary mt-1">' + E(a.title) + "</h3>" +
          '<p class="text-muted">' + E(a.body) + "</p>" +
          (atts ? '<h6 class="mt-4 text-secondary">Ekler</h6><div class="list-group">' + atts + "</div>" : "") +
        "</div>";
      document.getElementById("annModalContent").innerHTML = html;
      new bootstrap.Modal(document.getElementById("annModal")).show();
    },

    /* ---- Tarif teaser (ana sayfa) ---- */
    renderRecipeTeaser: function (id) {
      var el = document.getElementById(id); if (!el) return;
      el.innerHTML = Store.getRecipes().slice(0, 4).map(function (r) {
        return '<div class="col-6"><a href="tarifler.html#' + r.id + '" class="text-decoration-none">' +
          '<div class="ys-recipe-card bg-white">' +
            '<img src="' + r.image + '" alt="' + E(r.name) + '">' +
            '<div class="p-3">' +
              (r.region ? '<span class="ys-region-badge mb-1"><svg width="12" height="12"><use xlink:href="#pin"></use></svg> ' + E(r.region) + "</span>" : "") +
              '<h6 class="text-secondary mb-0">' + E(r.name) + "</h6>" +
              '<small class="text-muted">' + r.items.length + " malzeme · " + E(r.time) + "</small></div>" +
          "</div></a></div>";
      }).join("");
    },

    /* ---- İstatistik kartları ---- */
    renderStatsCards: function (id, list) {
      var el = document.getElementById(id); if (!el) return;
      el.innerHTML = list.map(function (s) {
        return '<div class="col"><div class="ys-stat">' +
          '<div class="ys-stat-ico"><svg width="30" height="30"><use xlink:href="#' + (s.icon || "organic") + '"></use></svg></div>' +
          '<h3 data-count="' + s.value + '">0</h3>' +
          '<p class="text-muted mb-0">' + E(s.label) + "</p>" +
        "</div></div>";
      }).join("");
      YSPages.animateCounters(el);
    },

    animateCounters: function (root) {
      root.querySelectorAll("[data-count]").forEach(function (node) {
        var target = parseInt(node.getAttribute("data-count"), 10), cur = 0,
            step = Math.max(1, Math.floor(target / 40));
        var t = setInterval(function () {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(t); }
          node.textContent = cur.toLocaleString("tr-TR") + (target >= 1000 ? "" : "");
        }, 25);
      });
    },

    /* ---- Sayfa başlığı (breadcrumb hero) ---- */
    pageHead: function (id, title, crumb) {
      var el = document.getElementById(id); if (!el) return;
      el.innerHTML = '<div class="ys-page-head"><div class="container-lg">' +
        '<h1>' + E(title) + "</h1>" +
        '<nav><ol class="breadcrumb mb-0"><li class="breadcrumb-item"><a href="index.html">Ana Sayfa</a></li>' +
        '<li class="breadcrumb-item active">' + E(crumb || title) + "</li></ol></nav>" +
      "</div></div>";
    }
  };

  w.YSPages = YSPages;
})(window);

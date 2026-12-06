/* =====================================================================
   YEŞİL SEPET - Ortak arayüz (header, footer, ikon seti)
   ---------------------------------------------------------------------
   Her sayfada aynı header ve footer'ı tek kaynaktan basar. Böylece
   menü/footer değişikliği tek yerden yönetilir (içerik yönetimi mantığı).
   Sayfaya eklemek için:  <body data-page="xxx"> + sonda bu dosya.
   ===================================================================== */
(function (w) {
  "use strict";

  /* ---------- SVG ikon seti (sprite) ---------- */
  var SPRITE = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\
<symbol id="facebook" viewBox="0 0 24 24"><path fill="currentColor" d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.28-1.73 1.76-1.73Z"/></symbol>\
<symbol id="twitter" viewBox="0 0 24 24"><path fill="currentColor" d="M22 5.8a8.5 8.5 0 0 1-2.4.7a4.2 4.2 0 0 0 1.8-2.3c-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.7 11.7 0 0 1 3.2 4.6a4.1 4.1 0 0 0 1.3 5.5a4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4a4.1 4.1 0 0 1-1.9.1a4.1 4.1 0 0 0 3.8 2.9A8.3 8.3 0 0 1 2 18.6a11.7 11.7 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5A8.4 8.4 0 0 0 22 5.8Z"/></symbol>\
<symbol id="youtube" viewBox="0 0 24 24"><path fill="currentColor" d="M23 9.71a8.5 8.5 0 0 0-.91-4.13a2.92 2.92 0 0 0-1.72-1A78.36 78.36 0 0 0 12 4.27a78.45 78.45 0 0 0-8.34.3a2.87 2.87 0 0 0-1.46.74c-.9.83-1 2.25-1.1 3.45a48.29 48.29 0 0 0 0 6.48a9.55 9.55 0 0 0 .3 2a3.14 3.14 0 0 0 .71 1.36a2.86 2.86 0 0 0 1.49.78a45.18 45.18 0 0 0 6.5.33c3.5.05 6.57 0 10.2-.28a2.88 2.88 0 0 0 1.53-.78a2.49 2.49 0 0 0 .61-1a10.58 10.58 0 0 0 .52-3.4c.04-.56.04-3.94.04-4.54ZM9.74 14.85V8.66l5.92 3.11c-1.66.92-3.85 1.96-5.92 3.08Z"/></symbol>\
<symbol id="instagram" viewBox="0 0 24 24"><path fill="currentColor" d="M17.34 5.46a1.2 1.2 0 1 0 1.2 1.2a1.2 1.2 0 0 0-1.2-1.2Zm4.6 2.42a7.59 7.59 0 0 0-.46-2.43a4.94 4.94 0 0 0-1.16-1.77a4.7 4.7 0 0 0-1.77-1.15a7.3 7.3 0 0 0-2.43-.47C15.06 2 14.72 2 12 2s-3.06 0-4.12.06a7.3 7.3 0 0 0-2.43.47a4.78 4.78 0 0 0-1.77 1.15a4.7 4.7 0 0 0-1.15 1.77a7.3 7.3 0 0 0-.47 2.43C2 8.94 2 9.28 2 12s0 3.06.06 4.12a7.3 7.3 0 0 0 .47 2.43a4.7 4.7 0 0 0 1.15 1.77a4.78 4.78 0 0 0 1.77 1.15a7.3 7.3 0 0 0 2.43.47C8.94 22 9.28 22 12 22s3.06 0 4.12-.06a7.3 7.3 0 0 0 2.43-.47a4.7 4.7 0 0 0 1.77-1.15a4.85 4.85 0 0 0 1.16-1.77a7.59 7.59 0 0 0 .46-2.43c0-1.06.06-1.4.06-4.12s0-3.06-.06-4.12ZM12 15.33A3.33 3.33 0 1 1 15.33 12A3.33 3.33 0 0 1 12 15.33Z"/></symbol>\
<symbol id="menu" viewBox="0 0 24 24"><path fill="currentColor" d="M2 6a1 1 0 0 1 1-1h18a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1m0 6.032a1 1 0 0 1 1-1h18a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1m1 5.033a1 1 0 1 0 0 2h18a1 1 0 0 0 0-2z"/></symbol>\
<symbol id="arrow-right" viewBox="0 0 24 24"><path fill="currentColor" d="M17.92 11.62a1 1 0 0 0-.21-.33l-5-5a1 1 0 0 0-1.42 1.42l3.3 3.29H7a1 1 0 0 0 0 2h7.59l-3.3 3.29a1 1 0 0 0 0 1.42a1 1 0 0 0 1.42 0l5-5a1 1 0 0 0 .21-.33a1 1 0 0 0 0-.76Z"/></symbol>\
<symbol id="heart" viewBox="0 0 24 24"><path fill="currentColor" d="M20.16 4.61A6.27 6.27 0 0 0 12 4a6.27 6.27 0 0 0-8.16 9.48l7.45 7.45a1 1 0 0 0 1.42 0l7.45-7.45a6.27 6.27 0 0 0 0-8.87Z"/></symbol>\
<symbol id="plus" viewBox="0 0 24 24"><path fill="currentColor" d="M19 11h-6V5a1 1 0 0 0-2 0v6H5a1 1 0 0 0 0 2h6v6a1 1 0 0 0 2 0v-6h6a1 1 0 0 0 0-2Z"/></symbol>\
<symbol id="minus" viewBox="0 0 24 24"><path fill="currentColor" d="M19 11H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2Z"/></symbol>\
<symbol id="cart" viewBox="0 0 24 24"><path fill="currentColor" d="M8.5 19a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 8.5 19ZM19 16H7a1 1 0 0 1 0-2h8.491a3.013 3.013 0 0 0 2.885-2.176l1.585-5.55A1 1 0 0 0 19 5H6.74a3.007 3.007 0 0 0-2.82-2H3a1 1 0 0 0 0 2h.921a1.005 1.005 0 0 1 .962.725l.155.545v.005l1.641 5.742A3 3 0 0 0 7 18h12a1 1 0 0 0 0-2ZM16.5 19a1.5 1.5 0 1 0 1.5 1.5a1.5 1.5 0 0 0-1.5-1.5Z"/></symbol>\
<symbol id="check" viewBox="0 0 24 24"><path fill="currentColor" d="M18.71 7.21a1 1 0 0 0-1.42 0l-7.45 7.46l-3.13-3.14A1 1 0 1 0 5.29 13l3.84 3.84a1 1 0 0 0 1.42 0l8.16-8.16a1 1 0 0 0 0-1.47Z"/></symbol>\
<symbol id="trash" viewBox="0 0 24 24"><path fill="currentColor" d="M20 6h-4V5a3 3 0 0 0-3-3h-2a3 3 0 0 0-3 3v1H4a1 1 0 0 0 0 2h1v11a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8h1a1 1 0 0 0 0-2ZM10 5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1h-4Zm7 14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8h10Z"/></symbol>\
<symbol id="search" viewBox="0 0 24 24"><path fill="currentColor" d="M21.71 20.29L18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 7-7a7 7 0 0 1-7 7Z"/></symbol>\
<symbol id="close" viewBox="0 0 15 15"><path fill="currentColor" d="M3.64 2.27L7.5 6.13l3.84-3.84A.92.92 0 1 1 12.7 3.6L8.84 7.44l3.84 3.84a.92.92 0 0 1-1.3 1.3L7.5 8.74l-3.84 3.84a.92.92 0 0 1-1.3-1.3l3.84-3.84L2.33 3.6a.92.92 0 0 1 1.3-1.33Z"/></symbol>\
<symbol id="user" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="9" r="3"/><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M17.97 20c-.16-2.892-1.045-5-5.97-5s-5.81 2.108-5.97 5"/></g></symbol>\
<symbol id="wishlist" viewBox="0 0 24 24"><path fill="currentColor" d="M20.16 4.61A6.27 6.27 0 0 0 12 4a6.27 6.27 0 0 0-8.16 9.48l7.45 7.45a1 1 0 0 0 1.42 0l7.45-7.45a6.27 6.27 0 0 0 0-8.87Z"/></symbol>\
<symbol id="shopping-bag" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3.864 16.455c-.858-3.432-1.287-5.147-.386-6.301C4.378 9 6.148 9 9.685 9h4.63c3.538 0 5.306 0 6.207 1.154c.901 1.153.472 2.87-.386 6.301c-.546 2.183-.818 3.274-1.632 3.91c-.814.635-1.939.635-4.189.635h-4.63c-2.25 0-3.375 0-4.189-.635c-.814-.636-1.087-1.727-1.632-3.91Z"/><path d="m19.5 9.5l-.71-2.605c-.274-1.005-.411-1.507-.692-1.886A2.5 2.5 0 0 0 17 4.172C16.56 4 16.04 4 15 4M4.5 9.5l.71-2.605c.274-1.005.411-1.507.692-1.886A2.5 2.5 0 0 1 7 4.172C7.44 4 7.96 4 9 4"/><path d="M9 4a1 1 0 0 1 1-1h4a1 1 0 1 1 0 2h-4a1 1 0 0 1-1-1Z"/></g></symbol>\
<symbol id="fruits" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a5 5 0 0 0-4 2a5 5 0 0 0-5 5c0 4 3 9 5 11c1 1 3 1 4 0c2-2 5-7 5-11a5 5 0 0 0-5-5Zm0-1c1 0 2-1 3-1c0 2-1 3-3 3Z"/></symbol>\
<symbol id="dairy" viewBox="0 0 24 24"><path fill="currentColor" d="M8 2h8l-1 4v2l2 4v10H7V12l2-4V6L8 2Zm2 2l.5 2h3L14 4h-4Z"/></symbol>\
<symbol id="bakery" viewBox="0 0 24 24"><path fill="currentColor" d="M4 11a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4a2 2 0 0 1-1 1.7l-1 6.3a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1l-1-6.3A2 2 0 0 1 4 11Z"/></symbol>\
<symbol id="pasta" viewBox="0 0 24 24"><path fill="currentColor" d="M4 10h16a8 8 0 0 1-16 0Zm2-2a6 6 0 0 1 12 0H6Z"/></symbol>\
<symbol id="beverages" viewBox="0 0 24 24"><path fill="currentColor" d="M5 2h14l-1.5 4H6.5L5 2Zm1.5 6h11l-1 13H7.5l-1-13Z"/></symbol>\
<symbol id="snacks" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="4"><path d="M6 14h36V8h-4l-2-4H12l-2 4H6z"/><path stroke-linecap="round" d="m36 44l2-30H10l2 30z"/></g></symbol>\
<symbol id="household" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3l9 8h-3v9h-4v-6h-4v6H6v-9H3l9-8Z"/></symbol>\
<symbol id="organic" viewBox="0 0 24 24"><path fill="currentColor" d="M0 2.84c1.402 2.71 1.445 5.241 2.977 10.4c1.855 5.341 8.703 5.701 9.21 5.711c.46.726 1.513 1.704 3.926 2.21l.268-1.272c-2.082-.436-2.844-1.239-3.106-1.68l-.005.006c.087-.484 1.523-5.377-1.323-9.352C7.182 3.583 0 2.84 0 2.84m24 .84c-3.898.611-4.293-.92-11.473 3.093a11.879 11.879 0 0 1 2.625 10.05c3.723-1.486 5.166-3.976 5.606-6.466c0 0 1.27-4.716 3.242-6.677"/></symbol>\
<symbol id="fresh" viewBox="0 0 24 24"><path fill="currentColor" d="M20 9a1 1 0 0 1 1 1v1a8 8 0 0 1-8 8H9.4l.8.8a1 1 0 0 1-1.4 1.4l-2.5-2.5a1 1 0 0 1 0-1.4l2.5-2.5a1 1 0 0 1 1.4 1.4L9.4 17H13a6 6 0 0 0 6-6v-1a1 1 0 0 1 1-1Zm-4.8-6.2l2.5 2.5a1 1 0 0 1 0 1.4l-2.5 2.5a1 1 0 1 1-1.4-1.4L14.6 7H11a6 6 0 0 0-6 6v1a1 1 0 1 1-2 0v-1a8 8 0 0 1 8-8h3.6l-.8-.8a1 1 0 0 1 1.4-1.4Z"/></symbol>\
<symbol id="delivery" viewBox="0 0 32 32"><path fill="currentColor" d="m29.92 16.61l-3-7A1 1 0 0 0 26 9h-3V7a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v17a1 1 0 0 0 1 1h2.14a4 4 0 0 0 7.72 0h6.28a4 4 0 0 0 7.72 0H29a1 1 0 0 0 1-1v-7a1 1 0 0 0-.08-.39M23 11h2.34l2.14 5H23ZM9 26a2 2 0 1 1 2-2a2 2 0 0 1-2 2m14 0a2 2 0 1 1 2-2a2 2 0 0 1-2 2Z"/></symbol>\
<symbol id="secure" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l8 3v6c0 5-3.4 8.9-8 10c-4.6-1.1-8-5-8-10V5l8-3Zm-1 13l6-6l-1.4-1.4L11 12.2L8.4 9.6L7 11l4 4Z"/></symbol>\
<symbol id="pin" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></symbol>\
<symbol id="phone" viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24a11.4 11.4 0 0 0 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1a11.4 11.4 0 0 0 .6 3.6a1 1 0 0 1-.24 1Z"/></symbol>\
<symbol id="mail" viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4l-8 5L4 8V6l8 5l8-5Z"/></symbol>\
<symbol id="clock" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 10V7h-2v6h5v-2Z"/></symbol>\
<symbol id="leaf" viewBox="0 0 24 24"><path fill="currentColor" d="M17 8C8 10 5.9 16.2 3.8 21.6l1.9.7l.5-1.3C7 20.3 8 20 10 20c8 0 10-7 10-13c0-1-.1-2-.3-3C18 5 13 5 11 7c-2 2-2 4-1 6Z"/></symbol>\
<symbol id="meat" viewBox="0 0 24 24"><path fill="currentColor" d="M20.9 3.1a4 4 0 0 0-5.66 0l-1.3 1.3a4 4 0 0 0-1.03 3.86l.28 1.03l-5.86 5.86a3 3 0 1 0-2.64 5.09a3 3 0 1 0 5.09-2.64l5.86-5.86l1.03.28a4 4 0 0 0 3.86-1.03l1.3-1.3a4 4 0 0 0 0-5.66ZM6.4 20.2a1 1 0 1 1 .2-1.98a1 1 0 0 1-.2 1.98Z"/></symbol>';

  /* ---------- Marka logosu ---------- */
  var LOGO = '<a href="index.html" class="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4 text-secondary">' +
    '<span class="ys-logo-badge"><svg width="22" height="22"><use xlink:href="#leaf"></use></svg></span>' +
    '<span>Yeşil<span class="text-primary">Sepet</span></span></a>';

  /* ---------- Menü verisi ----------
     Menü sadeleştirildi: kurumsal sayfalar tek "Kurumsal" açılır
     menüsünde toplandı; böylece üst menü taşmaz. */
  var NAV = [
    { key: "home",     label: "Ana Sayfa",      href: "index.html" },
    { key: "urunler",  label: "Ürünlerimiz",    href: "urunler.html", sub: [
        { label: "Meyve & Sebze",      href: "urunler.html?cat=meyve-sebze" },
        { label: "Süt & Kahvaltılık",  href: "urunler.html?cat=sut-kahvalti" },
        { label: "Fırın & Ekmek",      href: "urunler.html?cat=firin" },
        { label: "Tüm Ürünler",        href: "urunler.html" }
      ] },
    { key: "birimler", label: "Birimlerimiz",   href: "birimlerimiz.html", sub: [
        { label: "Online Sipariş Birimi", href: "birimlerimiz.html#online" },
        { label: "Mağazalarımız",         href: "birimlerimiz.html#magaza" },
        { label: "Toptan Satış Birimi",   href: "birimlerimiz.html#toptan" }
      ] },
    { key: "tarifler", label: "Tarifler", href: "tarifler.html", badge: "Yeni" },
    { key: "duyurular",label: "Duyurular",      href: "duyurular.html" },
    { key: "kurumsal", label: "Kurumsal",       href: "hakkimizda.html", sub: [
        { label: "Hakkımızda",      href: "hakkimizda.html",    key: "hakkimizda" },
        { label: "Misyon & Vizyon", href: "misyon-vizyon.html", key: "misyon" },
        { label: "Rakamlarla",      href: "rakamlarla.html",    key: "rakamlar" }
      ] },
    { key: "iletisim", label: "İletişim",       href: "iletisim.html" }
  ];

  function navItem(item, active) {
    var badge = item.badge ? ' <span class="badge bg-danger rounded-pill fs-7 align-middle">' + item.badge + "</span>" : "";
    if (item.sub) {
      // Açılır menüde: öğenin kendisi ya da alt öğelerinden biri aktifse vurgula
      var subActive = item.sub.some(function (s) { return s.key && s.key === active; });
      var is = (item.key === active || subActive) ? " active" : "";
      var subs = item.sub.map(function (s) {
        var sa = (s.key && s.key === active) ? " active" : "";
        return '<li><a class="dropdown-item' + sa + '" href="' + s.href + '">' + s.label + "</a></li>";
      }).join("");
      return '<li class="nav-item dropdown' + is + '">' +
        '<a class="nav-link dropdown-toggle" href="' + item.href + '" role="button" data-bs-toggle="dropdown" aria-expanded="false">' +
          item.label + "</a>" +
        '<ul class="dropdown-menu border-0 shadow rounded-3 p-2">' + subs + "</ul></li>";
    }
    var isTop = item.key === active ? " active" : "";
    return '<li class="nav-item' + isTop + '"><a class="nav-link" href="' + item.href + '">' + item.label + badge + "</a></li>";
  }

  function headerHTML(active) {
    return '' +
    // ince üst bar — solda iletişim, sağda bağlantılar (dengeli düzen)
    '<div class="ys-topbar py-2">' +
      '<div class="container-lg d-flex flex-wrap justify-content-center justify-content-md-between align-items-center gap-2 gap-md-3">' +
        '<div class="d-flex flex-wrap align-items-center justify-content-center gap-2 gap-md-3">' +
          '<span class="d-inline-flex align-items-center gap-2"><svg width="16" height="16"><use xlink:href="#delivery"></use></svg> 200₺ ve üzeri siparişlerde <strong>ücretsiz teslimat</strong></span>' +
          '<a href="iletisim.html" class="ys-tb-link d-none d-md-inline-flex align-items-center gap-1"><svg width="15" height="15"><use xlink:href="#phone"></use></svg> +90 262 123 45 67</a>' +
        "</div>" +
        '<div class="d-none d-md-flex align-items-center gap-3">' +
          '<a href="mailto:destek@yesilsepet.com" class="ys-tb-link d-inline-flex align-items-center gap-1"><svg width="15" height="15"><use xlink:href="#mail"></use></svg> destek@yesilsepet.com</a>' +
          '<span class="sep">|</span>' +
          '<a href="rakamlarla.html" class="ys-tb-link">Rakamlarla</a>' +
          '<span class="sep">|</span>' +
          '<span id="ys-auth-slot" class="d-inline-flex align-items-center gap-2"></span>' +
        "</div>" +
      "</div>" +
    "</div>" +
    '<header class="ys-header sticky-top bg-white">' +
      // üst bar
      '<div class="container-lg">' +
        '<div class="row align-items-center py-3 gy-3">' +
          '<div class="col-6 col-lg-3">' + LOGO + "</div>" +
          '<div class="col-12 col-lg-6 order-3 order-lg-2">' +
            '<form class="ys-search d-flex bg-light rounded-pill p-1" role="search" onsubmit="return YSChrome.search(event)">' +
              '<input id="ys-search-input" type="search" aria-label="Ürün ara" class="form-control border-0 bg-transparent rounded-pill" placeholder="20.000’den fazla üründe ara...">' +
              '<button class="btn btn-primary rounded-circle d-flex align-items-center justify-content-center" type="submit" aria-label="Ara" style="width:42px;height:42px">' +
                '<svg width="20" height="20"><use xlink:href="#search"></use></svg></button>' +
            "</form>" +
          "</div>" +
          '<div class="col-6 col-lg-3 order-2 order-lg-3 text-end">' +
            '<ul class="list-unstyled d-flex gap-2 justify-content-end align-items-center m-0">' +
              '<li><a href="giris.html" class="btn btn-light rounded-circle p-2" title="Yönetim Girişi"><svg width="22" height="22"><use xlink:href="#user"></use></svg></a></li>' +
              '<li><a href="favoriler.html" class="btn btn-light rounded-circle p-2 position-relative" title="Favorilerim"><svg width="22" height="22"><use xlink:href="#heart"></use></svg>' +
                '<span id="ys-fav-badge" class="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">0</span></a></li>' +
              '<li><a href="sepet.html" class="btn btn-primary rounded-pill px-3 position-relative d-inline-flex align-items-center gap-2" title="Sepetim">' +
                '<svg width="22" height="22"><use xlink:href="#shopping-bag"></use></svg>' +
                '<span class="d-none d-sm-inline">Sepet</span>' +
                '<span id="ys-cart-badge" class="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">0</span></a></li>' +
            "</ul>" +
          "</div>" +
        "</div>" +
      "</div>" +
      // alt menü
      '<nav class="navbar navbar-expand-lg border-top">' +
        '<div class="container-lg">' +
          '<button class="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#ysNav">' +
            '<svg width="24" height="24"><use xlink:href="#menu"></use></svg></button>' +
          '<div class="collapse navbar-collapse" id="ysNav">' +
            '<ul class="navbar-nav mx-auto text-uppercase fw-semibold">' +
              NAV.map(function (i) { return navItem(i, active); }).join("") +
            "</ul>" +
          "</div>" +
        "</div>" +
      "</nav>" +
    "</header>";
  }

  function footerHTML() {
    return '' +
    '<footer class="ys-footer bg-secondary text-light pt-5">' +
      '<div class="container-lg">' +
        '<div class="row gy-4 pb-4">' +
          '<div class="col-lg-4 col-md-6">' +
            '<h4 class="d-flex align-items-center gap-2 mb-3"><span class="ys-logo-badge"><svg width="20" height="20"><use xlink:href="#leaf"></use></svg></span> Yeşil Sepet</h4>' +
            '<p class="text-light-emphasis">Topraktan sofraya en taze ve organik ürünleri, yerel üreticilerden sizlere ulaştıran online organik marketiniz. 2026’dan beri sağlıklı yaşamın yanında.</p>' +
            '<ul class="list-unstyled d-flex gap-2 mt-3">' +
              '<li><a href="https://www.facebook.com/yesilsepetorganik" target="_blank" rel="noopener" title="Facebook: /yesilsepetorganik" aria-label="Facebook" class="btn btn-outline-light rounded-circle p-2"><svg width="16" height="16"><use xlink:href="#facebook"></use></svg></a></li>' +
              '<li><a href="https://x.com/yesilsepetorg" target="_blank" rel="noopener" title="X (Twitter): @yesilsepetorg" aria-label="X (Twitter)" class="btn btn-outline-light rounded-circle p-2"><svg width="16" height="16"><use xlink:href="#twitter"></use></svg></a></li>' +
              '<li><a href="https://www.instagram.com/yesilsepetorganik" target="_blank" rel="noopener" title="Instagram: @yesilsepetorganik" aria-label="Instagram" class="btn btn-outline-light rounded-circle p-2"><svg width="16" height="16"><use xlink:href="#instagram"></use></svg></a></li>' +
              '<li><a href="https://www.youtube.com/@yesilsepetorganik" target="_blank" rel="noopener" title="YouTube: @yesilsepetorganik" aria-label="YouTube" class="btn btn-outline-light rounded-circle p-2"><svg width="16" height="16"><use xlink:href="#youtube"></use></svg></a></li>' +
            "</ul>" +
          "</div>" +
          '<div class="col-lg-2 col-md-6 col-6">' +
            '<h6 class="text-uppercase mb-3">Kurumsal</h6>' +
            '<ul class="list-unstyled ys-foot-links">' +
              '<li><a href="hakkimizda.html">Hakkımızda</a></li>' +
              '<li><a href="misyon-vizyon.html">Misyon & Vizyon</a></li>' +
              '<li><a href="birimlerimiz.html">Birimlerimiz</a></li>' +
              '<li><a href="rakamlarla.html">Rakamlarla</a></li>' +
            "</ul>" +
          "</div>" +
          '<div class="col-lg-2 col-md-6 col-6">' +
            '<h6 class="text-uppercase mb-3">Alışveriş</h6>' +
            '<ul class="list-unstyled ys-foot-links">' +
              '<li><a href="urunler.html">Tüm Ürünler</a></li>' +
              '<li><a href="tarifler.html">Tarifler</a></li>' +
              '<li><a href="duyurular.html">Kampanyalar</a></li>' +
              '<li><a href="favoriler.html">Favorilerim</a></li>' +
              '<li><a href="sepet.html">Sepetim</a></li>' +
            "</ul>" +
          "</div>" +
          '<div class="col-lg-4 col-md-6">' +
            '<h6 class="text-uppercase mb-3">İletişim</h6>' +
            '<ul class="list-unstyled ys-foot-contact">' +
              '<li class="d-flex gap-2 mb-2"><svg width="20" height="20"><use xlink:href="#pin"></use></svg> Umuttepe Mah. Organik Cad. No:12, Kabaoğlu, 41001 İzmit / Kocaeli</li>' +
              '<li class="d-flex gap-2 mb-2"><svg width="20" height="20"><use xlink:href="#phone"></use></svg> +90 262 123 45 67</li>' +
              '<li class="d-flex gap-2 mb-2"><svg width="20" height="20"><use xlink:href="#mail"></use></svg> destek@yesilsepet.com</li>' +
              '<li class="d-flex gap-2"><svg width="20" height="20"><use xlink:href="#clock"></use></svg> Her gün 08:00 - 22:00</li>' +
            "</ul>" +
            '<div class="ys-foot-map mt-3"><iframe src="https://www.google.com/maps?q=40.8228311,29.930956&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Yeşil Sepet Konum Haritası"></iframe></div>' +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="ys-footer-bottom py-3 mt-2">' +
        '<div class="container-lg d-flex flex-wrap justify-content-between gap-2">' +
          '<p class="m-0 text-light-emphasis">© 2026 Yeşil Sepet. Tüm hakları saklıdır.</p>' +
          '<p class="m-0 text-light-emphasis">Tasarım: <strong class="text-light">İnci Gören</strong> &middot; Öğr. No: <strong class="text-light">241307070</strong> &middot; TBL303 Web Tasarımı</p>' +
        "</div>" +
      "</div>" +
    "</footer>";
  }

  var YSChrome = {
    search: function (e) {
      e.preventDefault();
      var q = (document.getElementById("ys-search-input") || {}).value || "";
      w.location.href = "urunler.html?q=" + encodeURIComponent(q.trim());
      return false;
    },
    updateCart: function () {
      var b = document.getElementById("ys-cart-badge");
      if (b && w.Store) b.textContent = Store.cartCount();
    },
    updateFav: function () {
      var b = document.getElementById("ys-fav-badge");
      if (b && w.Store) {
        var n = Store.favCount();
        b.textContent = n;
        b.style.display = n > 0 ? "" : "none";
      }
    },
    /* Üst bardaki giriş durumunu güncelle (giriş/çıkış, rol) */
    updateAuth: function () {
      var slot = document.getElementById("ys-auth-slot");
      if (!slot || !w.Store || !Store.auth) return;
      if (Store.auth.isLoggedIn()) {
        var name = Store.esc(Store.auth.displayName());
        var panel = Store.auth.isAdmin()
          ? '<a href="admin.html" class="ys-tb-link">Panel</a><span class="sep">|</span>'
          : "";
        slot.innerHTML =
          '<span class="d-inline-flex align-items-center gap-1"><svg width="14" height="14"><use xlink:href="#user"></use></svg> ' + name + "</span>" +
          '<span class="sep">|</span>' + panel +
          '<a href="#" id="ys-logout" class="ys-tb-link">Çıkış</a>';
        var lo = document.getElementById("ys-logout");
        if (lo) lo.addEventListener("click", function (e) {
          e.preventDefault(); Store.auth.logout(); w.location.href = "index.html";
        });
      } else {
        slot.innerHTML = '<a href="giris.html" class="ys-tb-link d-inline-flex align-items-center gap-1"><svg width="14" height="14"><use xlink:href="#user"></use></svg> Yönetim Girişi</a>';
      }
    },
    render: function () {
      var active = document.body.getAttribute("data-page") || "";
      document.body.insertAdjacentHTML("afterbegin", SPRITE);
      var h = document.getElementById("site-header");
      var f = document.getElementById("site-footer");
      if (h) h.innerHTML = headerHTML(active);
      if (f) f.innerHTML = footerHTML();
      this.updateCart();
      this.updateFav();
      this.updateAuth();
      w.addEventListener("ys:cart-changed", this.updateCart);
      w.addEventListener("ys:fav-changed", this.updateFav);
      if (w.Store) { Store.bindCartButtons(document); Store.bindFavButtons(document); }
      this.initNavHover();
      this.initReveal();
    },

    /* Masaüstünde açılır menüler fareyle üzerine gelince açılır (CSS);
       başlığın kendisine tıklanınca doğrudan ilgili sayfaya gidilir.
       Böylece alt sayfalara tek tıklamayla ulaşılır. Mobilde dokunarak açılır. */
    initNavHover: function () {
      var desktop = w.matchMedia("(min-width: 992px)");
      document.querySelectorAll(".ys-header .nav-item.dropdown > .dropdown-toggle").forEach(function (t) {
        t.addEventListener("click", function (e) {
          if (!desktop.matches) return;
          e.preventDefault(); e.stopPropagation();
          w.location.href = t.getAttribute("href");
        });
      });
    },

    /* Kaydırınca beliren animasyon (dinamik içerikte de çalışır) */
    initReveal: function () {
      if (!("IntersectionObserver" in w)) return;
      var SEL = ".product-item,.ys-ann-card,.ys-recipe-card,.ys-stat,.ys-feature-card";
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("ys-in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      function tag() {
        document.querySelectorAll(SEL).forEach(function (el) {
          if (!el.classList.contains("ys-reveal")) { el.classList.add("ys-reveal"); io.observe(el); }
        });
      }
      tag();
      var scheduled = false;
      var mo = new MutationObserver(function () {
        if (scheduled) return; scheduled = true;
        requestAnimationFrame(function () { scheduled = false; tag(); });
      });
      try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    }
  };

  w.YSChrome = YSChrome;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { YSChrome.render(); });
  } else { YSChrome.render(); }
})(window);

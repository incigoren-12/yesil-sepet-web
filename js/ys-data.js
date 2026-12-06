/* =====================================================================
   YEŞİL SEPET - Varsayılan içerik (seed data)
   ---------------------------------------------------------------------
   Bu dosya sitenin "arka yüz" içeriğini tutar: ürünler, duyurular,
   kategoriler, tarifler ve istatistikler. Admin panel bu verileri
   localStorage üzerinden düzenler (sunucu kodu yoktur).
   NOT: Görseller, şablondaki gerçek yiyecek fotoğraflarına göre
   eşleştirilmiştir. Detay görseli de aynı gerçek fotoğraftır.
   ===================================================================== */
window.YS_SEED = {

  /* ---- Kategoriler ---- */
  categories: [
    { id: "meyve-sebze",  name: "Meyve & Sebze",       icon: "fruits",    thumb: "images/category-thumb-1.jpg" },
    { id: "sut-kahvalti", name: "Süt & Kahvaltılık",   icon: "dairy",     thumb: "images/category-thumb-7.jpg" },
    { id: "firin",        name: "Fırın & Ekmek",       icon: "bakery",    thumb: "images/category-thumb-2.jpg" },
    { id: "temel-gida",   name: "Temel Gıda",          icon: "pasta",     thumb: "images/category-thumb-4.jpg" },
    { id: "icecek",       name: "Doğal İçecekler",     icon: "beverages", thumb: "images/category-thumb-3.jpg" },
    { id: "et-tavuk-balik", name: "Et, Tavuk & Balık", icon: "meat",      thumb: "images/category-thumb-5.jpg" },
    { id: "atistirmalik", name: "Sağlıklı Atıştırmalık", icon: "snacks",  thumb: "images/category-thumb-6.jpg" }
  ],

  /* ---- Ürünler (12) - her biri gerçek bir yiyecek görseliyle ---- */
  products: [
    {
      id: "p1", name: "Organik Kırmızı Elma", category: "meyve-sebze",
      price: 34.90, oldPrice: 42.00, unit: "kg", rating: 4.5, reviews: 212, stock: 120,
      image: "images/category-thumb-1.jpg",
      tags: ["organik", "yerel", "vegan"], carbon: 1,
      desc: "Isparta'nın yüksek rakımlı bahçelerinden toplanan, ilaçsız üretilmiş organik kırmızı elma. Tatlı ve suludur; günlük tüketim ve tatlılar için idealdir."
    },
    {
      id: "p2", name: "Köy Yumurtası (15'li)", category: "sut-kahvalti",
      price: 89.00, oldPrice: 99.00, unit: "paket", rating: 5, reviews: 98, stock: 60,
      image: "images/category-thumb-7.jpg",
      tags: ["yerel", "serbest-gezen"], carbon: 2,
      desc: "Serbest dolaşan tavuklardan, günlük toplanan gezen köy yumurtası. Omega bakımından zengin, kahvaltının vazgeçilmezi."
    },
    {
      id: "p3", name: "Tam Buğday Köy Ekmeği", category: "firin",
      price: 27.50, oldPrice: 0, unit: "adet", rating: 4, reviews: 141, stock: 40,
      image: "images/product-thumb-17.png",
      tags: ["yerel", "katkısız"], carbon: 2,
      desc: "Ekşi maya ile taş fırında pişen, katkı maddesi içermeyen tam buğday ekmeği. Lifli ve uzun süre taze kalır."
    },
    {
      id: "p4", name: "Organik Domates", category: "meyve-sebze",
      price: 29.90, oldPrice: 0, unit: "kg", rating: 4, reviews: 63, stock: 150,
      image: "images/product-thumb-29.png",
      tags: ["organik", "yerel", "vegan", "glutensiz"], carbon: 1,
      desc: "Toprakta, güneşte yetişen kokulu organik domates. Salata, sos ve yemekler için tam kıvamında."
    },
    {
      id: "p5", name: "Taze Sıkılmış Portakal Suyu", category: "icecek",
      price: 44.90, oldPrice: 0, unit: "litre", rating: 4.5, reviews: 54, stock: 35,
      image: "images/ys-portakal-suyu.jpg",
      tags: ["katkısız", "vegan"], carbon: 2,
      desc: "Şeker ve koruyucu eklenmeden, günlük sıkılan %100 doğal portakal suyu. C vitamini deposu."
    },
    {
      id: "p6", name: "Taze Brokoli", category: "meyve-sebze",
      price: 44.90, oldPrice: 52.00, unit: "adet", rating: 4.5, reviews: 94, stock: 85,
      image: "images/product-thumb-5.png",
      tags: ["organik", "yerel", "vegan", "glutensiz"], carbon: 1,
      desc: "C vitamini ve lif deposu taze organik brokoli. Buharda, fırında ve sotelerde ideal; bağışıklık dostu."
    },
    {
      id: "p7", name: "Taze Organik Marul", category: "meyve-sebze",
      price: 19.90, oldPrice: 0, unit: "adet", rating: 4, reviews: 44, stock: 90,
      image: "images/product-thumb-16.png",
      tags: ["organik", "yerel", "vegan", "glutensiz"], carbon: 1,
      desc: "Taze toplanmış, gevrek organik marul. Salataların ve sağlıklı sandviçlerin temeli."
    },
    {
      id: "p8", name: "Süzme Köy Yoğurdu (1 kg)", category: "sut-kahvalti",
      price: 74.00, oldPrice: 82.00, unit: "kg", rating: 4.5, reviews: 129, stock: 55,
      image: "images/product-thumb-10.png",
      tags: ["yerel", "katkısız"], carbon: 2,
      desc: "Tam yağlı köy sütünden mayalanan kaymaklı süzme yoğurt. Probiyotik açısından zengindir."
    },
    {
      id: "p9", name: "Soğuk Sıkım Zeytinyağı (1 L)", category: "temel-gida",
      price: 189.00, oldPrice: 215.00, unit: "şişe", rating: 5, reviews: 210, stock: 48,
      image: "images/category-thumb-4.jpg",
      tags: ["organik", "yerel", "vegan"], carbon: 2,
      desc: "Erken hasat, soğuk sıkım natürel sızma zeytinyağı. Düşük asit oranı, yoğun aroma."
    },
    {
      id: "p10", name: "Taze Mantar (500 g)", category: "meyve-sebze",
      price: 39.90, oldPrice: 45.00, unit: "paket", rating: 4.5, reviews: 72, stock: 70,
      image: "images/product-thumb-15.png",
      tags: ["organik", "vegan", "glutensiz"], carbon: 1,
      desc: "Taze kültür mantarı. Sote, omlet ve fırın yemekleri için ideal; düşük kalorili protein kaynağı."
    },
    {
      id: "p11", name: "Taze Kaşar Peyniri (400 g)", category: "sut-kahvalti",
      price: 149.00, oldPrice: 169.00, unit: "paket", rating: 5, reviews: 156, stock: 65,
      image: "images/product-thumb-3.png",
      tags: ["yerel", "katkısız"], carbon: 2,
      desc: "Tam yağlı sütten üretilen taze kaşar peyniri. Kahvaltıda, tostta ve fırın yemeklerinde lezzet katar."
    },
    {
      id: "p12", name: "Fındıklı Çikolata Topları (Organik)", category: "atistirmalik",
      price: 119.00, oldPrice: 139.00, unit: "kutu", rating: 5, reviews: 176, stock: 90,
      image: "images/product-thumb-22.png",
      tags: ["organik", "katkısız"], carbon: 2,
      desc: "Organik kakao ve bütün fındıkla hazırlanan çikolata topları. Misafir ağırlamanın ve küçük ödüllerin tatlı kaçamağı."
    },
    {
      id: "p13", name: "Dana Kıyma (500 g)", category: "et-tavuk-balik",
      price: 189.00, oldPrice: 210.00, unit: "paket", rating: 4.5, reviews: 88, stock: 40,
      image: "images/ys-dana-kiyma.jpg",
      tags: ["yerel", "taze"], carbon: 3,
      desc: "Yerel çiftliklerden, günlük çekilen taze dana kıyma. Köfte, sulu yemek ve fırın tarifleri için ideal; katkısız ve hormonsuzdur."
    },
    {
      id: "p14", name: "Serbest Gezen Tavuk (1 kg)", category: "et-tavuk-balik",
      price: 139.00, oldPrice: 0, unit: "kg", rating: 4.5, reviews: 64, stock: 35,
      image: "images/ys-tavuk.jpg",
      tags: ["yerel", "serbest-gezen"], carbon: 3,
      desc: "Doğal ortamda, serbest dolaşan tavuklardan. Fırın, ızgara ve yahni tarifleri için lezzetli ve besleyici."
    },
    {
      id: "p15", name: "Taze Karadeniz Hamsisi (1 kg)", category: "et-tavuk-balik",
      price: 99.00, oldPrice: 120.00, unit: "kg", rating: 5, reviews: 51, stock: 30,
      image: "images/ys-hamsi.jpg",
      tags: ["yerel", "taze"], carbon: 2,
      desc: "Karadeniz'in soğuk sularından günlük avlanan taze hamsi. Tava, buğulama ve pilavlık tarifler için birebir."
    },
    {
      id: "p16", name: "Taze Kırmızı & Yeşil Biber (kg)", category: "meyve-sebze",
      price: 32.90, oldPrice: 0, unit: "kg", rating: 4, reviews: 47, stock: 120,
      image: "images/product-thumb-4.png",
      tags: ["organik", "yerel", "vegan", "glutensiz"], carbon: 1,
      desc: "Güneşte yetişen taze çarliston ve kırmızı biber. Közleme, dolma ve sote için tam kıvamında."
    },
    {
      id: "p17", name: "Taze Maydanoz & Nane Demeti", category: "meyve-sebze",
      price: 14.90, oldPrice: 0, unit: "demet", rating: 4.5, reviews: 39, stock: 140,
      image: "images/category-thumb-6.jpg",
      tags: ["organik", "yerel", "vegan", "glutensiz"], carbon: 1,
      desc: "Günlük toplanan taze maydanoz ve nane. Salata, köfte ve zeytinyağlı yemeklere taze aroma katar."
    },
    {
      id: "p18", name: "Antep Fıstığı & İç Ceviz (250 g)", category: "atistirmalik",
      price: 159.00, oldPrice: 179.00, unit: "paket", rating: 5, reviews: 73, stock: 60,
      image: "images/product-thumb-25.png",
      tags: ["yerel", "katkısız"], carbon: 2,
      desc: "Doğal Antep fıstığı ve iç ceviz karışımı. Tatlı, pilav ve atıştırmalıkların vazgeçilmezi; sağlıklı yağ kaynağı."
    },
    {
      id: "p19", name: "Köy Eriştesi (500 g)", category: "temel-gida",
      price: 49.90, oldPrice: 0, unit: "paket", rating: 4.5, reviews: 58, stock: 70,
      image: "images/ys-eriste.jpg",
      tags: ["yerel", "katkısız"], carbon: 2,
      desc: "El açması, yumurtalı köy eriştesi. Tereyağı ve kaşarla fırında ya da haşlama olarak enfes."
    }
  ],

  /* ---- Duyurular / Kampanyalar / Fırsatlar (en az 5) ---- */
  announcements: [
    {
      id: "a1", type: "kampanya", date: "2026-10-01",
      title: "Ekim Ayına Özel: Tüm Organik Meyvelerde %20 İndirim",
      image: "images/banner-ad-1.jpg",
      summary: "Ekim boyunca organik meyve kategorisinde geçerli büyük indirim fırsatı.",
      body: "Sonbaharın bereketini Yeşil Sepet'te yaşayın! Ekim ayı boyunca tüm organik meyvelerde %20 indirim sizleri bekliyor. Kampanya stoklarla sınırlıdır ve diğer indirimlerle birleştirilemez. Online siparişlerde 200 TL ve üzeri alışverişte kargo ücretsizdir.",
      attachments: [
        { name: "ekim-kampanya-kosullari.pdf", type: "pdf" },
        { name: "indirimli-urun-listesi.docx", type: "word" }
      ]
    },
    {
      id: "a2", type: "duyuru", date: "2026-09-28",
      title: "Yeni Şubemiz İzmit'te Açıldı",
      image: "images/banner-ad-2.jpg",
      summary: "3. mağazamız İzmit merkezde hizmete girdi.",
      body: "Müşterilerimizin yoğun talebi üzerine 3. mağazamızı İzmit merkezde açtık. Açılışa özel ilk hafta tüm ürünlerde %10 indirim uygulanacaktır. Yeni şubemizde taze reyon, fırın ve organik şarküteri bölümlerimizle sizleri bekliyoruz.",
      attachments: [ { name: "acilis-davetiyesi.pdf", type: "pdf" } ]
    },
    {
      id: "a3", type: "firsat", date: "2026-09-20",
      title: "Haftanın Fırsatı: Soğuk Sıkım Zeytinyağında Özel Fiyat",
      image: "images/banner-ad-3.jpg",
      summary: "Erken hasat zeytinyağında sınırlı sayıda özel fiyat.",
      body: "Erken hasat natürel sızma zeytinyağımız bu haftaya özel indirimli fiyatla. Sınırlı sayıda üretilen bu partiden kaçırmayın. Ürün detay sayfasından inceleyebilir, sepetinize ekleyebilirsiniz.",
      attachments: []
    },
    {
      id: "a4", type: "duyuru", date: "2026-09-10",
      title: "Abonelik Kutusu Hizmetimiz Başladı",
      image: "images/banner-newsletter.jpg",
      summary: "Haftalık organik kutular artık kapınızda.",
      body: "Artık haftalık organik ürün kutunuzu kendiniz oluşturabilir, düzenli teslimat alabilirsiniz. Mevsiminde meyve, sebze ve kahvaltılıkları seçin; her hafta tazeleri kapınıza gelsin. Detaylar için Birimlerimiz > Online Sipariş sayfasını ziyaret edin.",
      attachments: [ { name: "abonelik-rehberi.pdf", type: "pdf" } ]
    },
    {
      id: "a5", type: "kampanya", date: "2026-08-30",
      title: "Sıfır Atık Günü: Kendi Kabını Getir, %5 İndirim Kazan",
      image: "images/banner-ad-1.jpg",
      summary: "Çevre dostu alışverişe destek kampanyası.",
      body: "Sürdürülebilirlik vizyonumuz kapsamında, mağazalarımıza kendi kabını getiren müşterilerimize bakliyat ve kuruyemiş reyonunda %5 ek indirim uygulanmaktadır. Birlikte daha az plastik, daha yeşil bir gelecek!",
      attachments: [ { name: "sifir-atik-brosuru.docx", type: "word" } ]
    },
    {
      id: "a6", type: "firsat", date: "2026-08-15",
      title: "Öğrencilere Özel Kahvaltılık Paketi",
      image: "images/banner-ad-2.jpg",
      summary: "Öğrenci kartıyla kahvaltılık pakette avantajlı fiyat.",
      body: "Geçerli öğrenci kimliği ile kahvaltılık paketimizde özel fiyat sizi bekliyor. Yumurta, ekmek, kaşar ve yoğurttan oluşan paket, sağlıklı bir güne başlamanın en ekonomik yolu.",
      attachments: []
    }
  ],

  /* ---- Tarifler (Yenilikçi özellik: Türkiye'nin 7 bölgesinden birer yemek,
         malzemeleri organik ürünlerimizle tek tıkla sepete) ---- */
  recipes: [
    {
      id: "r1", region: "Marmara", name: "İnegöl Köfte", image: "images/category-thumb-5.jpg",
      servings: 4, time: "30 dk",
      items: [ { id: "p13", qty: 1 }, { id: "p3", qty: 1 }, { id: "p16", qty: 1 }, { id: "p4", qty: 1 } ],
      steps: ["Kıymayı rendelenmiş soğan ve ekmek içiyle uzun uzun yoğurun.", "Avuç içinde ince uzun köfte şekli verin.", "Izgarada her iki tarafını pişirin.", "Közlenmiş biber ve domatesle sıcak servis edin."]
    },
    {
      id: "r2", region: "Ege", name: "Zeytinyağlı Ege Usulü Mantar", image: "images/product-thumb-15.png",
      servings: 3, time: "25 dk",
      items: [ { id: "p10", qty: 1 }, { id: "p9", qty: 1 }, { id: "p16", qty: 1 }, { id: "p17", qty: 1 } ],
      steps: ["Mantar ve biberi iri doğrayın.", "Zeytinyağında hafifçe kavurun.", "Kısık ateşte suyunu çekene kadar pişirin.", "Bol maydanozla ılık ya da soğuk servis edin."]
    },
    {
      id: "r3", region: "Akdeniz", name: "Akdeniz Çoban Salatası", image: "images/sample-image.jpg",
      servings: 4, time: "15 dk",
      items: [ { id: "p7", qty: 1 }, { id: "p4", qty: 1 }, { id: "p9", qty: 1 }, { id: "p17", qty: 1 } ],
      steps: ["Marul, domates ve biberi küçük doğrayın.", "Maydanoz ve naneyi ince kıyın.", "Zeytinyağı ve limonla harmanlayın.", "Soğuk olarak servis edin."]
    },
    {
      id: "r4", region: "İç Anadolu", name: "Kayseri Usulü Fırın Erişte", image: "images/product-thumb-2.png",
      servings: 4, time: "35 dk",
      items: [ { id: "p19", qty: 1 }, { id: "p11", qty: 1 }, { id: "p2", qty: 1 }, { id: "p8", qty: 1 } ],
      steps: ["Erişteyi haşlayıp süzün.", "Fırın kabına alıp bolca kaşar rendeleyin.", "Çırpılmış yumurta ve yoğurdu üzerine gezdirin.", "Üzeri kızarana kadar fırınlayın."]
    },
    {
      id: "r5", region: "Karadeniz", name: "Karadeniz Hamsi Tava", image: "images/product-thumb-6.png",
      servings: 3, time: "25 dk",
      items: [ { id: "p15", qty: 1 }, { id: "p16", qty: 1 }, { id: "p9", qty: 1 }, { id: "p17", qty: 1 } ],
      steps: ["Hamsileri temizleyip yıkayın.", "Hafifçe mısır ununa bulayın.", "Zeytinyağında her iki yüzünü kızartın.", "Biber ve maydanozla sıcak servis edin."]
    },
    {
      id: "r6", region: "Doğu Anadolu", name: "Van Serpme Kahvaltı Tabağı", image: "images/banner-ad-2.jpg",
      servings: 2, time: "15 dk",
      items: [ { id: "p2", qty: 1 }, { id: "p11", qty: 1 }, { id: "p8", qty: 1 }, { id: "p3", qty: 1 } ],
      steps: ["Yumurtaları haşlayın.", "Kaşar ve süzme yoğurdu tabağa dizin.", "Köy ekmeğini dilimleyin.", "Taze ve bereketli bir Van kahvaltısı hazır!"]
    },
    {
      id: "r7", region: "Güneydoğu Anadolu", name: "Antep Usulü Fıstıklı Fırın Tavuk", image: "images/category-thumb-8.jpg",
      servings: 4, time: "45 dk",
      items: [ { id: "p14", qty: 1 }, { id: "p16", qty: 1 }, { id: "p4", qty: 1 }, { id: "p18", qty: 1 } ],
      steps: ["Tavuğu baharatlarla marine edin.", "Biber ve domatesle fırın kabına dizin.", "Önce yüksek, sonra kısık ateşte fırınlayın.", "Üzerine kıyılmış Antep fıstığı serpip servis edin."]
    }
  ],

  /* ---- Rakamlarla Yeşil Sepet (chart verileri) ---- */
  stats: {
    highlights: [
      { label: "Yerel Üretici", value: 320, icon: "organic" },
      { label: "Ürün Çeşidi", value: 14000, icon: "fruits" },
      { label: "Mutlu Müşteri", value: 52000, icon: "heart" },
      { label: "Mağaza", value: 3, icon: "household" }
    ],
    salesByCategory: [
      { label: "Meyve & Sebze", value: 32 },
      { label: "Süt & Kahvaltı", value: 24 },
      { label: "Fırın", value: 14 },
      { label: "Temel Gıda", value: 16 },
      { label: "İçecek", value: 8 },
      { label: "Atıştırmalık", value: 6 }
    ],
    monthlyOrders: [
      { label: "Nis", value: 1200 }, { label: "May", value: 1450 },
      { label: "Haz", value: 1700 }, { label: "Tem", value: 1620 },
      { label: "Ağu", value: 1890 }, { label: "Eyl", value: 2300 }
    ],
    sustainability: [
      { label: "Organik Ürün Oranı", value: 68 },
      { label: "Yerel Tedarik Oranı", value: 74 },
      { label: "Geri Dönüştürülen Ambalaj", value: 55 }
    ]
  }
};

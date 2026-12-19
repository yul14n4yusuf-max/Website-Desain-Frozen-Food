<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#b5121b">
    <meta name="description" content="FROSTA Frozen Food Store - pilihan frozen food untuk keluarga.">
    <title><?php echo esc_html(wp_get_document_title()); ?></title>
    
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
  
  <div class="topbar">
    <div class="wrap topinner">
      <span>❄️ FROSTA — Beku segarnya, praktis nikmatnya!</span>
      <span>🚚 Antar ke rumah · 📍 Melayani Pangkep dan sekitarnya</span>
    </div>
  </div>

<header class="header">
  <div class="wrap headmain">
    <a class="brand" href="#home" aria-label="FROSTA Frozen Food Store">
      <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/logo-frosta.png'); ?>" alt="FROSTA Frozen Food Store"></a>
    
    <label class="search">🔎 
      <input id="search" placeholder="Cari nugget, sosis, dimsum, seafood..." oninput="renderProducts()">
      <button onclick="document.getElementById('products').scrollIntoView({behavior:'smooth'})">Cari</button>
    </label>

  <div class="headactions">
    <button class="quick-link" onclick="document.getElementById('how').scrollIntoView({behavior:'smooth'})">📍 
      <span class="desktop">Info Toko</span>
    </button>
    
    <button class="quick-link" onclick="openTracking()">⌕ 
      <span class="desktop">Lacak</span>
    </button>
    
    <button class="quick-link admin-link" onclick="openAdmin()">♙ 
      <span class="desktop">Admin</span>
    </button>
    
    <button class="cart-action" onclick="openCart()">🛒 
      <span class="desktop">Keranjang</span> 
      <span class="cartbadge" id="cartCount">0</span>
    </button>
  </div>
  </div>
  
  <div class="nav">
  <div class="wrap navinner">
    <a href="#home">⌂ Beranda</a>
    <a href="#categories">▦ Kategori</a>
    <a href="#products">♧ Semua Produk</a>
    <a href="#promo">★ Promo</a>
    <a href="#how">Cara Belanja</a>
    <a href="#" onclick="openTracking();return false">📦 Lacak Pesanan</a>
  </div>
  </div>
</header>

<main class="wrap">
  <section class="hero" id="home" aria-label="Promosi FROSTA Frozen Food">
    <div class="hero-copy">
      <span class="hero-kicker">FROSTA FROZEN FOOD STORE</span>
      <h1>Stok lezat,<br><em>hidup lebih praktis.</em></h1>
      <p>Aneka frozen food pilihan untuk keluarga dan usaha kuliner. Praktis disimpan, mudah disajikan, nikmat setiap saat.</p>
      <a class="hero-buy" href="#products">Belanja Sekarang <span>→</span></a>
    
    <div class="hero-tagline">Praktis <i>•</i> Lezat <i>•</i> Siap kapan saja</div>
    </div>
 
    <div class="hero-image-credit" aria-hidden="true">Pilihan Frozen Food FROSTA</div>
  </section>

    <div class="promise">
      <article><i>🧊</i>
      <span><b>Produk Beku</b>
        <small>Praktis & mudah disimpan</small>
      </span></article><article><i>⭐</i>
      
      <span><b>Pilihan Berkualitas</b>
        <small>Ragam menu favorit</small>
      </span></article><article><i>🛵</i>
      
      <span><b>Pengantaran Fleksibel</b>
        <small>Antar atau ambil sendiri</small>
      </span>
      </article>
      
      <article><i>💳</i>
        <span><b>Pembayaran Mudah</b>
          <small>Transfer, QRIS, dan COD</small>
        </span>
      </article>
    </div>

  <section id="categories">
    <div class="sectionhead">
      <div>
        <span class="kicker">Belanja berdasarkan kategori</span>
        <h2>Kategori Pilihan</h2>
          <p>Pilih jenis frozen food favoritmu.</p>
      </div>
    </div>
    
    <div class="categories" id="categoryTiles"></div>
  </section>

  <section id="promo">
    <div class="promo">
      <div>
        <strong>🎉 Saatnya isi freezer!</strong>
        <p>Pilih ukuran kemasan sesuai kebutuhan keluarga.</p>
      </div>
      
      <div class="discount">30 PRODUK</div>
    </div>
  </section>

  <section id="products">
    <div class="sectionhead">
      <div>
        <span class="kicker">Katalog FROSTA</span>
        <h2>Semua Produk Frozen Food</h2>
          <p>Harga dan pilihan kemasan dapat dipilih pada setiap produk.</p>
      </div>
    </div>
    
    <div class="filters" id="filters"></div>
    <div class="grid" id="productGrid"></div>
  </section>

  <section class="how" id="how">
       <h2>Belanja mudah dalam 3 langkah</h2>
    <div class="steps">
    <div class="step"><b>01</b>
      <div>
        <strong>Pilih produk & ukuran</strong>
         <p>Pilih ukuran kemasan, lalu tambahkan ke keranjang.</p>
      </div>
    </div>
    
    <div class="step"><b>02</b>
      <div>
        <strong>Isi data pemesanan</strong>
          <p>Masukkan nama, nomor WhatsApp, dan alamat pengiriman.</p>
      </div>
    </div>
    
    <div class="step"><b>03</b>
      <div>
        <strong>Pilih pembayaran</strong>
          <p>Tentukan transfer bank, QRIS, atau COD, lalu buat pesanan.</p>
      </div>
    </div>
    </div>
  </section>

</main>

<footer>
  <div class="wrap foot">
    <b>❄ FROSTA — Frozen Food Store</b>
    <small>Harga pada katalog adalah estimasi contoh dan dapat diperbarui sesuai harga toko.</small>
  </div>
</footer>

<div class="overlay" id="cartOverlay" onclick="if(event.target===this)closeCart()">
  <aside class="drawer">
    <div class="drawerhead">
        <h2>🛒 Keranjang Belanja</h2>
        <button class="close" onclick="closeCart()">×</button>
    </div>

    <div class="drawerbody" id="cartBody"></div>
    <div class="drawerfoot" id="cartFoot"></div>
  </aside>
</div>

<div class="modalback" id="trackingOverlay" onclick="if(event.target===this)closeTracking()">
  <section class="modal">
<div class="modalhead">
  <h2>📦 Lacak Pesanan</h2>
  <button class="close" onclick="closeTracking()">×</button>
</div>

<div class="modalbody">
  <p style="font-size:13px;color:#78838a;margin-top:0">Masukkan nomor pesanan yang tampil setelah checkout untuk melihat status dan detail pesanan.</p><form onsubmit="trackOrder(event)" style="display:flex;gap:8px;flex-wrap:wrap"><input id="trackingNumber" required placeholder="Contoh: FR12345678" style="flex:1;min-width:180px;padding:12px;border:1px solid #eceff1;border-radius:10px;text-transform:uppercase"><button class="btn red" type="submit">Lacak</button></form><div id="trackingResult" style="margin-top:16px"></div><div class="notice">Pelacakan pada versi demo membaca riwayat pesanan di browser yang sama. Status pengiriman belum terhubung ke kurir.</div></div></section></div>
<div class="modalback" id="checkoutOverlay" onclick="if(event.target===this)closeCheckout()">
  <section class="modal">
    <div class="modalhead"><h2>Checkout Pesanan</h2>
      <button class="close" onclick="closeCheckout()">×</button>
    </div>
    <div class="modalbody" id="checkoutBody"></div>
  </section>
</div>
 
    
<div class="modalback" id="adminLoginOverlay" onclick="if(event.target===this)closeAdminLogin()">
  <section class="modal admin-modal">
    <div class="modalhead">
      <h2>🔐 Login Administrator</h2>
      <button class="close" onclick="closeAdminLogin()">×</button>
    </div>
    
    <div class="modalbody">
      <p class="admin-intro">Masuk untuk mengelola pesanan toko FROSTA.</p>
      <form id="adminLoginForm" onsubmit="adminLogin(event)">
        <label class="field">Username<input name="username" autocomplete="username" required placeholder="Username admin"></label>
        <label class="field">Password<input name="password" type="password" autocomplete="current-password" required placeholder="Password"></label>
    
      <div id="adminLoginError" class="admin-error" role="alert"></div>
        <button class="btn red" type="submit" style="width:100%">Masuk ke Dashboard</button>
        </form>
    <div class="notice">
      <b>Akun demo:</b> 
      username <code>admin</code>, 
      password <code>frosta123</code>. Untuk website publik, login ini perlu diganti dengan autentikasi backend yang aman.
    </div>
  </div>
  </section>
</div>

<div class="modalback" id="adminDashboardOverlay" onclick="if(event.target===this)closeAdminDashboard()">
  <section class="modal admin-dashboard">
<div class="modalhead">
<div>
  <h2>Dashboard Admin FROSTA</h2>
  <small class="admin-subtitle">Ringkasan dan pengelolaan pesanan</small>
</div>
  <button class="close" onclick="closeAdminDashboard()">×</button>
</div>
<div class="modalbody">
<div class="admin-toolbar">
  <span id="adminWelcome">Administrator</span>
  <button class="btn outline" onclick="adminLogout()">Keluar</button>
</div>
<div class="admin-stats" id="adminStats"></div>
<div class="admin-orders-head">
  <h3>Daftar Pesanan</h3>
  <button class="btn outline" onclick="renderAdminDashboard()">↻ Perbarui</button>
</div>
<div id="adminOrders" class="admin-orders"></div>
<div class="frosta-admin-chat">
<div class="admin-orders-head">
  <h3>💬 Live Chat Pelanggan</h3>
  <button class="btn outline" onclick="renderAdminChat()">↻ Perbarui chat</button>
</div>
<div class="frosta-admin-chat-layout">
<div id="frostaChatRooms" class="frosta-chat-rooms">
<div class="admin-empty">Belum ada pesan pelanggan.</div>
</div>
<div class="frosta-admin-chat-detail">
  <div id="frostaAdminChatTitle">Pilih percakapan pelanggan</div>
<div id="frostaAdminChatMessages" class="frosta-chat-messages">
  <div class="admin-empty">Pesan pelanggan akan tampil di sini.</div>
</div>
  <form id="frostaAdminChatForm" onsubmit="sendAdminChat(event)">
    <input id="frostaAdminChatInput" placeholder="Tulis balasan sebagai admin..." autocomplete="off" required>
   <button class="btn red" type="submit">Kirim</button>
  </form>
</div>
</div>
  <p class="frosta-chat-note">Admin harus login terlebih dahulu untuk melihat dan membalas pesan. Percakapan versi HTML/PHP ini menggunakan localStorage pada browser yang sama.</p></div><div class="notice">Pesanan dan perubahan status tersimpan di localStorage browser ini. Data belum tersinkron ke perangkat lain.</div></div></section></div>
<div class="frosta-chat-launcher" id="frostaChatLauncher">
    <button type="button" onclick="toggleFrostaChat()" aria-label="Buka live chat">💬 Konsultasi FROSTA</button>
</div>

<section class="frosta-chat-widget" id="frostaChatWidget" aria-label="Live Chat FROSTA" aria-hidden="true">
  <header>
     <div>
       <b>💬 Konsultasi FROSTA</b>
       <small>Admin toko siap membantu</small>
     </div>
       <button type="button" onclick="toggleFrostaChat()" aria-label="Tutup chat">×</button>
  </header>
   <div id="frostaCustomerMessages" class="frosta-customer-messages">
      <div class="frosta-chat-bubble admin">Halo! 👋 Selamat datang di FROSTA. Ada yang ingin ditanyakan sebelum membeli?</div>
   </div>
     <form id="frostaCustomerChatForm" onsubmit="sendCustomerChat(event)">
       <input id="frostaCustomerChatInput" placeholder="Tulis pertanyaan..." autocomplete="off" required>
        <button type="submit" aria-label="Kirim pesan">➤</button>
     </form><a class="frosta-wa-direct" href="https://wa.me/6285255568001" target="_blank" rel="noopener noreferrer">☎ Hubungi penjual melalui WhatsApp</a>
</section>
<?php wp_footer(); ?>

</body>

</html>

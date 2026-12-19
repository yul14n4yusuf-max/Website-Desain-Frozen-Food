

const CATEGORIES = ["Semua", ...new Set(PRODUCTS.map((product) => product.category))];
const CATEGORY_EMOJI = {
    "Ayam & Olahan": "🍗",
    "Seafood": "🦐",
    "Daging & Bakso": "🍡",
    "Dimsum & Siap Saji": "🥟",
    "Camilan Beku": "🥐",
    "Makanan Nusantara": "🍽️"
};




/* ===== cart.js ===== */
// Fungsi tambah, tampilkan, dan ubah isi keranjang.
function addToCart(id){const p=PRODUCTS.find(x=>x.id===id),idx=+document.getElementById(`variant-${id}`).value,v=p.variants[idx],key=`${id}-${idx}`;const line=cart.find(x=>x.key===key);if(line)line.qty++;else cart.push({key,id,variant:idx,qty:1});saveCart();toast(`${p.name} ditambahkan ke keranjang`)}

function lineData(x){const p=PRODUCTS.find(p=>p.id===x.id),v=p.variants[x.variant];return {p,v,total:v.price*x.qty}}
function cartTotal(){return cart.reduce((s,x)=>s+lineData(x).total,0)}
function openCart(){document.getElementById('cartOverlay').classList.add('show');renderCart()}
function closeCart(){document.getElementById('cartOverlay').classList.remove('show')}
function renderCart(){const body=document.getElementById('cartBody'),foot=document.getElementById('cartFoot');if(!cart.length){body.innerHTML='<div class="empty"><div style="font-size:42px">🧺</div><h3>Keranjang masih kosong</h3><p>Yuk pilih frozen food favoritmu.</p></div>';foot.innerHTML='';return}
body.innerHTML=cart.map((x,i)=>{const d=lineData(x);return `<div class="line"><div><strong>${d.p.emoji} ${d.p.name}</strong><small>${fmt(d.v)} · ${money(d.v.price)} / kemasan</small><small><b>${money(d.total)}</b></small></div><div class="qty"><button onclick="changeQty(${i},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${i},1)">+</button></div></div>`}).join('');
foot.innerHTML=`<div class="total"><span>Subtotal</span><span>${money(cartTotal())}</span></div><button class="btn red" style="width:100%" onclick="openCheckout()">Lanjut ke Checkout →</button>`}
function changeQty(i,d){cart[i].qty+=d;if(cart[i].qty<=0)cart.splice(i,1);saveCart();renderCart()}




/* ===== checkout.js ===== */
// Form checkout, pilihan pembayaran, pengantaran, dan penyimpanan pesanan.
function openCheckout(){if(!cart.length)return;closeCart();document.getElementById('checkoutOverlay').classList.add('show');document.getElementById('checkoutBody').innerHTML=`<form id="orderForm" onsubmit="submitOrder(event)">
<label class="field">Nama lengkap<input name="name" required placeholder="Nama penerima"></label><label class="field">Nomor WhatsApp<input name="phone" required type="tel" placeholder="08xxxxxxxxxx"></label>
<label class="field">Jenis pengantaran<select name="delivery" id="delivery" onchange="updateShipping()"><option value="antar">🛵 Kurir / ojek online (estimasi Rp15.000)</option><option value="ambil">🏪 Ambil sendiri di toko (Rp0)</option></select></label>
<label class="field" id="addressField">Alamat lengkap<textarea name="address" required placeholder="Nama jalan, nomor rumah, kecamatan, patokan"></textarea></label><label class="field">Catatan pesanan<textarea name="notes" placeholder="Catatan tambahan (opsional)"></textarea></label>
<div style="font-weight:850;margin:16px 0 8px">Metode pembayaran</div><div class="paylist"><label class="pay"><input type="radio" name="payment" value="Transfer Bank" checked> 🏦 Transfer Bank</label><label class="pay"><input type="radio" name="payment" value="QRIS"> 📱 QRIS</label><label class="pay"><input type="radio" name="payment" value="COD"> 🤝 COD (Bayar di tempat)</label></div>
<div class="summary" id="checkoutSummary"></div><div class="notice">Demo front-end: pilihan pembayaran masih simulasi dan belum terhubung ke bank, payment gateway, atau layanan kurir sungguhan.</div><button class="btn red" type="submit" style="width:100%">Buat Pesanan</button></form>`;updateShipping()}
function updateShipping(){const delivery=document.getElementById('delivery').value,fee=delivery==='antar'?15000:0,address=document.getElementById('addressField');address.style.display=delivery==='antar'?'flex':'none';address.querySelector('textarea').required=delivery==='antar';const sub=cartTotal();document.getElementById('checkoutSummary').innerHTML=`<div><span>Subtotal produk</span><b>${money(sub)}</b></div><div><span>Ongkos kirim</span><b>${money(fee)}</b></div><div class="grand"><span>Total pembayaran</span><span>${money(sub+fee)}</span></div>`}
function closeCheckout(){document.getElementById('checkoutOverlay').classList.remove('show')}
function submitOrder(e){e.preventDefault();const f=new FormData(e.target),fee=f.get('delivery')==='antar'?15000:0,order={number:'FR'+Date.now().toString().slice(-8),date:new Date().toLocaleString('id-ID'),name:f.get('name'),phone:f.get('phone'),delivery:f.get('delivery')==='antar'?'Kurir / ojek online':'Ambil sendiri',address:f.get('address')||'-',payment:f.get('payment'),status:'Pesanan dibuat',notes:f.get('notes'),items:cart.map(x=>{const d=lineData(x);return{name:d.p.name,variant:fmt(d.v),qty:x.qty,total:d.total}}),subtotal:cartTotal(),shipping:fee,total:cartTotal()+fee};const history=JSON.parse(localStorage.getItem('frosta_orders')||'[]');history.unshift(order);localStorage.setItem('frosta_orders',JSON.stringify(history));cart=[];saveCart();document.getElementById('checkoutBody').innerHTML=`<div class="success"><div style="font-size:36px">🎉</div><h3>Pesanan berhasil dibuat!</h3><p>Nomor pesanan: <b>${order.number}</b></p><p>Terima kasih, ${order.name}. Pesanan demo tersimpan di browser ini.</p></div><div class="summary">${order.items.map(x=>`<div><span>${x.name} (${x.variant}) × ${x.qty}</span><b>${money(x.total)}</b></div>`).join('')}<div><span>Ongkir</span><b>${money(order.shipping)}</b></div><div class="grand"><span>Total</span><span>${money(order.total)}</span></div><div><span>Pembayaran</span><b>${order.payment}</b></div><div><span>Pengantaran</span><b>${order.delivery}</b></div></div><div class="notice">Status pembayaran dan pengantaran belum diverifikasi secara online. Hubungkan website ke backend untuk menerima pesanan nyata.</div><button class="btn red" style="width:100%" onclick="closeCheckout()">Kembali Belanja</button>`}




/* ===== tracking.js ===== */
// Pencarian pesanan menggunakan nomor pesanan.
function openTracking(){
 document.getElementById('trackingOverlay').classList.add('show');
 document.getElementById('trackingResult').innerHTML='';
 document.getElementById('trackingNumber').value='';
}
function closeTracking(){document.getElementById('trackingOverlay').classList.remove('show')}
function safeText(value){
 return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function trackOrder(event){
 event.preventDefault();
 const number=document.getElementById('trackingNumber').value.trim().toUpperCase();
 const orders=JSON.parse(localStorage.getItem('frosta_orders')||'[]');
 const order=orders.find(o=>String(o.number||'').toUpperCase()===number);
 const result=document.getElementById('trackingResult');
 if(!order){
   result.innerHTML='<div class="notice">Nomor pesanan tidak ditemukan. Periksa kembali nomor pesanan atau gunakan browser yang sama saat checkout.</div>';
   return;
 }
 const items=(order.items||[]).map(item=>`<div style="display:flex;justify-content:space-between;gap:10px;font-size:12px;margin:8px 0"><span>${safeText(item.name)} (${safeText(item.variant)}) × ${Number(item.qty)||0}</span><b>${money(Number(item.total)||0)}</b></div>`).join('');
 result.innerHTML=`<div class="tracking-card">
 <div class="tracking-meta"><span>Nomor: <b>${safeText(order.number)}</b></span><span>${safeText(order.date||'')}</span></div>
 <div class="tracking-status">● ${safeText(order.status||'Pesanan dibuat')}</div>
 <div class="tracking-steps">
 <div class="tracking-step active"><div class="dot">1</div>Pesanan dibuat</div>
 <div class="tracking-step"><div class="dot">2</div>Diproses</div>
 <div class="tracking-step"><div class="dot">3</div>Dikirim</div>
 <div class="tracking-step"><div class="dot">4</div>Selesai</div>
 </div>
 <div class="tracking-products">${items}</div>
 <div class="summary">
 <div><span>Nama penerima</span><b>${safeText(order.name)}</b></div>
 <div><span>Pengantaran</span><b>${safeText(order.delivery)}</b></div>
 <div><span>Alamat</span><b style="text-align:right;max-width:60%">${safeText(order.address||'-')}</b></div>
 <div><span>Pembayaran</span><b>${safeText(order.payment)}</b></div>
 <div><span>Subtotal</span><b>${money(Number(order.subtotal)||0)}</b></div>
 <div><span>Ongkos kirim</span><b>${money(Number(order.shipping)||0)}</b></div>
 <div class="grand"><span>Total pesanan</span><span>${money(Number(order.total)||0)}</span></div>
 </div></div>`;
}




/* ===== main.js ===== */
// Pencarian, kategori, render produk, dan inisialisasi.
const money=n=>'Rp'+Number(n).toLocaleString('id-ID');
const fmt=v=>v.weight>=100?`${v.weight} gram`:`${v.weight} pcs`;
let category='Semua',cart=JSON.parse(localStorage.getItem('frosta_cart')||'[]');
const cats=['Semua',...new Set(PRODUCTS.map(p=>p.category))];
const catEmoji={'Ayam & Olahan':'🍗','Seafood':'🦐','Daging & Bakso':'🍡','Dimsum & Siap Saji':'🥟','Camilan Beku':'🥐','Makanan Nusantara':'🍽️'};
function saveCart(){localStorage.setItem('frosta_cart',JSON.stringify(cart));document.getElementById('cartCount').textContent=cart.reduce((a,x)=>a+x.qty,0)}
function renderCategories(){document.getElementById('categoryTiles').innerHTML=cats.slice(1).map(c=>`<button class="cat" onclick='setCategory(${JSON.stringify(c)})'><span>${catEmoji[c]||'❄️'}</span><b>${c}</b></button>`).join('')}
function renderFilters(){document.getElementById('filters').innerHTML=cats.map(c=>`<button class="filter ${c===category?'active':''}" onclick='setCategory(${JSON.stringify(c)})'>${c}</button>`).join('')}
function setCategory(c){category=c;renderFilters();renderProducts();document.getElementById('products').scrollIntoView({behavior:'smooth'})}
function renderProducts(){
 const q=(document.getElementById('search')?.value||'').toLowerCase();
 const items=PRODUCTS.filter(p=>(category==='Semua'||p.category===category)&&p.name.toLowerCase().includes(q));
 document.getElementById('productGrid').innerHTML=items.map(p=>`<article class="product"><div class="photo"><img src="${window.FROSTA_THEME_URL}/${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.category}</span></div><div class="pbody"><h3>${p.name}</h3><p>Frozen food pilihan untuk stok keluarga.</p><select id="variant-${p.id}" aria-label="Pilih ukuran ${p.name}">${p.variants.map((v,i)=>`<option value="${i}">${fmt(v)} — ${money(v.price)}</option>`).join('')}</select><div class="pricebar"><span class="price" id="price-${p.id}">${money(p.variants[0].price)}</span><span class="unit">/ kemasan</span></div><button class="btn red add" onclick="addToCart(${p.id})">＋ Tambah ke Keranjang</button></div></article>`).join('')||'<div class="empty" style="grid-column:1/-1">Produk tidak ditemukan. Coba kata kunci lain.</div>';
 items.forEach(p=>document.getElementById(`variant-${p.id}`).addEventListener('change',e=>document.getElementById(`price-${p.id}`).textContent=money(p.variants[+e.target.value].price)));
}

function toast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#641018;color:white;padding:12px 18px;border-radius:12px;z-index:60;font-size:13px';document.body.append(t)}t.textContent=msg;t.style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.display='none',2200)}

document.addEventListener("DOMContentLoaded", () => {
    renderCategories();
    renderFilters();
    renderProducts();
    saveCart();
});


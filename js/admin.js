/* FROSTA Admin Demo - frontend/localStorage only. Replace with secure backend before public deployment. */
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'frosta123';
const ADMIN_STATUSES = ['Pesanan dibuat','Dikonfirmasi','Sedang diproses','Siap dikirim','Dalam pengiriman','Selesai','Dibatalkan'];
function openAdmin(){
  if(sessionStorage.getItem('frosta_admin_session')==='active'){renderAdminDashboard();if(typeof renderAdminChat==='function')renderAdminChat();document.getElementById('adminDashboardOverlay').classList.add('show');}
  else {document.getElementById('adminLoginError').textContent='';document.getElementById('adminLoginForm').reset();document.getElementById('adminLoginOverlay').classList.add('show');}
}
function closeAdminLogin(){document.getElementById('adminLoginOverlay').classList.remove('show')}
function closeAdminDashboard(){document.getElementById('adminDashboardOverlay').classList.remove('show')}
function adminLogin(event){
  event.preventDefault();const data=new FormData(event.currentTarget);
  if(data.get('username')===ADMIN_USERNAME && data.get('password')===ADMIN_PASSWORD){
    sessionStorage.setItem('frosta_admin_session','active');closeAdminLogin();renderAdminDashboard();if(typeof renderAdminChat==='function')renderAdminChat();document.getElementById('adminDashboardOverlay').classList.add('show');
  }else document.getElementById('adminLoginError').textContent='Username atau password tidak sesuai.';
}
function adminLogout(){sessionStorage.removeItem('frosta_admin_session');closeAdminDashboard();toast('Anda telah keluar dari menu admin')}
function getAdminOrders(){try{return JSON.parse(localStorage.getItem('frosta_orders')||'[]')}catch{return []}}
function saveAdminOrders(orders){localStorage.setItem('frosta_orders',JSON.stringify(orders))}
function adminEscape(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderAdminDashboard(){
 if(sessionStorage.getItem('frosta_admin_session')!=='active')return;
 const orders=getAdminOrders();const total=orders.reduce((s,o)=>s+(Number(o.total)||0),0);
 document.getElementById('adminStats').innerHTML=`<div class="admin-stat"><small>Total pesanan</small><strong>${orders.length}</strong></div><div class="admin-stat"><small>Pesanan perlu diproses</small><strong>${orders.filter(o=>!['Selesai','Dibatalkan'].includes(o.status)).length}</strong></div><div class="admin-stat"><small>Nilai seluruh pesanan</small><strong style="font-size:17px">${money(total)}</strong></div>`;
 const box=document.getElementById('adminOrders');
 if(!orders.length){box.innerHTML='<div class="admin-empty">Belum ada pesanan. Pesanan pelanggan akan tampil di sini setelah checkout pada browser yang sama.</div>';return;}
 box.innerHTML=orders.map((o,i)=>`<article class="admin-order"><div class="admin-order-top"><strong>${adminEscape(o.number)}</strong><span class="admin-status">${adminEscape(o.status||'Pesanan dibuat')}</span></div><div class="admin-order-meta">${adminEscape(o.date||'')} · ${adminEscape(o.name||'')} · ${adminEscape(o.phone||'')}<br>${adminEscape(o.delivery||'')} · ${adminEscape(o.payment||'')}<br>${adminEscape(o.address||'-')}</div><div class="admin-order-items">${(o.items||[]).map(it=>`${adminEscape(it.name)} (${adminEscape(it.variant)}) × ${Number(it.qty)||0}`).join('<br>')}</div><div class="admin-order-bottom"><b>${money(Number(o.total)||0)}</b><label style="font-size:12px;font-weight:700">Ubah status: <select onchange="updateAdminOrderStatus('${adminEscape(o.number)}',this.value)">${ADMIN_STATUSES.map(st=>`<option value="${st}" ${(o.status||'Pesanan dibuat')===st?'selected':''}>${st}</option>`).join('')}</select></label></div></article>`).join('');
}
function updateAdminOrderStatus(number,status){
 if(sessionStorage.getItem('frosta_admin_session')!=='active')return;
 const orders=getAdminOrders();const order=orders.find(o=>String(o.number)===String(number));if(!order)return;
 if(!ADMIN_STATUSES.includes(status))return;order.status=status;saveAdminOrders(orders);renderAdminDashboard();toast(`Status ${number} diperbarui: ${status}`);
}

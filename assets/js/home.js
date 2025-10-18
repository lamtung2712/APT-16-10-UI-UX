(function () {
  const auth = JSON.parse(localStorage.getItem('auth') || 'null');
  if (!auth || !auth.loggedIn) { window.location.href = 'login.html'; return; }

  document.getElementById('welcome').textContent =
    `Xin chào, ${auth.name || auth.email} (${auth.role})`;

  const grid = document.getElementById('productGrid');

  function loadProducts() {
    try { return JSON.parse(localStorage.getItem('products') || '[]'); }
    catch { return []; }
  }
  function priceVND(n) {
    try { return Number(n).toLocaleString('vi-VN'); } catch { return n; }
  }
  function escapeHtml(s){ return String(s ?? '').replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

  function render() {
    const list = loadProducts();
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<div class="muted">Chưa có sản phẩm.</div>';
      return;
    }
    list.forEach(p => {
      const div = document.createElement('div');
      div.className = 'product-card';
      div.innerHTML = `
        <img src="${p.image || ''}" alt="">
        <div class="p-body">
          <div class="p-name">${escapeHtml(p.name)}</div>
          <div class="p-price"><b>${priceVND(p.price)} ₫</b></div>
          <div class="p-desc">${escapeHtml(p.desc || '')}</div>
        </div>`;
      grid.appendChild(div);
    });
  }

  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('auth');
    window.location.href = 'login.html';
  });

  render();
})();

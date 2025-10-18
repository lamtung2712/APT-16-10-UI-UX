(function () {
  const go = (url) => {
    try { window.location.assign(url); return; } catch {}
    try { window.location.href = url; return; } catch {}
    setTimeout(() => { try { window.location.replace(url); } catch {} }, 0);
  };


  try {
    const auth = JSON.parse(localStorage.getItem('auth') || 'null');
    if (auth && auth.loggedIn) {
      if (auth.role === 'admin') go('admin.html'); else go('home.html');
      return;
    }
  } catch {}


  const SEED_VER = '4'; 
  const curVer = localStorage.getItem('seedVersion');
  if (curVer !== SEED_VER) {

    localStorage.setItem('users', JSON.stringify([
      { name: 'Quản trị viên',     email: 'admin@example.com', role: 'Admin' },
      { name: 'Người dùng thường', email: 'user@example.com',  role: 'User'  },
    ]));

    localStorage.setItem('products', JSON.stringify([
      { name:'Macbook Pro M4',  price:1200000, desc:'Hiệu năng cao',            image:'assets/img/macbook_pro_m4.avif' },
      { name:'Macbook Air M3',  price:850000,  desc:'Nhẹ, hiệu năng ổn',        image:'assets/img/macbook_air_m3.webp' },
      { name:'AirPods Pro Gen 2', price:990000, desc:'Chống ồn, quà tặng kèm',   image:'assets/img/airpods_pro_2.jpg' },
      { name:'Apple Pencil',    price:4800000, desc:'Tặng kèm',                  image:'assets/img/apple_pencil.webp' }
    ]));
    localStorage.setItem('seedVersion', SEED_VER);
  }


  const form = document.getElementById('loginForm');
  const errEl = document.getElementById('error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass  = document.getElementById('password').value;


    const valid =
      (email === 'admin@example.com' && pass === '123456') ||
      (email === 'user@example.com' && pass === '123456');

    if (!valid) {
      errEl.textContent = 'Email hoặc mật khẩu không đúng.';
      errEl.style.display = 'block';
      return;
    }

    let role = 'user', name = 'Người dùng';
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const found = users.find(u => u.email === email);
      if (found) {
        name = found.name || name;
        role = /admin/i.test(found.role || '') ? 'admin' : 'user';
      }
    } catch {}

    localStorage.setItem('auth', JSON.stringify({ loggedIn:true, email, name, role }));
    if (role === 'admin') go('admin.html'); else go('home.html');
  });
})();

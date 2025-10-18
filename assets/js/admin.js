 (function () {
  const auth = JSON.parse(localStorage.getItem('auth') || 'null');
  if (!auth || !auth.loggedIn) { window.location.href = 'login.html'; return; }
  if (auth.role !== 'admin') { window.location.href = 'home.html'; return; }

  if (!localStorage.getItem('users'))    localStorage.setItem('users', '[]');
  if (!localStorage.getItem('products')) localStorage.setItem('products', '[]');


  const $ = (sel) => document.querySelector(sel);
  const usersKey = 'users';
  const prodsKey = 'products';
  const esc = (s)=>String(s ?? '').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const fmtVND = (n)=>{ try{return Number(n).toLocaleString('vi-VN');}catch{return n;} };
  const load = (k,def=[])=>{ try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(def));}catch{return def;} };
  const save = (k,v)=>localStorage.setItem(k, JSON.stringify(v));


  const uForm = $('#userForm'), uName=$('#u_name'), uEmail=$('#u_email'), uRole=$('#u_role');
  const uSave=$('#userSaveBtn'), uCancel=$('#userCancelBtn'), uBody=$('#userTableBody');
  let uEdit = null;

  function renderUsers(){
    const list = load(usersKey);
    uBody.innerHTML = '';
    list.forEach((u,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${esc(u.name)}</td>
        <td>${esc(u.email)}</td>
        <td>${esc(u.role)}</td>
        <td>
          <button class="btn" data-edit="${i}" type="button">Sửa</button>
          <button class="btn secondary" data-del="${i}" type="button">Xóa</button>
        </td>`;
      uBody.appendChild(tr);
    });
  }

  uForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=uName.value.trim(), email=uEmail.value.trim(), role=uRole.value||'User';
    if(!name || !email) return;
    const list = load(usersKey);
    if(uEdit===null) list.push({name,email,role}); else list[uEdit]={name,email,role};
    save(usersKey,list); renderUsers(); uForm.reset(); uEdit=null; uCancel.style.display='none'; uSave.textContent='Lưu';
  });

  uBody.addEventListener('click',(e)=>{
    const eb=e.target.closest('button[data-edit]'), db=e.target.closest('button[data-del]'), list=load(usersKey);
    if(eb){ const i=+eb.dataset.edit, u=list[i]; uName.value=u.name; uEmail.value=u.email; uRole.value=u.role;
      uEdit=i; uCancel.style.display='inline-block'; uSave.textContent='Cập nhật'; }
    if(db){ const i=+db.dataset.del; if(confirm('Xóa người dùng này?')){ list.splice(i,1); save(usersKey,list); renderUsers(); } }
  });

  uCancel.addEventListener('click',()=>{ uForm.reset(); uEdit=null; uCancel.style.display='none'; uSave.textContent='Lưu'; });


  const pForm=$('#prodForm'), pName=$('#p_name'), pPrice=$('#p_price'), pImg=$('#p_image'), pDesc=$('#p_desc');
  const pSave=$('#prodSaveBtn'), pCancel=$('#prodCancelBtn'), pBody=$('#prodTableBody');
  let pEdit = null;

  function renderProds(){
    const list = load(prodsKey);
    pBody.innerHTML = '';
    list.forEach((p,i)=>{
      const tr=document.createElement('tr');
      tr.innerHTML=`
        <td>${esc(p.name)}</td>
        <td>${fmtVND(p.price)} ₫</td>
        <td>${esc(p.desc||'')}</td>
        <td>
          ${p.image 
            ? `<img src="${esc(p.image)}" alt="Ảnh" style="width:60px;height:60px;object-fit:cover;border-radius:6px;">`
            : '<span class="muted">Không có ảnh</span>'}
        </td>
        <td>
          <button class="btn" data-editp="${i}" type="button">Sửa</button>
          <button class="btn secondary" data-delp="${i}" type="button">Xóa</button>
        </td>`;
      pBody.appendChild(tr);
    });
  }

  pForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=pName.value.trim(), price=Number(pPrice.value||0), image=pImg.value.trim(), desc=pDesc.value.trim();
    if(!name || isNaN(price)) return;
    const list = load(prodsKey), item={name,price,image,desc};
    if(pEdit===null) list.push(item); else list[pEdit]=item;
    save(prodsKey,list); renderProds(); pForm.reset(); pEdit=null; pCancel.style.display='none'; pSave.textContent='Lưu';
  });

  pBody.addEventListener('click',(e)=>{
    const eb=e.target.closest('button[data-editp]'), db=e.target.closest('button[data-delp]'), list=load(prodsKey);
    if(eb){ const i=+eb.dataset.editp, p=list[i]; pName.value=p.name; pPrice.value=p.price; pImg.value=p.image||''; pDesc.value=p.desc||'';
      pEdit=i; pCancel.style.display='inline-block'; pSave.textContent='Cập nhật'; }
    if(db){ const i=+db.dataset.delp; if(confirm('Xóa sản phẩm này?')){ list.splice(i,1); save(prodsKey,list); renderProds(); } }
  });

  pCancel.addEventListener('click',()=>{ pForm.reset(); pEdit=null; pCancel.style.display='none'; pSave.textContent='Lưu'; });


  document.getElementById('resetDemoBtn').addEventListener('click',()=>{
    if(!confirm('Xóa và seed lại dữ liệu demo?')) return;
    localStorage.removeItem(usersKey);
    localStorage.removeItem(prodsKey);
    localStorage.removeItem('seedVersion'); 
    location.reload();
  });

  document.getElementById('logoutBtn').addEventListener('click',()=>{
    localStorage.removeItem('auth');
    window.location.href = 'login.html';
  });


  renderUsers();
  renderProds();
})();

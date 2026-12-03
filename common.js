const pages=[['index.html','หน้าแรก'],['about.html','ประวัติ'],['projects.html','ผลงาน'],['activities.html','กิจกรรม'],['contact.html','ติดต่อ']];
const cur=document.body.dataset.page;
const links=c=>pages.map(([h,t])=>`<a href="${h}" class="px-3 py-2 rounded-md text-sm ${h===cur?'bg-rose text-bg font-semibold':'text-mute hover:text-ink'} ${c}">${t}</a>`).join('');
document.getElementById('nav').innerHTML=`<header class="sticky top-0 z-40 bg-bg/90 backdrop-blur border-b border-line">
<div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
<a href="index.html" class="font-bold">ธนัช อุ่นทินกร</a>
<nav class="hidden md:flex gap-1">${links('')}</nav>
<button id="mb" class="md:hidden text-2xl" aria-label="เปิดเมนู">☰</button></div>
<nav id="mm" class="hidden flex-col px-5 pb-3">${links('block')}</nav></header>`;
document.getElementById('mb').onclick=()=>document.getElementById('mm').classList.toggle('hidden');
document.getElementById('foot').innerHTML=`<footer class="border-t border-line mt-10 py-8 text-center text-sm text-mute">
<p>© 2026 ธนัช อุ่นทินกร · โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p><p class="mt-1">Portfolio เพื่อยื่นสมัครเข้าศึกษาต่อ TCAS</p></footer>`;
// Lightbox: รูปที่มี data-lightbox คลิกเพื่อขยายได้
const lb=document.createElement('div');
lb.className='hidden fixed inset-0 z-50 bg-black/90 items-center justify-center p-4 cursor-zoom-out';
lb.innerHTML='<img class="max-w-full max-h-full rounded-lg" alt="">';
document.body.appendChild(lb);
document.querySelectorAll('img[data-lightbox]').forEach(i=>i.onclick=()=>{
 lb.firstChild.src=i.src.replace('w=800','w=1600');lb.firstChild.alt=i.alt;lb.classList.replace('hidden','flex');});
lb.onclick=()=>lb.classList.replace('flex','hidden');
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.replace('flex','hidden')});
// รูปที่โหลดไม่ได้ จะแสดงกรอบสำรองแทนรูปแตก
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.dataset.fb){t.dataset.fb=1;
 t.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#261e21"/><text x="50%" y="50%" fill="#b7a9ab" font-size="32" text-anchor="middle">ใส่รูปภาพที่นี่</text></svg>');}},true);

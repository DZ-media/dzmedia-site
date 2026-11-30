(async function(){
  const res = await fetch('photos.json'); const data = await res.json();
  const photos = data.photos; const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');
  const cats = ['All', ...data.categories];
  let current = photos;
  cats.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c;if(!i)b.className='on';
    b.onclick=()=>{filters.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(c)};filters.appendChild(b)});
  function render(cat){
    current = cat==='All'?photos:photos.filter(p=>p.category===cat);
    grid.innerHTML='';
    current.forEach((p,i)=>{const f=document.createElement('figure');const im=document.createElement('img');
      im.src=p.thumb||p.src;im.alt=p.title||p.category;im.loading='lazy';if(p.w){im.width=p.w;im.height=p.h}
      f.appendChild(im);f.onclick=()=>open(i);grid.appendChild(f)});
  }
  const lb=document.getElementById('lb'),lbImg=lb.querySelector('img'),cap=lb.querySelector('.cap');let idx=0;
  function open(i){idx=(i+current.length)%current.length;const p=current[idx];lbImg.src=p.src;lbImg.alt=p.title||'';cap.textContent=p.title||p.category;lb.classList.add('on')}
  lb.querySelector('.x').onclick=()=>lb.classList.remove('on');
  lb.querySelector('.prev').onclick=e=>{e.stopPropagation();open(idx-1)};
  lb.querySelector('.next').onclick=e=>{e.stopPropagation();open(idx+1)};
  lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')open(idx-1);if(e.key==='ArrowRight')open(idx+1)});
  render('All');
})();

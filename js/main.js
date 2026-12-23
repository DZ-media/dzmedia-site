{
const photos=[
 ['Automotive','Shelby GT500','gt500',620,430],
 ['Automotive','Altered Chrome rat bike burnout','altered-rat-burnout',620,430],
 ['Landscape','Mountain','mountain',620,430],
 ['Landscape','Night sky, Breckenridge','night-breckenridge',620,430],
 ['Automotive','2007 Audi RS4 supercharged','audi-rs4',524,373]];
const $=id=>document.getElementById(id),grid=$('grid'),filters=$('filters'),lb=$('lb');
let shown=photos,at=0;
const src=p=>`images/${p[2]}.jpg`;
const show=i=>{at=(i+shown.length)%shown.length;const p=shown[at],im=lb.querySelector('img');im.src=src(p);im.alt=p[1];lb.querySelector('p').textContent=p[1];if(!lb.open)lb.showModal()};
const pick=c=>{shown=c==='All'?photos:photos.filter(p=>p[0]===c);
 filters.innerHTML=['All',...new Set(photos.map(p=>p[0]))].map(n=>`<button aria-pressed="${n===c}">${n}</button>`).join('');
 grid.innerHTML=shown.map(p=>`<button aria-label="Enlarge ${p[1]}"><img src="${src(p)}" alt="${p[1]}" width="${p[3]}" height="${p[4]}"></button>`).join('')};
filters.onclick=e=>{const b=e.target.closest('button');if(b){const n=b.textContent;pick(n);[...filters.children].find(x=>x.textContent===n).focus()}};
grid.onclick=e=>{const b=e.target.closest('button');if(b)show([...grid.children].indexOf(b))};
$('prev').onclick=()=>show(at-1);$('next').onclick=()=>show(at+1);$('close').onclick=()=>lb.close();
lb.onclick=e=>{if(e.target===lb)lb.close()};
lb.onkeydown=e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)};
// GitHub Pages can't receive forms, so this opens the visitor's own email app with the request filled in.
$('form').onsubmit=e=>{e.preventDefault();const v=id=>$(id).value.trim();
 const body=`Name: ${v('f-name')}\nEmail: ${v('f-reach')}\nBusiness or website: ${v('f-site')}\nHelp wanted: ${v('f-need')}\n\n${v('f-more')}`;
 $('sent').textContent='Your email app should open with your request filled in. Press send there. If nothing opens, write to info@dzmedia.com.';
 location.href=`mailto:info@dzmedia.com?subject=${encodeURIComponent('Free website review: '+v('f-site'))}&body=${encodeURIComponent(body)}`};
$('yr').textContent=new Date().getFullYear();
pick('All');
}

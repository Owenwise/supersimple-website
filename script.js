const navbar=document.getElementById('navbar');
const menuToggle=document.getElementById('menuToggle');
const navMenu=document.getElementById('navMenu');
const toTop=document.getElementById('toTop');
const progress=document.getElementById('progress');
const year=document.getElementById('year');
year.textContent=new Date().getFullYear();

menuToggle.addEventListener('click',()=>navMenu.classList.toggle('open'));
document.querySelectorAll('#navMenu a').forEach(a=>a.addEventListener('click',()=>navMenu.classList.remove('open')));

function updateScroll(){
  const y=window.scrollY;
  navbar.classList.toggle('scrolled',y>30);
  toTop.classList.toggle('show',y>600);
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?(y/max)*100:0)+'%';
}
window.addEventListener('scroll',updateScroll,{passive:true}); updateScroll();
toTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}})
},{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

const countObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target, target=Number(el.dataset.count), duration=1100, start=performance.now();
  function tick(now){const p=Math.min((now-start)/duration,1);const eased=1-Math.pow(1-p,3);const suffix=el.dataset.suffix||((target===100)?'%':'');el.textContent=Math.floor(target*eased)+suffix;if(p<1)requestAnimationFrame(tick)}
  requestAnimationFrame(tick);countObserver.unobserve(el);
 })
},{threshold:.8});
document.querySelectorAll('[data-count]').forEach(el=>countObserver.observe(el));

const sections=[...document.querySelectorAll('main section[id]')];
const linkMap=[...document.querySelectorAll('#navMenu a')];
const sectionObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){linkMap.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}})
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(s=>sectionObserver.observe(s));

const cursor=document.querySelector('.cursor-glow');
if(window.matchMedia('(pointer:fine)').matches){
 window.addEventListener('pointermove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
}

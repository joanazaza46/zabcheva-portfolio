const CATS={"music-videos":"Music Videos","short-films":"Short Films"};
const hdr=`<header><a class="logo" href="index.html">${SITE.name}</a><nav>
<a href="index.html#music-videos">Music Videos</a><a href="index.html#short-films">Short Films</a>
<a href="index.html#about">About</a><a href="index.html#contact">Contact</a></nav></header>`;
const ftr=`<footer>© ${new Date().getFullYear()} ${SITE.name}</footer>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const load=()=>fetch("projects.json").then(r=>r.json());

function card(p){
  const a=document.createElement("a");a.className="card";a.href="project.html?p="+encodeURIComponent(p.slug);
  a.innerHTML=`<div class="thumb"><img loading="lazy" alt="${esc(p.title)}" src="${mediaUrl(p.folder,p.thumbnail)}"><video muted loop playsinline preload="none"></video></div>
  <h3>${esc(p.title)}</h3><p>${esc(p.role)}${p.year?", "+esc(p.year):""}</p>`;
  const v=a.querySelector("video"),start=()=>{if(!v.src)v.src=mediaUrl(p.folder,p.video);a.classList.add("playing");v.play().catch(()=>{})},
  stop=()=>{a.classList.remove("playing");v.pause()};
  a.addEventListener("mouseenter",start);a.addEventListener("mouseleave",stop);
  a.addEventListener("focus",start);a.addEventListener("blur",stop);
  if(matchMedia("(hover:none)").matches){ // touch: play the card nearest the screen centre
    new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting?start():stop()),{threshold:.9}).observe(a);
  }
  return a;
}

async function home(){
  const list=await load(),hero=list.find(p=>p.hero)||list[0];
  document.getElementById("hdr").outerHTML=hdr;
  document.getElementById("heroTitle").innerHTML=`${esc(SITE.name)}<small>${esc(SITE.tagline)}</small>`;
  const v=document.getElementById("heroVid");v.src=mediaUrl(hero.folder,hero.video);
  v.addEventListener("loadedmetadata",()=>{v.currentTime=SITE.heroStart;v.play().catch(()=>{})});
  v.addEventListener("timeupdate",()=>{if(v.currentTime>=SITE.heroEnd||v.ended){v.currentTime=SITE.heroStart;v.play().catch(()=>{})}});
  for(const id in CATS){
    const g=document.querySelector(`#${id} .grid`),items=list.filter(p=>p.category===id);
    items.length?items.forEach(p=>g.append(card(p))):g.innerHTML='<p class="empty">Coming soon.</p>';
  }
  document.getElementById("aboutText").textContent=SITE.about;
  const l=document.getElementById("links");
  [["Instagram",SITE.instagram],["Vimeo",SITE.vimeo]].forEach(([n,u])=>{if(u)l.insertAdjacentHTML("beforeend",`<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`)});
  document.getElementById("mail").href="mailto:"+SITE.email;document.getElementById("mail").textContent=SITE.email;
  document.body.insertAdjacentHTML("beforeend",ftr);
}

async function project(){
  document.getElementById("hdr").outerHTML=hdr;
  const slug=new URLSearchParams(location.search).get("p"),list=await load(),p=list.find(x=>x.slug===slug),m=document.getElementById("main");
  if(!p){m.innerHTML='<p>Project not found. <a href="index.html">Back to all work</a></p>';return}
  document.title=p.title+" — "+SITE.name;
  const others=list.filter(x=>x.category===p.category&&x.slug!==p.slug);
  m.innerHTML=`<a class="back" href="index.html#${p.category}">Back to ${CATS[p.category]||"work"}</a>
  <video class="player" controls playsinline preload="metadata" poster="${mediaUrl(p.folder,p.thumbnail)}" src="${mediaUrl(p.folder,p.video)}"></video>
  <h1>${esc(p.title)}</h1><p class="meta">${esc(p.titleBg&&p.titleBg!==p.title?p.titleBg+" · ":"")}${esc(p.role)}${p.year?" · "+esc(p.year):""}</p>
  ${p.description?`<p class="desc">${esc(p.description)}</p>`:""}
  ${others.length?'<h2 style="margin-top:4rem">More '+(CATS[p.category]||"")+'</h2><div class="grid" id="more"></div>':""}`;
  const g=document.getElementById("more");if(g)others.forEach(o=>g.append(card(o)));
  document.body.insertAdjacentHTML("beforeend",ftr);
}
document.body.dataset.page==="home"?home():project();

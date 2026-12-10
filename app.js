const CATS={"music-videos":"Music Videos","short-films":"Short Films"};
const HOME=document.body.dataset.page==="home",BASE=HOME?"":"index.html";
const hdr=`<header><a class="logo" href="${HOME?"#top":"index.html"}">${SITE.name}</a><nav>
<a href="${BASE}#music-videos">Music Videos</a><a href="${BASE}#short-films">Short Films</a>
<a href="visual-diary.html">Visual Diary</a><a href="${BASE}#about">About</a><a href="#footer">Contact</a></nav></header>`;
function setupHeader(){
  document.getElementById("hdr").outerHTML=hdr;
  const h=document.querySelector("header"),hero=document.querySelector(".hero");
  const upd=()=>h.classList.toggle("over",!!hero&&scrollY<hero.offsetHeight-70);
  upd();addEventListener("scroll",upd,{passive:true});
  // reliable in-page jumps (re-checks the position once layout has settled)
  document.addEventListener("click",e=>{
    const l=e.target.closest("a[href]");if(!l)return;
    const u=new URL(l.href,location.href);
    if(u.pathname!==location.pathname||!u.hash)return;
    const t=u.hash==="#top"?document.body:document.querySelector(u.hash);if(!t)return;
    e.preventDefault();t.scrollIntoView({behavior:"smooth"});
    setTimeout(()=>{if(Math.abs(t.getBoundingClientRect().top)>4&&u.hash!=="#top")t.scrollIntoView()},900);
  });
}
const ICON={
 Behance:'<text x="12" y="16.5" text-anchor="middle" font-size="13" font-weight="800" font-family="Arial,sans-serif" fill="currentColor" stroke="none">Bē</text>',
 Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
 Vimeo:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z"/>'};
function footer(){
  const ln=[["Instagram",SITE.instagram],["Behance",SITE.behance||"https://www.behance.net/joanka02"],["Vimeo",SITE.vimeo]].filter(x=>x[1]).map(([n,u])=>`<a href="${u}" aria-label="${n}" title="${n}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg></a>`).join("");
  document.body.insertAdjacentHTML("beforeend",`<footer id="footer"><h4>${SITE.name}</h4><div class="flinks">${ln}</div>
  <div class="mailwrap"><button class="mail" id="mailBtn" title="Click to copy">${SITE.email}</button><span class="copied" id="copied" aria-live="polite"></span></div></footer>`);
  document.getElementById("mailBtn").onclick=async()=>{
    try{await navigator.clipboard.writeText(SITE.email);document.getElementById("copied").textContent="Copied to clipboard";
    setTimeout(()=>document.getElementById("copied").textContent="",2000)}catch(e){}};
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const load=()=>fetch("projects.json").then(r=>r.json());

function card(p){
  const a=document.createElement("a");a.className="card";a.href="project.html?p="+encodeURIComponent(p.slug);
  a.innerHTML=`<div class="thumb"><img loading="lazy" alt="${esc(p.title)}" src="${mediaUrl(p.folder,p.thumbnail)}"><video muted loop playsinline preload="none"></video></div>
  <h3>${esc(p.title)}</h3><p>${esc(p.role)}${p.year?", "+esc(p.year):""}</p>`;
  const v=a.querySelector("video"),start=()=>{if(!v.src)v.src=mediaUrl(p.folder,p.video);a.classList.add("playing");document.body.classList.add("has-playing");v.play().catch(()=>{})},
  stop=()=>{a.classList.remove("playing");v.pause();if(!document.querySelector(".card.playing"))document.body.classList.remove("has-playing")};
  a.addEventListener("mouseenter",start);a.addEventListener("mouseleave",stop);
  a.addEventListener("focus",start);a.addEventListener("blur",stop);
  if(matchMedia("(hover:none)").matches){ // touch: play the card nearest the screen centre
    new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting?start():stop()),{threshold:.9}).observe(a);
  }
  return a;
}

async function home(){
  const list=await load(),hero=list.find(p=>p.hero)||list[0];
  setupHeader();
  document.getElementById("heroTitle").innerHTML=`${esc(SITE.name)}<small>${esc(SITE.tagline)}</small>`;
  const v=document.getElementById("heroVid");v.src=mediaUrl(hero.folder,hero.video);
  v.addEventListener("loadedmetadata",()=>{v.currentTime=SITE.heroStart;v.play().catch(()=>{})});
  v.addEventListener("timeupdate",()=>{if(v.currentTime>=SITE.heroEnd||v.ended){v.currentTime=SITE.heroStart;v.play().catch(()=>{})}});
  for(const id in CATS){
    const g=document.querySelector(`#${id} .grid`),items=list.filter(p=>p.category===id);
    items.length?items.forEach(p=>g.append(card(p))):g.innerHTML='<p class="empty">Coming soon.</p>';
  }
  document.getElementById("aboutText").textContent=SITE.about;
  footer();
}

async function project(){
  setupHeader();
  const slug=new URLSearchParams(location.search).get("p"),list=await load(),p=list.find(x=>x.slug===slug),m=document.getElementById("main");
  if(!p){m.innerHTML='<p>Project not found. <a href="index.html">Back to all work</a></p>';return}
  document.title=p.title+" — "+SITE.name;
  const others=list.filter(x=>x.category===p.category&&x.slug!==p.slug);
  m.innerHTML=`<a class="back" href="index.html#${p.category}">Back to ${CATS[p.category]||"work"}</a>
  <video class="player" controls playsinline preload="metadata" poster="${mediaUrl(p.folder,p.thumbnail)}" src="${mediaUrl(p.folder,p.video)}"></video>
  <h1>${esc(p.title)}</h1><p class="meta">${esc(p.titleAlt?p.titleAlt+" · ":"")}${esc(p.role)}${p.year?" · "+esc(p.year):""}</p>
  ${p.description?`<p class="desc">${esc(p.description)}</p>`:""}
  ${others.length?'<h2 style="margin-top:4rem">More '+(CATS[p.category]||"")+'</h2><div class="grid" id="more"></div>':""}`;
  const g=document.getElementById("more");if(g)others.forEach(o=>g.append(card(o)));
  footer();
}
function diary(){
  setupHeader();
  const w=[1.5,1,1.5,1,1.5,1];
  const sec=(t,n)=>`<div class="dsec"><h3>${t}</h3><div class="ph-row">${Array.from({length:n},(_,i)=>`<div class="ph" style="flex-grow:${w[i%w.length]}"></div>`).join("")}</div></div>`;
  document.getElementById("diaryGrid").innerHTML=sec("Digital photographs",6)+sec("Analog photographs",6)+sec("Drawings",4);
  footer();
}
({home,project,diary})[document.body.dataset.page]();

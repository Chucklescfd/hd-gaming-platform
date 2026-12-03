const games = [
  {title:"Neon Velocity",category:"Action",genre:"Racing",rating:"4.9",cover:"cover-neon"},
  {title:"Prism Protocol",category:"Puzzle",genre:"Logic",rating:"4.8",cover:"cover-prism"},
  {title:"Orbit Breaker",category:"Arcade",genre:"Space",rating:"4.7",cover:"cover-orbit"},
  {title:"Kingdom Tactics",category:"Strategy",genre:"Tactical",rating:"4.9",cover:"cover-kingdom"}
];
const navLabels={home:"Home",discover:"Discover",library:"My library",community:"Community",tournaments:"Tournaments",profile:"Player profile",developers:"For developers",premium:"HD Premium"};
const descriptions={
 discover:"Explore different worlds, genres and experiences. Your next favourite is waiting.",
 library:"Keep your favourite games close and jump back in whenever you're ready.",
 community:"Find your people, build your squad and make every session memorable.",
 tournaments:"A place for friendly rivalry, big moments and unforgettable wins.",
 profile:"Your player identity starts here. Build your profile and track your journey.",
 developers:"Create games? We'd love to help you bring your work to the HD community.",
 premium:"More ways to play. Discover the benefits planned for HD Premium."
};
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
let activeCategory="All";
let savedGames=new Set();
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function gameCard(game){return `<article class="game-card" data-category="${game.category}" data-title="${game.title}"><div class="game-cover ${game.cover}"><span class="cover-tag">${game.category.toUpperCase()}</span><button class="favorite ${savedGames.has(game.title)?"saved":""}" data-favorite="${game.title}" aria-label="Save ${game.title}">${savedGames.has(game.title)?"♥":"♡"}</button></div><div class="game-info"><div><h3>${game.title}</h3><p>${game.category} <span>·</span> ${game.genre}</p></div><span class="game-rating">★ ${game.rating}</span></div><button class="play-link" data-game="${game.title}">View game <span>↗</span></button></article>`}
function renderGames(list=games,target="#gameGrid"){const grid=$(target);if(!grid)return;grid.innerHTML=list.length?list.map(gameCard).join(""):'<div class="empty-state">No games match that search yet. Try another category.</div>'}
function setView(view){const home=view==="home";$("#homeView").classList.toggle("hidden",!home);$("#secondaryView").classList.toggle("hidden",home);$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#pageCrumb").textContent=navLabels[view]||"Home";if(!home){$("#secondaryTitle").innerHTML=(navLabels[view]||"Explore")+"<span>.</span>";$("#secondaryDescription").textContent=descriptions[view]||"Explore the HD universe.";renderSecondary(view)}$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
function renderSecondary(view){const content=$("#secondaryContent");if(view==="discover"){content.innerHTML='<div class="filter-row" id="secondaryFilters"><button class="filter-chip selected" data-category="All">All games</button><button class="filter-chip" data-category="Action">Action</button><button class="filter-chip" data-category="Puzzle">Puzzle</button><button class="filter-chip" data-category="Arcade">Arcade</button><button class="filter-chip" data-category="Strategy">Strategy</button></div><div class="game-grid secondary-game-grid" id="secondaryGameGrid"></div>';renderGames(games,"#secondaryGameGrid");return}if(view==="library"){const list=games.filter(g=>savedGames.has(g.title));content.innerHTML=list.length?'<div class="game-grid secondary-game-grid" id="secondaryGameGrid"></div>':'<div class="empty-panel"><div class="empty-icon">♡</div><h2>Your library is waiting</h2><p>Save games with the heart icon and they will show up here, ready for your next session.</p><button class="primary-btn" data-view="discover">Find games <span>↗</span></button></div>';if(list.length)renderGames(list,"#secondaryGameGrid");return}
const panels={
community:["♧","The community is taking shape.","Player profiles, friends, groups and chat are part of the HD vision. Community features will open as the platform develops."],
tournaments:["♜","Compete on your terms.","Tournament brackets, leaderboards and competitive events are planned for a later rollout."],
profile:["◉","Your player profile is coming.","Sign-in, player identity, achievements and game statistics will be introduced as account features go live."],
developers:["⌘","Build something players will love.","HD will welcome approved developers to submit browser games, manage listings and reach a growing player community."],
premium:["♛","Play more with HD Premium.","Monthly and yearly membership options are planned. Pricing and benefits will be announced before subscriptions launch."]
};
const p=panels[view]||panels.community;content.innerHTML=`<div class="empty-panel"><div class="empty-icon">${p[0]}</div><h2>${p[1]}</h2><p>${p[2]}</p><button class="outline-btn" data-view="home">Back to home <span>→</span></button></div>`
}
document.addEventListener("click",e=>{
 const view=e.target.closest("[data-view]");if(view){setView(view.dataset.view);return}
 const category=e.target.closest("[data-category]");if(category){activeCategory=category.dataset.category;const parent=category.parentElement;parent.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("selected",b===category));const target=parent.id==="secondaryFilters"?"#secondaryGameGrid":"#gameGrid";renderGames(games.filter(g=>activeCategory==="All"||g.category===activeCategory),target);return}
 const fav=e.target.closest("[data-favorite]");if(fav){const name=fav.dataset.favorite;if(savedGames.has(name))savedGames.delete(name);else savedGames.add(name);fav.classList.toggle("saved",savedGames.has(name));fav.textContent=savedGames.has(name)?"♥":"♡";toast(savedGames.has(name)?"Added to your library":"Removed from your library");return}
 const play=e.target.closest("[data-game]");if(play){openArcade(play.dataset.game);return}
 const scroll=e.target.closest("[data-scroll]");if(scroll){$("#"+scroll.dataset.scroll).scrollIntoView({behavior:"smooth"});return}
});
$("#searchInput").addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase();const found=games.filter(g=>(g.title+" "+g.category+" "+g.genre).toLowerCase().includes(q));if(q){setView("discover");renderGames(found,"#secondaryGameGrid")}else renderGames(games)});
$("#signInBtn").addEventListener("click",()=>toast("Player accounts are coming in a later release."));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}if(e.key==="Escape")$("#sidebar").classList.remove("open")});

function openArcade(name){
  let modal=$("#arcadeModal");
  if(!modal){
    modal=document.createElement("div");modal.id="arcadeModal";modal.className="arcade-overlay";
    modal.innerHTML='<div class="arcade-window"><button class="arcade-close" aria-label="Close game">×</button><div class="eyebrow">HD ARCADE · MINI GAME</div><h2 id="arcadeName"></h2><p class="arcade-instructions">Move your pointer or tap the glowing orb. Score as many hits as you can in 20 seconds.</p><div class="arcade-hud"><span>TIME <b id="arcadeTime">20</b>s</span><span>SCORE <b id="arcadeScore">0</b></span></div><div class="arcade-stage" id="arcadeStage"><button class="arcade-target" id="arcadeTarget" aria-label="Hit target">✦</button><div class="arcade-start" id="arcadeStart"><span>✦</span><b>Ready when you are?</b><button class="primary-btn" id="arcadeGo">Start game</button></div></div><p class="demo-note">Original HD mini-game prototype · No account required</p></div></div>';
    document.body.append(modal);
    modal.addEventListener("click",e=>{if(e.target===modal||e.target.closest(".arcade-close"))closeArcade()});
  }
  $("#arcadeName").textContent=name+" · Star Catch";
  modal.classList.add("visible");
  const start=$("#arcadeStart"),target=$("#arcadeTarget"),stage=$("#arcadeStage");
  let score=0,time=20,timer=null;
  const scoreEl=$("#arcadeScore"),timeEl=$("#arcadeTime");
  function finish(){clearInterval(timer);timer=null;start.innerHTML='<span>✧</span><b>Time is up!</b><p>You scored '+score+' points.</p><button class="primary-btn" id="arcadeAgain">Play again</button>';start.classList.remove("hidden");target.classList.add("hidden");$("#arcadeAgain").onclick=begin}
  function begin(){score=0;time=20;scoreEl.textContent=score;timeEl.textContent=time;start.classList.add("hidden");target.classList.remove("hidden");move();timer=setInterval(()=>{time--;timeEl.textContent=time;if(time<=0)finish()},1000)}
  function move(){const maxX=Math.max(0,stage.clientWidth-58),maxY=Math.max(0,stage.clientHeight-58);target.style.left=(Math.random()*maxX)+"px";target.style.top=(Math.random()*maxY)+"px"}
  target.onclick=()=>{if(!timer)return;score++;scoreEl.textContent=score;move()};
  $("#arcadeGo").onclick=begin;
  modal._stop=()=>clearInterval(timer);
  modal._begin=begin;
}
function closeArcade(){const modal=$("#arcadeModal");if(!modal)return;if(modal._stop)modal._stop();modal.classList.remove("visible")}

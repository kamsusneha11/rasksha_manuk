const music=document.getElementById('music');
const musicBtn=document.getElementById('musicBtn');
const overlay=document.getElementById('musicOverlay');
const frame=document.getElementById('contentFrame');
const pages={home:'home.html',bond:'bond.html',memories:'memories.html',surprise:'surprise.html'};
function hideOverlay(){
    if(overlay)overlay.classList.add('hidden')
    }
async function startMusic(){
    if(!music)return false;
    try{music.volume=.7;
        await music.play();
        hideOverlay();
        if(musicBtn)musicBtn.textContent='🔊 Music Playing';
        return true
    }catch(e)
    {if(overlay)overlay.classList.remove('hidden');
        return false
    }
}
function loadPage(key){
    const page=pages[key]||pages.home;
    if(frame && !frame.src.endsWith('/'+page)) frame.src=page;
    document.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('active',a.dataset.page===page));
    window.scrollTo({top:0,behavior:'smooth'})
}
function route(){
    const key=(location.hash||'#home').slice(1).split('?')[0];loadPage(key)
}
window.addEventListener('hashchange',route);
window.addEventListener('load',()=>{route();
    startMusic()
});
['click','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,()=>startMusic(),{once:true}
));
if(musicBtn)musicBtn.addEventListener('click',e=>{e.stopPropagation();
    if(music.paused)startMusic();
    else{music.pause();musicBtn.textContent='🎵 Play Music'}
});
function tieRakhi(){
    const text=frame.contentDocument?.getElementById('tieText');
    if(text)text.textContent='❤️ Rakhi successfully tied! Our bond is forever! ❤️';
    if(frame.contentWindow?.createHearts)frame.contentWindow.createHearts();else createHearts()
    }
function createHearts(){
    for(let i=0;i<20;i++){
        const h=document.createElement('div');h.textContent='❤️';
        Object.assign(h.style,{position:'fixed',left:Math.random()*100+'%',bottom:'0',fontSize:Math.random()*25+20+'px',zIndex:'10000',pointerEvents:'none'});
        document.body.appendChild(h);h.animate([{transform:'translateY(0) scale(1)',opacity:1},{transform:'translateY(-100vh) rotate(360deg) scale(1.3)',opacity:0}],{duration:Math.random()*2000+2000,easing:'ease-out'});
        setTimeout(()=>h.remove(),4200)
    }
}
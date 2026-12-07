import {gameHTML} from './game-studio.js';

const styles=`
body{padding:0;background:#fffaf0;color:#263e50;font-family:system-ui,'Microsoft YaHei',sans-serif}
main{max-width:100%;min-height:100vh;padding:14px 16px;background:#fffaf0;border-radius:0}
h1{color:#263e50;font-size:21px;margin:0 0 6px}main>p:first-of-type{font-size:13px;line-height:1.6;color:#536575;margin:6px 0}
#start{min-height:40px;border-radius:11px;font-size:14px;font-weight:700;margin:5px;padding:8px 14px;box-shadow:0 3px 0 #284b60}
#info{background:#f1e5cd;color:#263e50;font-size:14px;font-weight:650;padding:9px;min-height:36px;margin:8px 0}
#extra{font-size:12px;line-height:1.6;color:#536575;margin:6px 0;min-height:0}footer{display:none}
#extra:empty{display:none}
canvas{width:min(100%,calc(100vh - 260px));height:auto;max-width:360px;margin:10px auto;border:1px solid #d8c8a9;border-radius:12px}
.arrows{display:flex;justify-content:center;gap:5px}.arrows button{font-size:21px;min-width:42px;min-height:40px;margin:0;padding:5px 9px;border-radius:9px}.arrows button[data-spot]{font-size:14px}
@media(min-width:600px) and (min-aspect-ratio:1.25/1){
 main{display:grid;grid-template-columns:minmax(180px,1fr) 185px;grid-template-rows:auto auto auto auto auto;column-gap:20px;align-content:center;align-items:center;padding:18px 22px}
 h1{grid-column:2;grid-row:1;font-size:20px}main>p:first-of-type{grid-column:2;grid-row:2;font-size:12px}
 #start{grid-column:2;grid-row:3}#info{grid-column:2;grid-row:4}.arrows{grid-column:2;grid-row:5;flex-wrap:wrap}
 #arrows{display:grid;grid-template-columns:repeat(3,42px)}#arrows [data-key=ArrowUp]{grid-column:2;grid-row:1}#arrows [data-key=ArrowLeft]{grid-column:1;grid-row:2}#arrows [data-key=ArrowDown]{grid-column:2;grid-row:2}#arrows [data-key=ArrowRight]{grid-column:3;grid-row:2}
 canvas{grid-column:1;grid-row:1/6;width:min(100%,calc(100vh - 60px));margin:auto}#extra{grid-column:1/3;grid-row:6}
 #info{margin:4px 0;padding:7px}#start{margin:3px 0}main>p:first-of-type{margin:3px 0}
 .arrows:has([data-spot]){flex-wrap:nowrap;gap:4px}.arrows button[data-spot]{padding:5px 7px;min-width:48px;font-size:13px;white-space:nowrap}
}
`;
export async function earthGameDocument(l,m,token='',storedHTML){
 let html=storedHTML||await gameHTML(l,{...m,settings:{...m.settings,title:m.title}});
 const richTower=html.includes('data-game="tower-defense-v2"')||html.includes('data-game="camp-game-v3"');
 const color=/^#[0-9a-f]{6}$/i.test(m.settings.color)?m.settings.color:'#326e91';
 const tower=l.programMode==='tower',skin=styles+`button{background:color-mix(in srgb, ${color} 65%,#153448);color:#fff}`+(tower?'canvas{max-width:600px;width:min(100%,calc(166.667vh - 434px))}@media(min-width:600px) and (min-aspect-ratio:1.25/1){canvas{width:min(100%,calc(166.667vh - 100px))}}':'');
 if(!richTower)html=html.replace('</head>',`<style>${skin}</style></head>`);
 if(token){const probe=`<script>(()=>{const token=${JSON.stringify(token).replaceAll('<','\\u003c')},rich=${richTower};let started=false,reported=false;
 window.addEventListener('message',ev=>{if(ev.source===parent&&ev.data?.token===token&&ev.data?.type==='earth-game-title'&&typeof ev.data.title==='string'){document.querySelector('h1').textContent=ev.data.title;document.title=ev.data.title;}});
 document.addEventListener('tower-shot',()=>{if(started&&!reported){reported=true;parent.postMessage({type:'earth-game-used',token},'*');}});
 document.addEventListener('camp-game-used',()=>{if(started&&!reported){reported=true;parent.postMessage({type:'earth-game-used',token},'*');}});
 document.addEventListener('click',ev=>{if(ev.target.closest('#start')){started=true;parent.postMessage({type:'earth-game-start',token},'*');if(rich)parent.postMessage({type:'earth-game-focus',token},'*');return;}if(!rich&&started&&ev.target.closest('[data-key],[data-spot],#board'))parent.postMessage({type:'earth-game-used',token},'*');});
 document.addEventListener('keydown',ev=>{if(rich&&ev.key==='Escape')parent.postMessage({type:'earth-game-unfocus',token},'*');if(!rich&&started&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(ev.key))parent.postMessage({type:'earth-game-used',token},'*');});})();<\/script>`;html=html.replace('</body>',probe+'</body>');}
 const csp=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">`;
 return html.replace('<head>','<head>'+csp);
}

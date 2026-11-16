import {earthCrop,earthRatio,earthCuts} from './earth-assets.js';
import {escapeHtml as e} from './state.js';
import {courseImageUpdates,freshCuts} from './course-image-updates.js';
const cuts={spring:[746,790,485,528],future:[760,776,503,520],games:[760,776,503,520]};
export function artPanel(l,panel=0){
 const replacement=courseImageUpdates[l.globalNumber];
 if(replacement){
  if([8,9].includes(l.globalNumber)){
   const baseX=l.globalNumber===8?776:0,baseY=l.globalNumber===8?520:0;
   const x=baseX+(panel%2?380:0),y=baseY+(panel>1?252:0);
   return {src:replacement.src,ratio:'380 / 252',crop:`width:${1536/380*100}%;height:${1024/252*100}%;left:${-x/380*100}%;top:${-y/252*100}%;`};
  }
  if(replacement.single)return {src:replacement.src,ratio:'3 / 2',crop:'width:100%;height:100%;object-fit:contain;left:0;top:0',single:true};
  const selected=replacement.panel,[left,right,top,bottom]=freshCuts,x=selected%2?right:0,y=selected>1?bottom:0,w=selected%2?1536-right:left,h=selected>1?1024-bottom:top;
  return {src:replacement.src,ratio:`${w} / ${h}`,crop:`width:${1536/w*100}%;height:${1024/h*100}%;left:${-x/w*100}%;top:${-y/h*100}%;`};
 }
 const key=l.artwork||l.art;
 if(key==='magnet')return {src:l.asset,ratio:'3 / 2',crop:'width:100%;height:100%;object-fit:contain;left:0;top:0',single:true};
 if(cuts[key]){const [left,right,top,bottom]=cuts[key],x=panel%2?right:0,y=panel>1?bottom:0,w=panel%2?1536-right:left,h=panel>1?1024-bottom:top;return {src:l.asset,ratio:`${w} / ${h}`,crop:`width:${1536/w*100}%;height:${1024/h*100}%;left:${-x/w*100}%;top:${-y/h*100}%;`};}
 return {src:l.asset,ratio:earthRatio(key,panel),crop:earthCrop(key,panel)};
}
export function artwork(l,panel=0,interactive=true,caption='课堂参考素材'){
 const a=artPanel(l,panel),inside=`<div class="earth-art earth-panel-${panel}" style="aspect-ratio:${a.ratio}"><img src="${a.src}" alt="${e(l.title)}参考素材" style="${a.crop}" loading="lazy"></div>`;
 return `<figure class="earth-picture annual-picture">${interactive?`<button class="image-zoom-trigger" type="button" data-image-zoom data-image-src="${a.src}" data-image-panel="${panel}" data-image-crop="${a.crop}" data-image-ratio="${a.ratio}" data-image-label="${e(l.title)}参考素材" aria-label="放大${e(l.title)}参考素材">${inside}</button>`:inside}${caption?`<figcaption>${e(caption)}${interactive?' · 点击放大':''}</figcaption>`:''}</figure>`;
}

// Homepage frames can change shape. SVG preserves the source crop's proportions
// without tying the illustration's height to the card's text or badges.
export function coverArtwork(l,panel=0){
 if(l.coverSrc)return `<div class="home-course-picture"><img class="home-single-cover" src="${e(l.coverSrc)}" alt="${e(l.title)}课程插画" loading="lazy"></div>`;
 const label=e(l.title+'课程插画'),key=l.artwork||l.art,replacement=courseImageUpdates[l.globalNumber],src=replacement?.coverSrc||replacement?.src||l.asset;
 if(replacement?.coverSrc||replacement?.single||(!replacement&&key==='magnet'))return `<div class="home-course-picture"><img class="home-single-cover" src="${src}" alt="${label}" loading="lazy"></div>`;
 const [left,right,top,bottom]=replacement?freshCuts:cuts[key]||earthCuts[key]||[768,768,512,512],selected=replacement?.panel??panel;
 const x=selected%2?right:0,y=selected>1?bottom:0,w=selected%2?1536-right:left,h=selected>1?1024-bottom:top;
 const clip=`home-cover-${l.id}-${panel}`;
 return `<div class="home-course-picture"><svg class="home-cover-svg" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}"><defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><image href="${src}" x="0" y="0" width="1536" height="1024" preserveAspectRatio="xMidYMid meet" clip-path="url(#${clip})"/></svg></div>`;
}

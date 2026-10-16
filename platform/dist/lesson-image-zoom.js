import {curriculumScenes} from './curriculum-scenes.js';
import {draftFor,patchDraft} from './state.js';
import {earthLessons} from './earth-lessons.js';
export function mountLessonImages(app,l){
 const triggers=[...app.querySelectorAll('[data-image-zoom]')];
 for(const image of app.querySelectorAll('.course-picture img,.magnet-comparison img')){
  if(image.closest('button'))continue;
  const button=document.createElement('button');button.type='button';button.className='image-zoom-trigger';button.setAttribute('aria-label',`放大${image.alt}`);button.setAttribute('aria-haspopup','dialog');button.dataset.imageSrc=image.getAttribute('src');button.dataset.imageLabel=image.alt;image.before(button);button.append(image);triggers.push(button);
 }
 if(l){
  const dialog=document.createElement('dialog');dialog.className='image-zoom-dialog';dialog.setAttribute('aria-labelledby','lesson-image-title');
  const header=document.createElement('div');header.className='image-zoom-header';const title=document.createElement('h3');title.id='lesson-image-title';const close=document.createElement('button');close.type='button';close.className='btn';close.textContent='关闭 ×';close.setAttribute('aria-label','关闭放大图片');header.append(title,close);const content=document.createElement('div');dialog.append(header,content);app.append(dialog);let opener;
  app.onclick=event=>{const button=event.target.closest('[data-image-zoom]');if(!button||!app.contains(button)||!dialog.isConnected)return;opener=button;title.textContent=button.dataset.imageLabel;content.replaceChildren();const image=document.createElement('img');image.src=button.dataset.imageSrc;image.alt=button.dataset.imageLabel;image.style.cssText='display:block;width:100%;height:auto;border-radius:12px';if(button.dataset.imagePanel!==undefined){const crop=document.createElement('div');crop.className=`earth-art earth-panel-${button.dataset.imagePanel}`;crop.style.aspectRatio=button.dataset.imageRatio;image.style.cssText=button.dataset.imageCrop;crop.append(image);content.append(crop);}else content.append(image);dialog.showModal();};
  close.onclick=()=>dialog.close();dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});dialog.addEventListener('close',()=>opener?.focus());
 }
 const c=curriculumScenes[l.id]?.quiz||earthLessons[l.id];if(!c)return;
 const feedback=app.querySelector('[data-earth-feedback]');
 const update=()=>{const answer=draftFor(l.id).moduleNotes?.earthAnswer;if(feedback)feedback.textContent=answer===undefined?'':answer===c.answer?c.feedback:'再看课堂材料，找与要求不一致的地方。';app.querySelectorAll('[data-earth-answer]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.earthAnswer)===answer)));};
 app.querySelectorAll('[data-earth-answer]').forEach(b=>b.onclick=()=>{const d=draftFor(l.id);patchDraft(l.id,{moduleNotes:{...d.moduleNotes,earthAnswer:Number(b.dataset.earthAnswer)}});update();});update();
}

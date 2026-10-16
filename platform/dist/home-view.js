import {coverArtwork} from './annual-visuals.js';
import {homeCourseCopy} from './home-course-copy.js';
import {homeCourseOutline} from './home-course-outline.js';
export function renderHome(s,t,course,done,next,tracks,assetPaths,e){
  const isLow=t.id==='low';
  const headline=isLow?'写诗、画画，<br><em>做四款小游戏。</em>':'做一款游戏，<br><em>拍一部自己的短片。</em>';
  const introduction=isLow?'先和AI一起写诗、读通知、发邀请，再画冰箱贴和古诗绘本，最后完成四款不同的小游戏。':'从玩法到角色、场景，完成森林探险；再从剧本到成片，拍出《芽芽守护小河》。';
  return `<section class="space-stage" data-space-track="${t.id}" aria-labelledby="space-title">
    <div class="space-backdrops" aria-hidden="true"><img class="${isLow?'is-active':''}" src="./assets/space-earth.png" alt=""><img class="${!isLow?'is-active':''}" src="./assets/space-mars.png" alt=""></div>
    <div class="space-vignette" aria-hidden="true"></div>
    <div class="space-hero-content">
      <div class="space-kicker"><span class="space-kicker-mark"></span> 星芽 AI 创作营 <span class="space-kicker-divider">/</span> ${t.name} · ${course.length} 节课</div>
      <h1 id="space-title">${headline}</h1>
      <div class="space-rule" aria-hidden="true"></div>
      <p class="space-lede">${introduction}</p>
      <div class="space-actions"><a class="space-primary" href="#lesson/${next.id}/m/0" aria-label="${done?'继续我的创作':'开始创作'} →">${done?'继续创作':'开始创作'} <span aria-hidden="true">↗</span></a><a class="space-secondary" href="#courses" data-scroll-route>查看 ${course.length} 节课程 <span aria-hidden="true">↓</span></a></div>
      <div class="space-progress"><span>${t.audience}</span><span>已完成 ${done} / ${course.length} 课</span><div class="space-progress-track" role="progressbar" aria-label="课程完成进度" aria-valuemin="0" aria-valuemax="${course.length}" aria-valuenow="${done}"><i style="width:${done/course.length*100}%"></i></div></div>
    </div>
    <div class="space-paths" aria-label="选择课程">
      ${Object.values(tracks).map(track=>`<button class="space-path ${track.id===t.id?'is-active':''}" type="button" data-track="${track.id}" aria-pressed="${track.id===t.id}"><img src="./assets/planet-${track.id==='low'?'earth':'mars'}.png" alt=""><span class="space-path-copy"><small>${track.id==='low'?'EXPLORE 01':'EXPLORE 02'}</small><strong>${track.name}</strong><span>${track.id==='low'?'文字 · 图像 · 小游戏':'游戏 · 短片 · 结业'}</span></span><span class="space-path-arrow" aria-hidden="true">↗</span></button>`).join('')}
    </div>
    <a class="space-scroll" href="#courses" data-scroll-route aria-label="向下查看课程路线"><span aria-hidden="true">↓</span></a>
  </section>
  <div class="home-route" id="course-route"><div class="route-heading"><div><span class="eyebrow">YOUR LEARNING JOURNEY</span><h2>${t.name} · ${course.length}节主题课</h2></div><p>${isLow?'第1–16课':'第17–32课'}</p></div>
    <section class="course-grid" aria-label="${t.name}课程列表">${course.map((l,i)=>{const copy=homeCourseCopy[l.globalNumber],outline=homeCourseOutline[l.globalNumber];return `<a class="lesson-card" href="#lesson/${l.id}/m/0"><div class="lesson-art tone-${i%4} annual-cover">${coverArtwork(l,copy.panel)}<span class="number">${String(l.globalNumber).padStart(2,'0')}</span><span class="label">${e(l.type)}</span></div><div class="lesson-body"><div class="lesson-card-overline">全年第${String(l.globalNumber).padStart(2,'0')}课 <span>·</span> ${e(l.group)}</div><h3>${e(copy.title)}</h3><p class="course-subtitle">${e(outline.subtitle)}</p><ul class="course-points">${outline.points.map(point=>`<li>${e(point)}</li>`).join('')}</ul><p class="course-result"><strong>成果：</strong>${e(l.outcome)}</p><div class="lesson-meta"><span>${s.progress[l.id]?.status==='completed'&&s.progress[l.id]?.contentVersion===l.contentVersion?(s.progress[l.id]?.completionMode?.endsWith('-practice')?'练习完成 ✓':'已完成 ✓'):'看看这课'}</span><span aria-hidden="true">↗</span></div></div></a>`;}).join('')}</section>
    <p class="status-line">地球班9–14岁，火星班12–16岁。草稿与作品保存在当前设备。</p>
  </div>`;
}

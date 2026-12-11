import {coverArtwork} from './annual-visuals.js';
import {homeCourseCopy} from './home-course-copy.js';
import {homeCourseOutline} from './home-course-outline.js';
import {nextModules} from './next-course-data.js';
import {yearRoute} from './course-blueprint.js';
import {lessonEntry} from './next-introductions.js';
import {canAccessLesson} from './account-client.js';

export function renderHome(s,t,course,done,next,tracks,assetPaths,e){
  const isLow=t.id==='low';
  const introduction=isLow?'先看看AI怎样写、怎样认、怎样学，再把它用在校园生活里。写诗、做广播、画绘本，做出能操作的小工具。':'做一款完整游戏，整理资料和数据，再拍一部守护小河的短片。先弄明白怎样工作，再亲手做、打开看。';
  return `<section class="camp-hero space-stage" data-space-track="${t.id}" aria-labelledby="camp-title">
    <div class="camp-hero-inner">
      <div class="camp-hero-copy">
        <p class="camp-kicker"><span aria-hidden="true">✦</span> 团团点点 · AI动手创作系列</p>
        <h1 id="camp-title"><span>团团点点</span><strong>AIGC训练营</strong></h1>
        <p class="camp-tagline">有了好点子，<br>就和AI一起做出来。</p>
        <p class="camp-introduction">${introduction}</p>
        <div class="camp-actions"><a class="btn primary" href="${lessonEntry(next)}">${done?'继续我的作品':'开始第一件作品'} <span aria-hidden="true">↗</span></a><a class="camp-course-link" href="#courses" data-scroll-route>看看这学期的课 <span aria-hidden="true">↓</span></a></div>
        <div class="camp-progress"><span>${t.audience}</span><span>已完成 ${done} / ${course.length} 课</span><progress value="${done}" max="${course.length}" aria-label="课程完成进度"></progress></div>
      </div>
      <figure class="camp-hero-picture"><img src="./assets/brand/hero-workshop.webp" alt="团团和云朵机器人点点在创作桌前，用电脑做游戏，墙上挂着绘本、冰箱贴与故事分镜" fetchpriority="high" width="1536" height="1024"><figcaption><span>团团出点子</span><b aria-hidden="true">＋</b><span>点点来帮忙</span></figcaption></figure>
    </div>
    <div class="camp-track-tabs" aria-label="选择课程">
      ${Object.values(tracks).map(track=>`<button class="camp-track ${track.id===t.id?'is-active':''}" type="button" data-track="${track.id}" aria-pressed="${track.id===t.id}"><img src="./assets/brand/${track.id==='low'?'tuantuan':'diandian'}.webp" alt="" width="80" height="100"><span class="camp-track-copy"><small>${track.id==='low'?'第01–16课 · 9–14岁':'第17–32课 · 12–16岁'}</small><strong>${track.name}</strong><span>${track.id==='low'?'认识AI，学会用，动手做':'做项目、用数据、拍短片'}</span></span><span class="camp-track-arrow" aria-hidden="true">↗</span></button>`).join('')}
    </div>
  </section>
  <div class="home-route" id="course-route"><div class="route-heading"><div><span class="eyebrow">从小练习，到完整作品</span><h2>${t.name} · ${course.length}节主题课</h2></div><p>${isLow?'第1–16课':'第17–32课'}</p></div>${course[0]?.curriculumRevision?`<nav class="year-route" aria-label="本学期学习路线">${nextModules.filter(x=>(isLow?x.end<=16:x.start>=17)).map(x=>`<a href="${lessonEntry(course.find(l=>l.globalNumber===x.start))}"><span>${String(x.start).padStart(2,'0')}—${String(x.end).padStart(2,'0')}</span><strong>${e(x.name)}</strong><b aria-hidden="true">→</b></a>`).join('')}</nav>`:yearRoute(t.id)}
    <section class="course-grid" aria-label="${t.name}课程列表">${course.map((l,i)=>{const copy=l.curriculumRevision?{title:l.title,panel:0}:homeCourseCopy[l.globalNumber],outline=l.curriculumRevision?{subtitle:l.subtitle||l.conceptQuestion,points:l.goals}:homeCourseOutline[l.globalNumber];const locked=!canAccessLesson(l.globalNumber);return `<a class="lesson-card${locked?' is-locked':''}" href="${lessonEntry(l)}"${locked?' data-locked-lesson="'+l.globalNumber+'"':''}><div class="lesson-art tone-${i%4} annual-cover">${coverArtwork(l,copy.panel)}<span class="number">${String(l.globalNumber).padStart(2,'0')}</span><span class="label">${e(l.type)}</span></div><div class="lesson-body"><div class="lesson-card-overline">全年第${String(l.globalNumber).padStart(2,'0')}课 <span>·</span> ${e(l.group)}</div><h3>${e(copy.title)}</h3><p class="course-subtitle">${e(outline.subtitle)}</p><ul class="course-points">${outline.points.map(point=>`<li>${e(point)}</li>`).join('')}</ul><p class="course-result"><strong>成果：</strong>${e(l.outcome)}</p>${l.availability?`<span class="nc-home-availability">${e(l.availability)}</span>`:''}<div class="lesson-meta"><span>${locked?'🔒 登录后学习':s.progress[l.id]?.status==='completed'&&s.progress[l.id]?.contentVersion===l.contentVersion?(s.progress[l.id]?.completionMode?.endsWith('-practice')?'练习完成 ✓':'已完成 ✓'):'看看这课'}</span><span aria-hidden="true">${locked?'→':'↗'}</span></div></div></a>`;}).join('')}</section>
    <p class="status-line">地球班9–14岁，火星班12–16岁。草稿与作品保存在当前设备。</p>
  </div>
  <section class="camp-friends" aria-labelledby="camp-friends-title"><div><span class="eyebrow">认识你的创作伙伴</span><h2 id="camp-friends-title">团团有想法，点点来帮忙。</h2><p>你来决定想做什么，AI帮着写、画和制作。<br>作品好不好，还要自己打开看、动手试。</p></div><article><img src="./assets/brand/tuantuan.webp" alt="穿橙色上衣和蓝色背带裤的团团" loading="lazy" width="100" height="150"><div><h3>团团</h3><p>爱问问题，也爱试新点子。<br>不满意？把想改的地方说清楚。</p></div></article><article><img src="./assets/brand/diandian.webp" alt="带紫色天线和蓝色爱心屏幕的点点" loading="lazy" width="100" height="150"><div><h3>点点</h3><p>写诗、画画、做程序的小帮手。<br>偶尔也会出错，一起检查才放心。</p></div></article></section>`;
}


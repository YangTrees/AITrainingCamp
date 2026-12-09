// 第29–32课课堂情境插画与导语。
// 插画由 AI 依据项目既有的「29–32 模块四格插画」生成，已裁去平台角标并本地化；
// 团团＝深色蓬松短发／橙色上衣／蓝色背带裤，点点＝白云机器人／深蓝面屏／紫色圆球天线／蓝色爱心。
// 这些只是课堂情境示意，不是真实作品截图，也不是学生作品。
export const lessonScenes = {
  29: {
    src: './assets/lesson-illustrations/lesson-29-detective.webp',
    alt: '团团拿放大镜比对桌上的照片与公告，点点举着三张空白资料卡，旁边是显示风景图的笔记本电脑',
    kicker: '第29课 · 当一回AI侦探',
    title: '一张「惊人的图」，先别急着信',
    story: '群里传来一张看起来很真实的照片，同学们都说「这肯定是真的」。团团把放大镜往照片上一放，点点却先摊开三张空白资料卡：「先别急，我们得找找它从哪来、和哪句话对不上、还缺什么没查到。」桌上那份公告还没读完呢——今天，判断要靠依据，不靠「看起来像」。',
    cues: [
      '找一找：桌上哪些东西能当依据，哪些只是「看起来像真的」？',
      '想一想：如果后来又送来一条新消息，原来的结论要不要改？',
      '记住：查不到就写「还不能确定」，这不是答错。'
    ]
  },
  30: {
    src: './assets/lesson-illustrations/lesson-30-credits.webp',
    alt: '团团坐在书桌前整理自己的画、翻过去的相框和一张音乐卡，点点拿着记录板，脚边趴着一只橘猫',
    kicker: '第30课 · 给AI作品办一张说明卡',
    title: '分享之前，先给作品办一张「身份证」',
    story: '团团把自己画的那张图摆到桌中间，正要贴进纪念册，点点却把一张相框轻轻翻了过去：「这是同学的照片，我们问过他了吗？」还有一段说不清来源的音乐，被推到桌角等着确认。团团挠挠头，拿起空白说明卡——原来做一件作品，除了好看，还要说清材料从哪来、自己做了哪些选择。',
    cues: [
      '找一找：桌上哪样材料可以直接用，哪样要先问一声？',
      '想一想：说明卡里写「我亲手画的」，但其实工具帮了忙，该怎么改？',
      '记住：住址、电话不用写进作品；来源和同意情况才要写清。'
    ]
  },
  31: {
    src: './assets/lesson-illustrations/lesson-31-album.webp',
    alt: '团团按下笔记本电脑纪念册里的星星按钮，一颗小金星跳出来；点点抱着一摞文件，桌上有睡着的橘猫',
    kicker: '第31课 · 制作互动学习纪念册',
    title: '纪念册翻开了，按钮真的能点吗？',
    story: '屏幕上四格排得整整齐齐：小诗、家乡图案、打招呼短片、森林小游戏。团团伸手按下那颗圆圆的星星按钮——啪，一颗小金星跳了出来！点点抱着一摞文件在旁边提醒：「别只看封面漂亮，每一格都要点开，下载后还能打开才算数。」',
    cues: [
      '找一找：四格里哪几格是真作品，哪一处可能只是好看的封面？',
      '想一想：短片那一格点开没反应，说明缺了什么？',
      '记住：入口和资源一对上，才叫「会回应的纪念册」。'
    ]
  },
  32: {
    src: './assets/lesson-illustrations/lesson-32-exhibition.webp',
    alt: '云上四座悬浮岛展区由星星连成参观路线，团团在入口举小旗当讲解员，点点指向返回路牌',
    kicker: '第32课 · 办一场能参观的AI作品展',
    title: '第一次来的同学，能自己走完吗？',
    story: '云朵上浮着四座小岛，书、画、影像和游戏各占一座，星星连成一条弯弯的参观路。团团举着小旗站在入口当讲解员，点点指了指「返回」路牌——可第一次来的同学还是会犹豫：下一步往哪走？今天要请一位同学真的走一遍，把他卡住的地方记下来，只改那一处。',
    cues: [
      '找一找：从入口到看完作品再回目录，路上有几处需要指路？',
      '想一想：只问「好不好看」，能知道同学卡在哪一步吗？',
      '记住：把「很酷」换成一个能动手改的具体建议。'
    ]
  }
};

export function lessonScene(n) {
  return lessonScenes[n] || null;
}

export function sceneCard(n, escape) {
  const scene = lessonScene(n);
  if (!scene) return '';
  const e = escape || (value => String(value));
  return `<section class="nc-story-scene" data-lesson-scene="${n}" aria-label="本课情境：${e(scene.title)}"><figure><button type="button" class="project-image" data-project-zoom aria-label="放大本课情境插画：${e(scene.title)}"><img src="${e(scene.src)}" alt="${e(scene.alt)}" loading="lazy"></button><figcaption>课堂情境 · 团团和点点</figcaption></figure><div class="nc-story-copy"><span class="nc-story-kicker">${e(scene.kicker)}</span><h3>${e(scene.title)}</h3><p class="nc-story-text">${e(scene.story)}</p><div class="nc-story-cues"><b>看图找一找</b><ol>${scene.cues.map(c => `<li>${e(c)}</li>`).join('')}</ol></div><p class="nc-source">插画是课堂情境示意，不是真实作品截图；由 AI 依据本项目 29–32 模块插画生成，已裁去平台角标并保存到本地。</p></div></section>`;
}

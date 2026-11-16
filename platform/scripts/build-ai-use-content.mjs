import {imageSpecs,gameSpecs} from '../dist/project-studio-model.js';
import {writeFile} from 'node:fs/promises';
import {aiUseCourses,aiUsePages} from '../dist/ai-use-courses.js';
const content={},docs=['# 全年32课：五环节逐课教学设计','','版本10.0.0。地球班第1–16课，火星班第17–32课。第13–16课为四款独立小游戏；第17–20课共做森林探险游戏；第25–28课共做守护小河短片。孩子通过提示词使用AI，不要求改代码。课堂示例与本地程序明确标注来源；真实AI接口待选定。',''];
for(const [id,c] of Object.entries(aiUseCourses)){
 const label=`${c.track==='low'?'地球班':'火星班'} 第${String(c.globalNumber).padStart(2,'0')}课`;
 const bodies=[`${c.type}：${c.title}。${c.task}\n\n这节课要学会：\n${c.skills.map((x,i)=>`${i+1}. ${x}`).join('\n')}`,`参考：${c.example}\n我提出要求：${c.first}\n收到的示例：${c.result}\n我注意到：${c.issue}\n继续说：${c.follow}\n新的示例：${c.changed}`,c.guide.join('\n'),`填好自己的选择，输入提示词，打开实际结果再检查。${c.kind==='program'?'直接试玩，不需要阅读或改代码。':c.kind==='video'?'播放实际视频，静态图不能代替动作视频。':''}按需要继续说“${c.follow}”，然后保存本课完整作品。`,c.checks.map(x=>'• '+x).join('\n')];
 if(c.id==='earth-01'){
  bodies[3]='选一个校园主题，查看对应要求，载入课堂预置诗稿。用“第三行改成“……”，其他三行保持原样。”试排自己的诗句。这里只按原文换句，不会调用AI或理解自由续写。也可以带入其他工具的四行诗，或自己写一首。给诗卡起名、选底色，并在版本中比较选择。';
  bodies[4]='读一遍选定的四行诗，检查是否表达了自己的想法。满意即可保存诗卡，不强制修改或写心得。作品集中可直接阅读、继续制作、下载离线诗卡与完整编辑备份。课堂样例与外部诗稿分别标注来源；完成的是本课练习，不代表已经使用真实AI。';
 }
 if(c.id==='earth-02'){
  bodies[3]='选四字祝福和收件人，载入课堂藏头诗或带入自己的四行诗。用明确的换句要求试排，再逐行读首字；首字标红时继续调整，四行首字正确以后还要读整句。这里不会自动续写。';
  bodies[4]='读出四行首字，确认组成自己的祝福；选定版本，起名并保存藏头诗卡。作品可下载、备份和继续制作，不要求写心得。';
 }
 if(c.id==='earth-03'){
  bodies[3]='从科学展、好书分享会、纸飞机挑战中选一份模拟通知，载入待核对的重点卡。点击找出处查看原文，保留时间、地点和物品，删掉没有依据的礼物和报名。每次修改都保留版本。当前操作为本地课堂演示，没有调用AI提取自由文本。';
  bodies[4]='确认三条重点来自原通知，没有多加的消息。给重点卡起名并保存，供第04课实际带入邀请。';
 }
 if(c.id==='earth-04'){
  bodies[3]='读取第03课已保存重点卡；没有时使用明确标注的课堂通知。填写同学昵称、选择语气，以本地固定模板排一版邀请，比较不同语气版本。要求可以复制，真实AI调整语气待接入。';
  bodies[4]='逐项对照原通知核对日期时间、地点和物品，勾选已检查的三项后保存邀请卡；不添加星期、奖品和报名安排。';
 }
 if(c.track==='low'&&c.globalNumber>=5&&c.globalNumber<=16){
  const spec=imageSpecs[c.globalNumber]||gameSpecs[c.globalNumber];bodies[2]=spec.steps.map(([title,body],i)=>(i+1)+'. '+title+'：'+body).join('\n');
  bodies[3]=c.kind==='image'?'填写本课选择，把选择带入标准提示词；使用本课参考图或上传自己的图片，逐张配文字，查看实际排版。图片可放大，来源分别标注。修改提示词不会自动生成或修改图片；自由创作待AI接口接入。保留喜欢的版本，按需要换图或调整排版。':'打开实际游戏，按开始试玩。用文字提出本页支持的修改，再比较新旧版本。自由要求会保留并说明暂不能执行，不冒充AI已经生成。代码默认收起，孩子直接看效果。';
  bodies[4]=c.kind==='image'?'对照本课三项目标检查实际图文作品，勾选核对过的内容后直接保存。不要求补写心得。作品集可直接打开完整作品、下载离线HTML、下载单张图片与含原图的编辑备份。':'试玩当前版本，对照本课三条规则检查，再保存可运行程序。作品集可继续试玩，下载离线游戏和编辑备份；后续修改草稿不会改变已经保存的版本。';
 }
 if(c.globalNumber>=17&&c.globalNumber<=20){
  bodies[3]='打开完整游戏，按本课目标试玩。第17课保存玩法卡，第18课比较两位主角，第19课试走路线和切换场景，第20课检查纸箱大王、星门与重开。项目设计卡自动带入前课内容；学生已经填写的本课记录不覆盖。修改区只执行页面给出的本地示例要求，自由玩法要求留待真实AI接入。';
  bodies[4]='按本课三项要求检查实际游戏。点击“收进本课作品”会同时保存独立游戏和项目设计卡。下载后重新打开确认；正式公开发布由教师组织。';
 }
 if(c.globalNumber===26)bodies[3]='打开“第25课的剧本”，带入四段文字。未修改的分镜说明可沿用剧本，学生已经改过的说明、图稿和来源保留。先确定角色和固定河岸，再完成四格分镜；可放入自己的图或本课样例。';
 if(c.globalNumber===27)bodies[3]='打开“第26课的角色、场景与分镜”，对照实际参考图逐镜制作。四段依次为发现瓶子4秒、找伙伴4秒、捡起并分类8秒、干净的小河4秒。前课旁白可带入未修改的字幕，已有视频和自改字幕保留。第三镜头要拍清捡起和放进分类箱的完整过程。';
 const text=`## ${label}｜${c.type}：${c.title}\n\n板块：${c.group}\n\n成果：${c.outcome}\n\n${aiUsePages.map((p,i)=>`### ${p}\n\n${bodies[i]}`).join('\n\n')}\n\n### 标准提示词\n\n${c.prompt}\n\n### 继续提出要求\n\n${c.follow}\n\n${c.sourceExtras?'### 本课资料\n\n'+c.sourceExtras+'\n\n':''}教师提示：${c.projectStep?'本课是连续项目第'+c.projectStep+'步，保留前一步作品与学生自己的选择。':c.group==='独立小游戏'?'本课独立完成一款可试玩小游戏，不依赖上一课代码。':'当堂完成本课作品。'}真实工具待接入，预置素材和本地程序均说明来源。`;
 content[id]={theme:c.title,title:c.title,task:c.task,label,skills:c.skills,outcome:c.outcome,pages:aiUsePages.map((name,i)=>({name,body:bodies[i]})),shortPrompt:c.prompt,prompt:c.prompt,continuation:['继续提出要求',c.follow],repairPrompt:c.follow,sourceExtras:c.sourceExtras||'',steps:c.guide.map((body,i)=>({title:['说清想法','亲自操作','检查并保存'][i],body})),toolRows:c.guide.map((body,i)=>[String(i+1),body]),checks:c.checks,standard:c.checks.join('；'),boundary:'打开实际结果，再决定采用什么或继续修改什么。',extension:'用自己的想法完成创意版本。',teacherText:text,planText:text};docs.push(text,'');
}
await writeFile(new URL('../dist/teaching-content.js',import.meta.url),`// Generated annual teaching content.\nexport const teachingContent=${JSON.stringify(content,null,2)};\n`);
const document=docs.join('\n');await writeFile(new URL('../content/09-用AI完成作品-五环节逐课设计.md',import.meta.url),document);await writeFile(new URL('../../课程设计/09-用AI完成作品-五环节逐课设计.md',import.meta.url),document);
console.log(`Generated ${Object.keys(content).length} courses, ${Object.keys(content).length*5} learning pages.`);

import {readFile,writeFile} from 'node:fs/promises';
import {earthClassroomIds,earthTasks,earthKind,initialEarth,earthGamePrompt} from '../dist/earth-classroom-model.js';
import {lessonById,lessons,tracks,workspaceNames} from '../dist/course-data.js';
import {classroomTasks} from '../dist/classroom-model.js';
import {textPrompt} from '../dist/text-studio-model.js';
import {imagePrompt} from '../dist/project-studio-model.js';
import {homeCourseOutline} from '../dist/home-course-outline.js';
import {learningFocus} from '../dist/course-blueprint.js';
const file=new URL('../dist/teacher-notes.json',import.meta.url),notes=JSON.parse(await readFile(file,'utf8'));
const teaching={
 2:'先读四行首字，再选祝福。展示随祝福和昵称变化的标准提示词，孩子可以复制；自定义内容不假装已由AI生成。只换一句时，要留住这句的第一个字。允许保留满意的版本，也允许带入自己的四行诗；不要求孩子写代码。',
 3:'练习卡有意多出礼物和报名两条信息。逐条回通知找证据，不把预置错误说成实时AI犯错。删除后对照三条原文消息。',
 4:'优先沿用孩子在第3课保存的通知。收件人用昵称；换语气时不改活动事实。最后对照时间、地点和要带的东西。',
 5:'先找齐三处公共景物。样图是深圳，其他城市必须换成对应图片；城市名排在图外。只写公共景物，不写家庭地址。',
 6:'保留一处真实地标，添一处孩子自己的发明。把新设施放在哪里、能做什么写到图外，说明这是未来想象。',
 7:'先读懂《静夜思》的诗句，再说人物动作。课堂图对应举头望明月；选其他诗句要换图，原诗和作者另行排版。',
 8:'《春晓》按醒来、听鸟、回想昨夜、看落花分成四格。每次只给当前一格的作画要求，切换画格时保留各格自己的提示词。一格一格放图并检查人物一致，第三格用回忆边框说明时间变化。',
 9:'四种表情分别选图，保留团团的发型和衣着。用身体动作和表情认心情，不只靠文字标签。',
 10:'从校园需要出发，选三件不同工具。先看背包全貌，再分别检查每件工具。图旁的用途要和孩子的选择对应。',
 11:'海报要看清基地、守护者和怪物。让孩子试标题上下位置，不把字体效果当作唯一评价。',
 12:'延续第11课画风，每张只放一个游戏对象。分别检查角色、怪物、道具；作品页可单独下载图片。',
 14:'实际按开始和箭头试玩。用自然语言改速度后再比较；不讲变量、函数或要求孩子编辑代码。',
 15:'先试墙不能穿，再找三球和星门的关系。通过提示词换名字或颜色，修改后重新试玩。',
 16:'先选塔和建塔位置，开启一波怪物，观察炮塔瞄准、子弹飞行、命中后掉血。比较三种塔、金币升级与收回的取舍，再用提示词改变开局金币或怪物快慢。不要求孩子改代码。六波全部结束且基地还有心才获胜；建塔后没有射击不能算已试玩。'
};
for(const id of earthClassroomIds){const l=lessonById(id),{model}=initialEarth(l),kind=earthKind(l);notes[id]=`${l.title}\n任务式课堂 · 内容版本 ${l.contentVersion}\n\n课程目标：\n${homeCourseOutline[l.globalNumber].points.map(x=>'• '+x).join('\n')}\n\n本课认识AI：${learningFocus[l.globalNumber]}\n\n完成检查：\n${l.checks.map(x=>'• '+x).join('\n')}\n\n${earthTasks[l.globalNumber].map(([title,guide],i)=>`${i+1}. ${title}\n当屏引导：${guide}`).join('\n\n')}\n\n陪伴要点：${teaching[l.globalNumber]}\n\n标准提示词：${kind==='text'?textPrompt(model):kind==='image'?imagePrompt(l,model):earthGamePrompt(l)}\n\n当前能力：课堂示例、图片排版、指定文字修改和本地游戏均有明确来源。真实模型未接入，自由要求不得冒充已完成。图片内容与参考图不一致时，在选图阶段立即提醒，并提供换入新图或按参考练习；恢复前保留原想法。保留孩子的旧稿、换入图片和版本；保存后重新打开实际作品。`;}
await writeFile(file,JSON.stringify(notes,null,2)+'\n');
await writeFile(new URL('../dist/course-manifest.json',import.meta.url),JSON.stringify({schemaVersion:1,contentVersion:'12.0.0',mode:'experience',tracks,workspaceNames,lessons:lessons.map(l=>({...l,...(l.track==='low'?{classroom:{mode:'continuous-task',tasks:classroomTasks[l.id]||earthTasks[l.globalNumber]}}:{})}))},null,2)+'\n');

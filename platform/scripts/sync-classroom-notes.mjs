import {readFile,writeFile} from 'node:fs/promises';
import {classroomTasks,poemRequest,wheelRequest,defaultItems} from '../dist/classroom-model.js';
import {lessonById} from '../dist/course-data.js';
const file=new URL('../dist/teacher-notes.json',import.meta.url),notes=JSON.parse(await readFile(file,'utf8'));
const details={
 'earth-01':[
  '展示两份不同写法的四行诗。让孩子点一句喜欢的，允许选择“我想写别的”。不要把审美选择判为对错。',
  '选三样校园事物，读懂完整要求。课堂模式仅提供三组明确标注的预置诗稿；编辑任意要求不触发虚假生成。孩子可带入外部工具写的诗或自己的诗。',
  '点选作品中的一句。用一段不改动学生作品的示范，讲清“原来写什么、我怎么说、后来怎样变”。孩子可以只说想法，不必写心得。',
  '通过“第几行改成……，其他三行先保留”实际替换句子。演示按原文替换，不是自由生成。标出实际变化，保留所有旧版。满意的作品允许保留。',
  '给诗起标题，署名使用昵称即可。保存完整诗稿、来源、要求与修改历史，下载文本、诗卡和编辑备份。成果是孩子确认的四行诗，配图不作必做。'
 ],
 'earth-13':[
  '直接玩一个六选项转盘，观察固定指针、开始、停止和结果。未实际转动不能依靠点击继续完成任务。',
  '让孩子决定用途并写六个短选项。重复项会占多个扇区，避免把这种转盘称为等概率选项。不要提供同学真实信息。',
  '把选项、启动、停止、结果、再次使用说在一段要求里。当前按固定程序试做，没有调用大模型；自由改动的要求只保存、不冒充实现。',
  '实际转动，自己看指针和结果是否相同。使用独立、清楚标注的问题示例练习反馈，不故意损坏学生程序。反馈要说操作、实际情况和希望的行为。',
  '用提示词修改按钮文字、颜色或本轮不重复。程序确实执行对应改动；含不支持部分的复合请求整条拒绝，保留原作品。修改后再试玩。',
  '选好版本，再转一次，保存可运行程序与编辑记录。可下载独立 HTML 离线运行；不重复模式抽完一轮会停止，重新开始恢复六项。始终默认隐藏代码。'
 ]
};
for(const id of Object.keys(details))notes[id]=`${lessonById(id).title}\n任务式课堂 · 内容版本 11.0.0\n\n本课在一个持续的作品区中完成，任务切换保留作品与版本；学习目标、示例、操作、练习和结果穿插在过程内。\n\n${classroomTasks[id].map(([title,prompt],i)=>`${i+1}. ${title}\n当屏讲述：${prompt}\n教师陪伴：${details[id][i]}`).join('\n\n')}\n\n标准提示词：${id==='earth-01'?poemRequest('morning'):wheelRequest(defaultItems)}\n\n修改要求示范：${id==='earth-01'?'第三行改成“铃声叮叮叫我早”，其他三行先保留。':'按钮改成“帮我选一个”，本轮不重复。'}\n\n验收：孩子能指出自己的一个决定，看见实际变化，保存并重新打开作品。示范模式只证明课堂练习完成，不能声称使用了真实 AI。`;
await writeFile(file,JSON.stringify(notes,null,2)+'\n');

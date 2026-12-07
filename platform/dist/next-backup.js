// Only the selected new-course snapshot is restored. Existing drafts and works remain intact.
import {nextLessonById} from './next-course-data.js';
export function fileReferences(value){const refs=new Map();function walk(x){if(!x||typeof x!=='object')return;if(typeof x.id==='string'&&typeof x.mime==='string'&&typeof x.name==='string'&&Number.isFinite(x.size))refs.set(x.id,x);for(const v of Object.values(x))walk(v);}walk(value);return [...refs.values()];}
export function remapFiles(value,map){if(!value||typeof value!=='object')return value;if(value.id&&map[value.id]&&value.mime)return structuredClone(map[value.id]);if(Array.isArray(value))return value.map(v=>remapFiles(v,map));return Object.fromEntries(Object.entries(value).filter(([k])=>!['__proto__','prototype','constructor'].includes(k)).map(([k,v])=>[k,remapFiles(v,map)]));}
export function validateBackup(v,lessonId){
 const lesson=nextLessonById(lessonId);if(!lesson||v?.revision!==lesson.curriculumRevision||v?.artifact?.nextModel?.contentKey!==lesson.contentKey)throw Error('这份备份的课程版本或任务不对应。');
 if(v?.format!=='tuantuan-next-course-1'||v.lessonId!==lessonId||v.artifact?.lessonId!==lessonId||!v.artifact.nextCourse||v.artifact.nextModel?.schema!==1||v.artifact.nextModel.lessonId!==lessonId||typeof v.artifact.title!=='string'||v.artifact.title.length>100)throw Error('请选择本课导出的编辑备份。');
 if(!v.files||typeof v.files!=='object'||Object.keys(v.files).length>150)throw Error('备份文件目录不正确。');
 for(const ref of fileReferences(v.artifact)){const f=v.files[ref.id];if(!f||typeof f.name!=='string'||f.mime!==ref.mime||typeof f.data!=='string'||!f.data.startsWith('data:'+f.mime+';base64,')||f.data.length>29*1024*1024)throw Error('备份中有缺失或不正确的原文件。');}
 return true;
}

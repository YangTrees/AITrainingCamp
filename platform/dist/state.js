export const STORAGE_KEY='xingya-camp-v1';
export const freshState=()=>({schemaVersion:1,curriculumVersion:10,track:'low',progress:{},drafts:{},archivedDrafts:{},artifacts:[],projects:{},lastLesson:null});
let memory=freshState(),memoryOnly=false;
const moved={3:5,4:6,5:7,6:8,7:9,8:10,9:11,10:12,11:13,13:14,15:16};
function migrateCurriculum(value){
 if(value.curriculumVersion>=10)return value;
 const destination=id=>{const match=/^earth-(\d{2})$/.exec(id);if(match){const n=Number(match[1]);return n<=2?id:moved[n]?`earth-${String(moved[n]).padStart(2,'0')}`:null;}if(/^mars-(17|18|2[1-4]|29|30|31|32)$/.test(id))return id;return id.startsWith('mars-')?null:id;};
 const drafts={},progress={},archivedDrafts={...(value.archivedDrafts||{})};
 for(const [id,draft]of Object.entries(value.drafts)){const next=destination(id);if(next&&!drafts[next])drafts[next]=draft;else archivedDrafts[id]=draft;}
 for(const [id,item]of Object.entries(value.progress)){const next=destination(id);if(next)progress[next]=item;}
 const artifacts=value.artifacts.map(a=>{const next=destination(a.lessonId);return next?{...a,lessonId:next}:{...a,legacyLessonId:a.lessonId,lessonId:'archive-'+a.lessonId};});
 const migrated={...value,curriculumVersion:10,drafts,progress,archivedDrafts,artifacts,lastLesson:destination(value.lastLesson||'')};
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));}catch{}
 return migrated;
}
export function readState(){if(memoryOnly)return memory;try{const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');if(!value||value.schemaVersion!==1||!Array.isArray(value.artifacts)||typeof value.progress!=='object'||!value.progress||typeof value.drafts!=='object'||!value.drafts)return freshState();return {...freshState(),...migrateCurriculum(value),track:value.track==='high'?'high':'low'};}catch{return memory;}}
export function writeState(state){memory=state;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));memoryOnly=false;return true;}catch{memoryOnly=true;return false;}}
export function changeState(fn){const state=readState();fn(state);const persisted=writeState(state);window.dispatchEvent(new CustomEvent('camp-state',{detail:{persisted}}));return {state,persisted};}
export function draftFor(lessonId){return readState().drafts[lessonId]||{workspaces:{},reflection:'',checks:[]};}
export function patchDraft(lessonId,patch){return changeState(s=>{s.drafts[lessonId]={...draftFor(lessonId),...patch};s.lastLesson=lessonId;});}
export function saveWorkspace(lessonId,type,value){const d=draftFor(lessonId);return patchDraft(lessonId,{workspaces:{...d.workspaces,[type]:value}});}
export function saveArtifact(lesson,reflection,checks){const s=readState();const draft=draftFor(lesson.id),completed=['external','classroom'].includes(draft.recordKind)&&draft.files?.length&&checks.length===3;const artifact={id:crypto.randomUUID(),lessonId:lesson.id,title:draft.templateDesign?.title||draft.workspaces?.program?.title||lesson.title,track:lesson.track,createdAt:new Date().toISOString(),prompt:draft.prompt??lesson.prompt,magnetDesign:structuredClone(draft.magnetDesign||{}),templateDesign:structuredClone(draft.templateDesign||{}),magnetAnswer:draft.magnetAnswer,moduleNotes:structuredClone(draft.moduleNotes||{}),workspaces:structuredClone(draft.workspaces||{}),files:structuredClone(draft.files||[]),creationNote:draft.creationNote||'',recordKind:draft.recordKind||'practice',reflection,checks:[...checks],provenance:completed&&draft.recordKind==='external'?'student-provided-external-work':'teaching-sample/local-interaction',contentVersion:lesson.contentVersion};s.artifacts.unshift(artifact);if(completed)s.progress[lesson.id]={status:'completed',completedAt:artifact.createdAt,contentVersion:lesson.contentVersion,completionMode:draft.recordKind==='classroom'?'classroom-practice':'external-work'};s.lastLesson=lesson.id;return {artifact,persisted:writeState(s)};}
export const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

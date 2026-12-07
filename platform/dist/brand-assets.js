// The same artwork is used in course cards, teaching samples and the introduction.
export function brandCourseImage(number){
 const start=Math.floor((number-1)/4)*4+1;
 const group=String(start).padStart(2,'0')+'-'+String(start+3).padStart(2,'0');
 const panel=(number-1)%4;
 return {src:'./assets/brand/course-'+group+'.webp',coverSrc:'./assets/brand/covers/course-'+String(number).padStart(2,'0')+'.jpg',panel,rect:[panel%2?776:0,panel>1?520:0,760,504]};
}
export function brandSample(number,label='课堂参考图',part){
 const a=brandCourseImage(number),rect=[...a.rect];
 if(Number.isInteger(part)){
  rect[0]+=part%2?380:0;rect[1]+=part>1?252:0;rect[2]=380;rect[3]=252;
 }
 return {src:a.src,rect,label,source:'sample'};
}
export const brandCharacter={src:'./assets/brand/tuantuan.webp',rect:null,label:'团团',source:'sample'};
export const brandGamePieces={
 monster:{src:'./assets/brand/course-09-12.webp',rect:[1070,700,235,280],label:'纸团怪',source:'sample'},
 star:{src:'./assets/brand/course-09-12.webp',rect:[1310,650,225,290],label:'星光宝石',source:'sample'}
};

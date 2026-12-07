// River references use generated picture-book frames with locally animated camera moves; not live video-model output.
export const demoMediaBase='./assets/demo-media/';
export const riverShots=[
 {id:'discover',title:'发现瓶子',seconds:4,shot:'远景',action:'团团在石桥旁看见地上的空瓶子。',caption:'河边怎么有一只空瓶子？',file:'river-art-1'},
 {id:'ask',title:'找伙伴',seconds:4,shot:'中景',action:'团团招手，请点点和小飞鸟一起想办法。',caption:'点点、小飞鸟，我们一起想办法。',file:'river-art-2'},
 {id:'collect',title:'捡起并分类',seconds:8,shot:'近景接中景',action:'团团捡起同一只空瓶子，放进可回收物箱。',caption:'捡起来，放进可回收物箱。',file:'river-art-3'},
 {id:'clean',title:'干净的小河',seconds:4,shot:'远景',action:'空瓶子已在分类箱里，团团和伙伴在同一条小河边挥手。',caption:'小河干净了，大家一起守护它。',file:'river-art-4'}
];
export const springShots=[
 {title:'春日醒来',caption:'春眠不觉晓',seconds:4,file:'spring-1'},
 {title:'听见鸟鸣',caption:'处处闻啼鸟',seconds:4,file:'spring-2'},
 {title:'回忆昨夜',caption:'夜来风雨声',seconds:4,file:'spring-3'},
 {title:'清晨落花',caption:'花落知多少',seconds:4,file:'spring-4'}
];
export function mediaForLesson(n){return ({21:'hello',22:'city',23:'spring-birds',24:'spring-film',27:'river-art-film',28:'river-art-film'})[n]||null;}
export function sampleVideoForLesson(n,i=0){
 if(n===24)return demoMediaBase+springShots[i].file+'.webm';
 if(n===27||n===28)return demoMediaBase+riverShots[i].file+'.webm';
 return demoMediaBase+(mediaForLesson(n)||'hello')+'.webm';
}
export function sampleDurationForLesson(n,i=0){if(n===24)return springShots[i]?.seconds;if(n===27||n===28)return riverShots[i]?.seconds;return 6;}
export const demoProvenance='课堂运镜示例 · AI插画与镜头移动，非实时生成视频';

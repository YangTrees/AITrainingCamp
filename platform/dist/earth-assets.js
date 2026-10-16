export const earthAssets={'low-02': './assets/low-02-clay-kit.png', 'low-03': './assets/low-03-clay-kit.png', 'low-04': './assets/low-04-clay-kit.png', 'low-05': './assets/low-05-clay-kit.png', 'low-06': './assets/low-06-clay-kit.png'};
export const earthCuts={'low-02':[765,771,507,515],'low-03':[764,772,507,517],'low-04':[766,770,550,554],'low-05':[804,812,519,528],'low-06':[764,772,523,532]};
export function earthCrop(id,panel){const [left,right,top,bottom]=earthCuts[id]||[768,768,512,512];const x=panel%2?right:0,y=panel>1?bottom:0,w=panel%2?1536-right:left,h=panel>1?1024-bottom:top;return `width:${1536/w*100}%;height:${1024/h*100}%;left:${-x/w*100}%;top:${-y/h*100}%;`;}

export function earthRatio(id,panel){const [left,right,top,bottom]=earthCuts[id]||[768,768,512,512];return `${panel%2?1536-right:left} / ${panel>1?1024-bottom:top}`;}

Object.assign(earthAssets,{'high-01': './assets/high-01-clay-kit.png', 'high-02': './assets/high-02-clay-kit.png', 'high-03': './assets/high-03-clay-kit.png', 'high-04': './assets/high-04-clay-kit.png', 'high-05': './assets/high-05-clay-kit.png', 'high-06': './assets/high-06-clay-kit.png', 'studio-01': './assets/studio-01-clay-kit.png', 'studio-02': './assets/studio-02-clay-kit.png', 'studio-03': './assets/studio-03-clay-kit.png'});
Object.assign(earthCuts,{'high-01':[759,776,500,516],'high-02':[756,780,503,519],'high-03':[761,776,503,517],'high-04':[776,792,485,499],'high-05':[761,776,489,502],'high-06':[759,777,472,486],'studio-01':[759,777,489,506],'studio-02':[763,776,505,515],'studio-03':[762,776,499,515]});

Object.assign(earthCuts,{'studio-02':[759,778,505,519],'studio-03':[759,776,504,518]});

// New text lesson uses the established poetry style; the capstone uses scrapbook-only art.
Object.assign(earthAssets,{'low-00':'./assets/low-00-clay-kit.png','low-06':'./assets/low-06-scrapbook-kit.png'});
Object.assign(earthCuts,{'low-00':[764,772,504,512],'low-06':[764,772,507,515]});

Object.assign(earthAssets,{'low-03':'./assets/low-03-clay-kit-v7.png'});

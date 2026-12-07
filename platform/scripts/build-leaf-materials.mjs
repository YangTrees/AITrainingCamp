import {mkdir,writeFile} from 'node:fs/promises';
const dir=new URL('../dist/assets/leaf-lab/',import.meta.url);await mkdir(dir,{recursive:true});
const shapes=[
 'M128 28 C194 44 199 161 128 211 C57 161 62 44 128 28Z',
 'M128 211 L24 97 Q26 71 43 60 Q53 43 76 44 Q96 28 117 43 L128 68 L139 43 Q161 28 183 44 Q205 43 216 61 Q232 73 232 97Z',
 'M128 211 L110 166 L60 177 L72 145 L24 120 L63 105 L48 64 L92 81 L107 30 L128 66 L152 30 L164 81 L207 64 L194 105 L232 120 L184 145 L196 177 L146 166Z'
];
for(let category=0;category<3;category++)for(let i=0;i<6;i++){
 const angle=[-8,0,10,-4,6,-11][i],scale=.92+(i%3)*.025,background=['#f7f2de','#f3f1e3','#eef0dd','#fff5df','#e9efdf','#f4e8ce'][i],leaf=['#79a16c','#73985a','#84a65b'][category];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="leaf" x2=".8" y2="1"><stop stop-color="#b8cc84"/><stop offset=".5" stop-color="${leaf}"/><stop offset="1" stop-color="#527c4c"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="4"/></filter></defs><rect width="256" height="256" rx="18" fill="${background}"/><ellipse cx="132" cy="224" rx="54" ry="8" fill="#7a8a5030" filter="url(#shadow)"/><g transform="translate(128 128) rotate(${angle}) scale(${scale}) translate(-128 -128)"><path d="M128 205 Q125 226 139 237" fill="none" stroke="#927b4e" stroke-width="4" stroke-linecap="round"/><path d="${shapes[category]}" fill="url(#leaf)" stroke="#5c824b" stroke-width="1.7"/><path d="M128 206 Q122 126 128 49 M126 164 L86 121 M125 140 L167 96 M126 112 L98 76 M128 182 L158 146" fill="none" stroke="#d5dc956f" stroke-width="2.2" stroke-linecap="round"/></g></svg>`;
 await writeFile(new URL(`leaf-${category}-${i}.svg`,dir),svg);
}
console.log('18张独立叶片插画：每类前三张训练，后三张留作测试。');

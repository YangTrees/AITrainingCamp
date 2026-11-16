import {brandCourseImage} from './brand-assets.js';
export const courseImageUpdates=Object.fromEntries(Array.from({length:32},(_,i)=>{const {src,coverSrc,panel}=brandCourseImage(i+1);return [i+1,{src,coverSrc,panel}];}));
export const freshCuts=[760,776,504,520];

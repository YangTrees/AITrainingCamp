import test from 'node:test';
import assert from 'node:assert/strict';
import {nextLessonByNumber} from '../dist/next-course-data.js';
import {examplePrompt} from '../dist/practice-flow.js';
import {aiCapabilities,buildAIContext,bailianMarkup} from '../dist/bailian-client.js';
import {renderNextLesson} from '../dist/next-course-view.js';
import {emptyGrid} from '../dist/forest-labs.js';

test('第17/19/20课示例提示词按「定玩法／画关卡／按报告修一处」分工', () => {
  const a = examplePrompt(nextLessonByNumber(17));
  const b = examplePrompt(nextLessonByNumber(19));
  const c = examplePrompt(nextLessonByNumber(20));
  assert.notEqual(a, b); assert.notEqual(b, c); assert.notEqual(a, c);
  assert.match(a, /最小可玩原型/);
  assert.match(a, /不要加第二位角色/);
  assert.match(b, /只调整.*关卡布局/s);
  assert.match(b, /不要新增大王或新玩法/);
  assert.match(c, /试玩报告/);
  assert.match(c, /不要借机重做/);
  for (const n of [17, 19, 20]) assert.ok(nextLessonByNumber(n).prompt.length > 80, '课纲提示词也要同步差异化');
  assert.notEqual(nextLessonByNumber(17).prompt, nextLessonByNumber(19).prompt);
});

test('森林项目生成上下文带上学生自己的玩法卡／关卡网格／试玩报告', () => {
  const lab17 = {rules: ['团团和点点', '方向键移动', '收齐五颗星', '三颗心用完'], seen: [true, true, false, false]};
  const c17 = buildAIContext(nextLessonByNumber(17), {}, {forestLab: lab17});
  assert.match(c17, /玩法卡/);
  assert.match(c17, /三颗心用完/);
  assert.match(c17, /最小可玩原型/);

  const c19 = buildAIContext(nextLessonByNumber(19), {}, {forestLab: {grid: emptyGrid()}});
  assert.match(c19, /关卡网格/);
  assert.match(c19, /第1行/);
  assert.match(c19, /不要改角色能力/);

  const c20 = buildAIContext(nextLessonByNumber(20), {}, {forestLab: {test: {step: '点重新开始', expect: '分数归零', actual: '星星还在', keep: '收星和星门'}}});
  assert.match(c20, /试玩报告/);
  assert.match(c20, /点重新开始/);
  assert.match(c20, /星星还在/);
});

test('三课参考示例给出各自不同的对照要点', () => {
  const notes = [17, 19, 20].map(n => renderNextLesson(nextLessonByNumber(n), 1, {}));
  assert.match(notes[0], /只看三件规则/);
  assert.match(notes[1], /只看路线能不能走通/);
  assert.match(notes[2], /只看一处修改/);
});

test('第7/8课已接入模型能力，页面给出选择路径与静态版说明', () => {
  assert.deepEqual(aiCapabilities(nextLessonByNumber(7)), ['asr', 'text', 'tts']);
  assert.deepEqual(aiCapabilities(nextLessonByNumber(8)), ['music']);
  const h7 = bailianMarkup(nextLessonByNumber(7), {});
  const h8 = bailianMarkup(nextLessonByNumber(8), {});
  assert.match(h7, /三步可以分开做/);
  assert.match(h7, /data-ba-capability/);
  assert.match(h8, /两条路/);
  assert.match(h8, /本课生成方式/, '单选能力也要看得见，不能直接隐藏');
  const staticHtml = bailianMarkup(nextLessonByNumber(8), {}, {staticOnly: true});
  assert.match(staticHtml, /这一版没有接大模型/);
  assert.match(staticHtml, /宝塔完整版/);
  assert.match(staticHtml, /课堂试听素材/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {nextLessonByNumber} from '../dist/next-course-data.js';
import {examplePrompt} from '../dist/practice-flow.js';
import {renderNextLesson,retrievalMarkup,retrievalReference} from '../dist/next-course-view.js';
import {buildAIContext} from '../dist/bailian-client.js';
import {exhibitionSources,sourceSearch,retrievalCases,retrievalCase,conflictSourcePairs} from '../dist/next-practice-model.js';
import {nextLabs} from '../dist/next-labs-data.js';
import {guidesForLesson} from '../dist/next-guides.js';

const l21 = () => nextLessonByNumber(21);

test('第21课教学目标、三项检查与提示词模板都覆盖三种资料情况', () => {
  const l = l21();
  const goals = l.goals.join('；');
  const checks = l.checks.join('；');
  const prompt = l.prompt;
  assert.match(goals, /换资料结论就跟着变/);
  assert.match(goals, /找资料与组织回答分两步/);
  assert.match(goals, /列出冲突请老师确认/);
  for (const text of [checks, prompt]) {
    assert.match(text, /资料编号/);
    assert.match(text, /资料里没有|请补充资料/);
    assert.match(text, /需要老师确认|两处说法|冲突/);
  }
  assert.match(checks, /换一张资料卡|换一个资料外问题/);
  assert.match(prompt, /不要用常识补充资料里没有的内容/);
  assert.match(prompt, /按新资料重新查找|不要沿用上一次/);
  assert.equal(l.checks.length, 3);
  assert.equal(l.goals.length, 3);
});

test('四张资料卡含一张未经核对的补充说明，三种预设问题能干净区分', () => {
  assert.equal(exhibitionSources.length, 4);
  assert.ok(exhibitionSources.some(s => s.id === 'S4' && /未核对/.test(s.title)));
  assert.deepEqual(conflictSourcePairs, [['S1', 'S4']]);
  assert.equal(retrievalCases.length, 3);
  const cases = retrievalCases.map(c => ({key: c.key, hits: sourceSearch(c.question, exhibitionSources)}));
  assert.deepEqual(cases.map(c => retrievalCase(c.hits)), ['found', 'conflict', 'missing']);
  const conflict = cases[1].hits.map(s => s.id).sort();
  assert.deepEqual(conflict, ['S1', 'S4'], '冲突问题必须同时命中两张说法相反的资料');
  assert.deepEqual(cases[2].hits, [], '资料外问题不能命中任何资料');
  const changed = sourceSearch('展览几点闭馆，有纪念品吗', exhibitionSources.map(s => ({...s, text: s.text + ' 闭馆时间是17:00，有纪念品。'})));
  assert.equal(retrievalCase(changed), 'found', '换过资料后，同一个问题应给出不同结论');
});

test('参考页给三种情况的写法对照，且不是可照抄的完整成品', () => {
  const html = renderNextLesson(l21(), 1, {});
  assert.match(html, /同一位助手，遇到三种资料情况/);
  assert.match(html, /第 1 步 · 查到的原句/);
  assert.match(html, /第 2 步 · 可以这样组织回答/);
  assert.match(html, /S4 是未经老师核对/);
  for (const c of retrievalCases) assert.ok(html.includes(c.label), '参考页应列出：' + c.label);
  const reference = retrievalReference();
  const prompt = examplePrompt(l21());
  assert.ok(!reference.includes(prompt.slice(0, 40)), '参考示例不能直接复制示例提示词');
  assert.match(reference, /只演示写法/);
});

test('实践工作台把找资料与组织回答分成两步，并留下换资料重查记录', () => {
  const html = retrievalMarkup({});
  assert.match(html, /第 1 步 · 找资料/);
  assert.match(html, /第 2 步 · 组织回答/);
  assert.match(html, /data-source-reply/);
  assert.match(html, /data-source-verdict/);
  assert.match(html, /data-source-recheck/);
  assert.equal((html.match(/data-source-case=/g) || []).length, 3);
  assert.match(html, /S4 未经老师核对/);
  const restored = retrievalMarkup({sources: exhibitionSources.slice(0, 3), question: '旧草稿', reply: '旧回答'});
  assert.match(restored, /data-source-text="3"/, '只有三张卡的旧草稿也要补齐第四张，不能报错');
  const withHistory = retrievalMarkup({history: [
    {question: '叶片分类器是用什么材料训练的', caseKey: 'found', hitIds: ['S2']},
    {question: '太阳能小车没有光照时能持续运行吗', caseKey: 'conflict', hitIds: ['S1', 'S4']}
  ]});
  assert.match(withHistory, /已经查了 2 次/);
  assert.match(withHistory, /结论不一样/);
});

test('生成上下文带上命中原句、情形判断与「只用资料回答」硬约束', () => {
  const m = {retrieval: {
    question: '太阳能小车没有光照时能持续运行吗',
    sources: exhibitionSources,
    hits: [{id: 'S1', title: '太阳能小车', text: '没有光照时不能持续运行。'}, {id: 'S4', title: '太阳能小车·补充说明（未核对）', text: '装了储电盒，没有光照也能一直跑。'}],
    caseKey: 'conflict', reply: '两处说法不一致，请老师确认。', searched: true
  }};
  const context = buildAIContext(l21(), m, {});
  assert.match(context, /情形判断：② 两处说法不一致/);
  assert.match(context, /第 1 步查到的原句与编号/);
  assert.match(context, /第 2 步学生已写的回答：两处说法不一致/);
  assert.match(context, /不要用常识补充资料里没有的内容/);
  assert.match(context, /需要老师确认/);
  assert.match(context, /不要沿用上一次结论/);
  assert.match(context, /S4 未经老师核对/);
});

test('探索站、引导与示例提示词同步为三种情况，不再只讲单卡问题', () => {
  assert.equal(nextLabs[21].options.length, 3);
  assert.deepEqual(nextLabs[21].options.map(o => o.label), ['只有一处对应原句', '两处说法不一致', '资料完全没说']);
  const guides = guidesForLesson(l21(), {staticOnly: true}).join('；');
  assert.match(guides, /三种情况/);
  assert.match(guides, /查一次|重新查找/);
  const prompt = examplePrompt(l21());
  assert.match(prompt, /叶片分类器/);
  assert.match(prompt, /S1 与 S4/);
  assert.match(prompt, /展览几点闭馆/);
  assert.match(prompt, /依据：资料编号/);
});

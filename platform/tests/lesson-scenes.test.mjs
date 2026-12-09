import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {nextLessons, nextLessonByNumber} from '../dist/next-course-data.js';
import {renderNextLesson} from '../dist/next-course-view.js';
import {lessonScene, lessonScenes, sceneCard} from '../dist/lesson-scenes.js';

const asset = relative => fileURLToPath(new URL('../dist/' + relative, import.meta.url));

test('第29–32课各有一张本地化的情境插画，文件真实存在且为标准 webp', () => {
  for (const n of [29, 30, 31, 32]) {
    const scene = lessonScene(n);
    assert.ok(scene, '第' + n + '课缺少情境插画配置');
    assert.match(scene.src, /^\.\/assets\/lesson-illustrations\/lesson-\d\d-[a-z]+\.webp$/);
    const file = asset(scene.src.replace(/^\.\//, ''));
    assert.ok(existsSync(file), '图片文件不存在：' + scene.src);
    const head = readFileSync(file).subarray(0, 12).toString('ascii');
    assert.ok(head.startsWith('RIFF') && head.includes('WEBP'), '不是 webp：' + scene.src);
    assert.ok(scene.alt.length > 20 && scene.story.length > 60 && scene.cues.length === 3);
  }
  assert.equal(Object.keys(lessonScenes).length, 4, '只给这四课加插画，不要扩散到其它课');
});

test('故事开场与参考示例都用上情境插画，原有成品示例仍在', () => {
  for (const n of [29, 30, 31, 32]) {
    const l = nextLessonByNumber(n);
    const intro = renderNextLesson(l, -1, {});
    const reference = renderNextLesson(l, 1, {});
    assert.ok(intro.includes(lessonScene(n).src), '第' + n + '课故事开场没换成本课情境插画');
    assert.match(intro, /本课情境 · 团团和点点/);
    assert.match(reference, /data-lesson-scene="\d+"/);
    assert.match(reference, /看图找一找/);
    assert.match(reference, /rc-demo|nc-paper/, '第' + n + '课原有课堂示例不能丢');
    assert.match(reference, /插画是课堂情境示意/, '要标明插画不是真实作品截图');
  }
});

test('情境卡只在 29–32 课出现，其余 28 课渲染不受影响', () => {
  const others = nextLessons.filter(l => ![29, 30, 31, 32].includes(l.globalNumber));
  assert.equal(others.length, 28);
  for (const l of others) {
    const html = renderNextLesson(l, 1, {});
    assert.ok(!html.includes('data-lesson-scene'), '第' + l.globalNumber + '课不应出现情境卡');
  }
  assert.equal(sceneCard(21), '');
  assert.equal(sceneCard(29).includes('lesson-illustrations'), true);
});

test('四课概念讲解改写得更生动，但保留本课的判断要点', () => {
  const keys = {
    29: ['放大镜', '材料支持', '点两下'],
    30: ['先问过本人', '住址电话', '不用负责'],
    31: ['视频', '播放按钮', '入口'],
    32: ['第一次来', '走一遍', '好不好看']
  };
  for (const [n, words] of Object.entries(keys)) {
    const text = nextLessonByNumber(Number(n)).narration;
    for (const word of words) assert.ok(text.includes(word), '第' + n + '课讲解缺少「' + word + '」');
    assert.ok(text.length >= 60, '第' + n + '课讲解过于单薄');
  }
});

test('情境导语与图片说明不冒充真实作品，也不含未授权来源声明', () => {
  for (const n of [29, 30, 31, 32]) {
    const html = sceneCard(n);
    assert.match(html, /课堂情境示意/);
    assert.match(html, /由 AI 依据本项目/);
    assert.doesNotMatch(html, /真实作品截图，不是/);
    assert.ok(!/<script/i.test(html));
  }
});

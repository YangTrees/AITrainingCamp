// A short classroom program. Model generation is not connected yet.
export const selectorSource=`<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>我的课间活动选择器</title>
<style>
body{font:16px system-ui;color:#284c43;background:#f4f8ee;margin:0;padding:24px}
main{max-width:480px;margin:auto;padding:24px;background:white;border-radius:20px}
h1{font-size:25px}button{font:inherit;background:#347b63;color:white;border:0;padding:14px 22px;border-radius:12px;cursor:pointer}
#result{font-size:24px;font-weight:bold;padding:24px 12px;background:#e6f2e6;border-radius:12px}
#list{line-height:1.8}#counter{color:#607869}
</style>
<main>
  <h1 id="title">我的课间活动选择器</h1>
  <p>每次选一个，允许重复。选中后，活动仍留在名单里。</p>
  <p id="list"></p>
  <button onclick="chooseActivity()">帮我选一个</button>
  <p id="result" aria-live="polite">准备好就点按钮</p>
  <p id="counter"></p>
</main>
<script>
// 任务1：只换引号里面的活动，保留引号、逗号和方括号。
const activities = ["跳绳", "羽毛球", "伸展", "拍球"];
document.getElementById("list").textContent = "候选活动：" + activities.join("、");

// 任务3：在这里加 let count = 0;

// 点按钮，就会执行这个函数。
function chooseActivity() {
  if (activities.length === 0) {
    document.getElementById("result").textContent = "先填入活动，再来选择。";
    return;
  }
  // length是名单长度；floor把小数向下取整，得到位置0、1、2、3。
  const index = Math.floor(Math.random() * activities.length);
  document.getElementById("result").textContent = "这次选中：" + activities[index];
  // 任务3：在这里加 count += 1; 和显示次数的代码。
}
<\/script>
</html>`;

export const selectorBugSource=selectorSource.replace('Math.random() * activities.length','Math.random() * (activities.length - 1)');

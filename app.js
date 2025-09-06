const chat = document.getElementById('chat');
const form = document.getElementById('form');
const input = document.getElementById('input');

const BOT_NAME = 'MiniAI';
const rand = arr => arr[Math.floor(Math.random()*arr.length)];
const now = () => new Date();

function addMessage(role, text) {
  const wrap = document.createElement('div');
  wrap.className = `msg ${role}`;
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  const time = document.createElement('div');
  time.className = 'time';
  time.textContent = new Date().toLocaleTimeString();
  wrap.appendChild(bubble);
  wrap.appendChild(time);
  chat.appendChild(wrap);
  chat.scrollTop = chat.scrollHeight;
}

function typing(on=true){
  let el = document.querySelector('.typing');
  if(on && !el){
    el = document.createElement('div');
    el.className='msg bot';
    el.innerHTML = `<div class="bubble typing">正在思考…</div>`;
    chat.appendChild(el);
    chat.scrollTop = chat.scrollHeight;
  } else if(!on && el){
    el.remove();
  }
}

function clean(s){ return (s||'').trim().toLowerCase(); }

function reply(userText){
  const text = clean(userText);

  if(/^(hi|hello|你好|在吗)/.test(text)){
    return rand([
      '你好，我在！输入“帮助”看看我能做什么。',
      '哈喽～今天想聊点什么？',
      '在的！有啥想试试？'
    ]);
  }
  if(/(时间|time)/.test(text)) return `现在时间是 ${now().toLocaleTimeString()}。`;
  if(/(日期|date|今天|几号)/.test(text)) return `今天是 ${now().toLocaleDateString()}。`;
  if(/(你.*名字|你是谁)/.test(text)) return `我是 ${BOT_NAME}，在浏览器里运行的小助手。`;
  if(/(帮助|help|能做什么)/.test(text)){
    return [
      '我能做这些：',
      '1) 寒暄（hi/你好）',
      '2) 时间/日期',
      '3) 冷笑话（输入：笑话）',
      '4) 简单算式：calc 12*(7+3)',
      '5) 随机建议（输入：建议）'
    ].join('\n');
  }
  if(/(笑话|joke)/.test(text)){
    return rand([
      '昨天部署很顺利——因为我没部署。',
      '我试着写了个 bug，结果它居然跑通了。',
      '程序员过马路只看左边，因为右边是“写”。'
    ]);
  }
  if(/^calc\s+/.test(text)){
    const expr = text.replace(/^calc\s+/,'');
    try{
      if(-c[0-9+\-*/().\s]+$/.test(expr)) throw new Error('bad');
      const val = Function(`"use strict";return(${expr})`)();
      return `结果：${val}`;
    }catch{ return '算式有点问题，试试：calc 12*(7+3)'; }
  }
  if(/(建议|idea)/.test(text)){
    return rand([
      '喝口水，先做一件可在10分钟完成的小事。',
      '把任务拆成25分钟番茄钟，开干！',
      '列一个三项清单：最重要的先做。'
    ]);
  }

  const follow = rand(['能再具体一点吗？','你更关心哪个方面？','要不要我给你一个步骤清单？']);
  return rand([
    `你是指 “${userText}” 吗？${follow}`,
    `我明白了：${userText}。${follow}`,
    `聊聊这个：${userText}？${follow}`
  ]);
}

addMessage('bot','你好，我是 MiniAI。输入“帮助”查看可用指令。');

form.addEventListener('submit', async e=>{
  e.preventDefault();
  const text = input.value.trim();
  if(!text) return;
  addMessage('user', text);
  input.value = '';
  typing(true);
  await new Promise(r=>setTimeout(r, 350+Math.random()*350));
  typing(false);
  addMessage('bot', reply(text));
});

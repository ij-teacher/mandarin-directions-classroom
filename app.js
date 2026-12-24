'use strict';
const $=id=>document.getElementById(id),STORE='mandarin-directions-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch{}if(typeof saved!=='object'||Array.isArray(saved))saved={};
const words=[['前面／後面','qiánmiàn / hòumiàn','美玲在我前面，淑惠在我後面。','position'],['左邊／右邊','zuǒbiān / yòubiān','教室左邊有窗戶，右邊是公布欄。','position'],['裡面／外面','lǐmiàn / wàimiàn','筆在盒子裡面，水杯在盒子外面。','position'],['上面／下面','shàngmiàn / xiàmiàn','課本在桌子上面，書包在椅子下面。','position'],['上方／下方','shàngfāng / xiàfāng','時鐘掛在白板上方。','position'],['旁邊／中間','pángbiān / zhōngjiān','我的座位在窗戶旁邊。','position'],['往上／往下','wǎng shàng / wǎng xià','氣球慢慢往上飄','movement'],['越過','yuèguò','貓咪跳起來，越過箱子。','movement'],['穿過','chuānguò','同學穿過兩排桌子中間的走道。','movement'],['朝……','cháo…','同學朝白板走去。','movement'],['沿著……','yánzhe…','沿著環山路一直往前走。','movement'],['進入','jìnrù','學生進入教室。','movement'],['離開','líkāi','下課以後，學生離開教室。','movement'],['繞著……','ràozhe…','貓咪繞著箱子移動。','movement']];

function renderWords(filter='all'){const list=$('vocab');list.replaceChildren();words.forEach((w,i)=>{if(filter!=='all'&&w[3]!==filter)return;const b=document.createElement('button');b.className='word';b.setAttribute('aria-pressed','false');const title=document.createElement('b'),py=document.createElement('small');title.textContent=w[0];py.textContent=w[1];b.append(title,py);b.onclick=()=>{list.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const example=$('word-example').querySelector('p');
const [label,, sentence]=w;
const terms=label.replaceAll('…','').split('／');
const matches=sentence.matchAll(new RegExp(terms.join('|'),'g'));
let end=0;
example.replaceChildren();
for (const match of matches) {
  const strong=document.createElement('strong');
  strong.textContent=match[0];
  example.append(sentence.slice(end,match.index),strong);
  end=match.index+match[0].length;
}
example.append(sentence.slice(end));
};list.append(b)})}renderWords();document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderWords(b.dataset.filter)});$('show-pinyin').onchange=e=>document.body.classList.toggle('no-pinyin',!e.target.checked);
const terms=['前面','後面','上方','左邊','右邊','上面','中間','旁邊','下面','沿著','穿過','朝','桌上'];const pattern=new RegExp('('+terms.join('|')+')','g');$('passage').querySelectorAll('p').forEach(p=>{const text=p.textContent;p.replaceChildren();let last=0;for(const m of text.matchAll(pattern)){p.append(document.createTextNode(text.slice(last,m.index)));const mark=document.createElement('mark');mark.textContent=m[0];p.append(mark);last=m.index+m[0].length}p.append(document.createTextNode(text.slice(last)))});$('highlight').onclick=()=>{const on=$('passage').classList.toggle('highlight');$('highlight').setAttribute('aria-pressed',String(on));$('highlight').textContent=on?'隱藏位置標示':'標出位置詞'};
const quizzes={
'reading-quiz':{title:'讀完了，找找線索',q:[['華語教室在幾樓？',['一樓','二樓','三樓'],2,'短文第一句：教室在教學大樓的三樓。'],['書包放在哪裡？',['椅子下面','椅子上面','窗戶旁邊'],0,'椅子下面有書包。'],['教室右邊是什麼？',['窗戶','公布欄','書櫃'],1,'教室左邊有窗戶，右邊是公布欄。'],['同學朝哪裡走去？',['書櫃','窗戶','白板'],2,'同學穿過走道，朝白板走去。']]},
'classroom-quiz':{title:'把圖中的位置說出來',q:[['坐在「我」前面的是誰？',['淑惠','美玲','老師'],1,'座位由前往後是：美玲、我、淑惠。'],['教室後面有哪些家具？',['書櫃','白板','講桌'],0,'教室前面是白板，後面有書櫃。'],['時鐘在白板的哪裡？',['下面','後面','上方'],2,'時鐘掛在白板上方。'],['兩排桌子中間是什麼？',['走道','窗戶','公布欄'],0,'兩排桌子中間留著走道。']]},
'route-quiz':{title:'指路前，先看清楚',q:[['康是美在哪兩個地點中間？',['牙醫診所和銀行','市場和麥當勞','銀行和健身房'],0,'依地圖，康是美在牙醫診所和銀行中間。'],['從環山路直走，過內湖路一段後是什麼路？',['基湖路','環山路','內湖路二段'],0,'依教材，過了內湖路一段就是基湖路。'],['從二號出口出站後，往哪邊到康是美？',['往左邊走','往右邊走','不必離開出口'],0,'從二號出口出站，往左邊走。左右依出站後的面向判斷。'],['從德明科大沿著環山路走到十字路口，要去便利商店，該怎麼走？',['往右轉','往左轉','直走過馬路'],0,'在十字路口往右轉，沿著內湖路一段走，就會看到便利商店。'],['從德明科大沿著環山路走到十字路口，要去西湖市場，該怎麼走？',['往右轉','直走過馬路','往左轉'],2,'在十字路口往左轉，再沿著內湖路一段走。'],['沒有聽清楚時，可以怎麼說？',['我不知道，再見。','不好意思，可以再說一次嗎？','你不能說話。'],1,'用禮貌的確認問題，能幫助我們聽懂路線。']]}}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(saved))}catch{}}
// Follow the questions when moving the store to #4 and clarification to #6.
const routeAnswers = saved['route-quiz'];
if (routeAnswers && saved.routeQuestion6 !== 'clarification') {
  const clarification = routeAnswers[3];
  const store = saved.routeQuestion6 === 'convenience-store' ? routeAnswers[5] : undefined;
  delete routeAnswers[3];
  delete routeAnswers[5];
  if (store !== undefined) routeAnswers[3] = store;
  if (clarification !== undefined) routeAnswers[5] = clarification;
}
saved.routeQuestion6 = 'clarification';

function shuffled(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Move the buttons, keeping the original option indices for scoring and saved work.
function arrangeRouteChoices(grid, questions) {
  const slots = shuffled(questions.map((q, i) => i % q[1].length));
  grid.querySelectorAll('.options').forEach((row, i) => {
    const buttons = Array.from(row.children);
    const [answer] = buttons.splice(questions[i][2], 1);
    const order = shuffled(buttons);
    order.splice(slots[i], 0, answer);
    row.replaceChildren(...order);
  });
}

function buildSentences() {
  const sentences = [
    ['除了⋯還有⋯', ['臺北', '除了', '有臺北101，', '還有', '故宮博物院。']],
    ['大開眼界', ['故宮的', '文物', '讓', '我', '大開眼界。']],
    ['非⋯不可', ['到了阿里山，', '我', '非', '看日出', '不可。'], ['我到了阿里山，非看日出不可。']],
    ['值得', ['臺南的', '古蹟', '很', '值得', '一看。']],
    ['欣賞', ['我們', '在淡水河邊', '欣賞', '美麗的', '夕陽。'], ['在淡水河邊我們欣賞美麗的夕陽。']],
    ['親自', ['我', '想', '親自', '去花蓮', '看看。'], ['我想去花蓮親自看看。']]
  ];
  const grid = document.querySelector('#taiwan-patterns .quiz-grid');
  sentences.forEach(([title, parts, variants = []], index) => {
    const card = document.createElement('article');
    card.className = 'taiwan-word';
    card.innerHTML = `<h4></h4>
      <div class="options"></div>
      <p class="built-sentence" aria-live="polite"></p>
      <div class="sentence-actions">
        <button type="button" class="outline">退一步</button>
        <button type="button" class="outline">重來</button>
      </div>
      <details><summary>看例句</summary><p></p></details>`;
    card.querySelector('h4').textContent = (index + 1) + '．' + title;
    const bank = card.querySelector('.options');
    const output = card.querySelector('.built-sentence');
    const [undo, reset] = card.querySelectorAll('button');
    const example = card.querySelector('details');
    const target = parts.join('');
    example.querySelector('p').textContent = target;
    const chosen = [];
    function update() {
      const text = chosen.map(tile => tile.textContent).join('');
      const complete = chosen.length === parts.length;
      const correct = text === target || variants.includes(text);
      output.textContent = text || '點選詞卡開始組句';
      output.classList.toggle('empty', !text);
      if (complete) output.textContent += correct ? ' ✓ 正確！' : '　再想想詞序。';
      undo.disabled = !text;
    }
    function start() {
      chosen.length = 0;
      example.open = false;
      bank.replaceChildren();
      const order = shuffled(parts);
      if (order.join('') === target) order.push(order.shift());
      for (const part of order) {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'choice';
        tile.textContent = part;
        tile.onclick = () => {
          chosen.push(tile);
          tile.disabled = true;
          update();
        };
        bank.append(tile);
      }
      update();
    }
    undo.onclick = () => {
      chosen.pop().disabled = false;
      update();
    };
    reset.onclick = start;
    start();
    grid.append(card);
  });
}
buildSentences();

function buildQuiz(id,config){const root=$(id);const header=document.createElement('div');header.className='quiz-header';const title=document.createElement('h3');title.textContent=config.title;header.append(title);root.append(header);const form=document.createElement('form');const grid=document.createElement('div');grid.className='quiz-grid';const feedback=[];config.q.forEach((q,i)=>{const fs=document.createElement('fieldset');fs.className='question';const legend=document.createElement('legend');legend.textContent=(i+1)+'．'+q[0];fs.append(legend);const options=document.createElement('div');options.className='options';q[1].forEach((value,j)=>{const b=document.createElement('button');b.type='button';b.className='choice';b.textContent=value;b.dataset.index=j;b.setAttribute('aria-pressed',String(saved[id]?.[i]===j));b.onclick=()=>{if(!saved[id]||typeof saved[id]!=='object')saved[id]={};saved[id][i]=j;persist();options.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));f.hidden=true;result.textContent=''};options.append(b)});const f=document.createElement('p');f.className='feedback';f.hidden=true;f.setAttribute('aria-live','polite');feedback.push(f);fs.append(options,f);grid.append(fs)});
if(id==='route-quiz') arrangeRouteChoices(grid,config.q);
const actions=document.createElement('div');actions.className='quiz-actions';const check=document.createElement('button');check.type='submit';check.className='button';check.textContent='核對答案';const retry=document.createElement('button');retry.type='button';retry.className='outline';retry.textContent='重做這一組';const result=document.createElement('p');result.className='quiz-result';result.setAttribute('role','status');retry.onclick=()=>{delete saved[id];persist();root.replaceChildren();buildQuiz(id,config)};form.onsubmit=e=>{e.preventDefault();let score=0;config.q.forEach((q,i)=>{const a=saved[id]?.[i],ok=a===q[2];if(ok)score++;feedback[i].hidden=false;feedback[i].className='feedback '+(ok?'correct':'incorrect');feedback[i].textContent=(ok?'✓ 正確。':a===undefined?'尚未作答。':'再看看。')+q[3]});result.textContent=score+'／'+config.q.length+' 題正確'};actions.append(check,retry,result);form.append(grid,actions);root.append(form)}Object.entries(quizzes).forEach(([id,c])=>buildQuiz(id,c));
// Coordinates are the centers of the printed boxes in the classroom image.
const labels = [
  ['時鐘', 57.4, 12.3, 5.2], ['白板', 44.6, 20.9, 6],
  ['窗戶', 8, 23.4, 5.8], ['公布欄', 89.3, 19.3, 8],
  ['講桌', 62.7, 34.6, 10.5], ['美玲', 20.8, 39, 5.2],
  ['淑惠', 12.2, 65.3, 5.6], ['課本', 23.5, 65.4, 4.4],
  ['水杯', 31, 65.8, 5], ['走道', 38.1, 60.7, 5.4],
  ['走道', 60.3, 60.7, 5.4], ['書包', 27.9, 82.4, 5.5],
  ['書櫃', 72.8, 92.1, 5.8]
];
const wordBank = $('classroom-word-bank');
const targets = $('classroom-targets');
const reference = $('label-overlay');
const reveal = $('reveal-labels');
const labelStatus = $('classroom-label-status');
const resetLabels = $('reset-classroom-labels');
let selectedWord = null;
let filledLabels = 0;

function selectWord(word) {
  selectedWord?.setAttribute('aria-pressed', 'false');
  selectedWord = word;
  selectedWord?.setAttribute('aria-pressed', 'true');
}

function placeWord(word, target, answer, number) {
  if (!word || word.disabled || target.disabled || !reference.hidden) return;
  if (word.textContent !== answer) {
    labelStatus.textContent = '「' + word.textContent + '」放錯位置了，再試一次。';
    return;
  }
  selectWord(null);
  word.disabled = true;
  target.textContent = answer;
  target.setAttribute('aria-label', '空格 ' + number + '，已填入' + answer);
  target.disabled = true;
  filledLabels += 1;
  labelStatus.textContent = filledLabels === labels.length
    ? '答對了！所有空格都填好了。'
    : '答對了！已完成 ' + filledLabels + '／' + labels.length + ' 格。';
  (wordBank.querySelector('button:not(:disabled)') || resetLabels).focus({preventScroll: true});
}

for (const index of [6, 1, 11, 3, 9, 7, 0, 12, 5, 4, 10, 8, 2]) {
  const word = document.createElement('button');
  word.type = 'button';
  word.className = 'outline';
  word.textContent = labels[index][0];
  word.setAttribute('aria-pressed', 'false');
  let dragged = false;
  word.addEventListener('click', event => {
    if (event.detail && dragged) return;
    selectWord(selectedWord === word ? null : word);
    labelStatus.textContent = selectedWord ? '已選擇「' + word.textContent + '」，請點選圖中的空格。' : '';
  });
  word.addEventListener('pointerdown', event => {
    if (event.button !== 0 || word.disabled || !reference.hidden) return;
    dragged = false;
    const { pointerId, clientX, clientY } = event;
    let preview;
    word.setPointerCapture(pointerId);
    function move(event) {
      if (!dragged && Math.hypot(event.clientX - clientX, event.clientY - clientY) < 6) return;
      if (!preview) {
        dragged = true;
        selectWord(word);
        preview = document.createElement('span');
        preview.className = 'classroom-drag-preview';
        preview.textContent = word.textContent;
        document.body.append(preview);
      }
      preview.style.left = event.clientX + 'px';
      preview.style.top = event.clientY + 'px';
    }
    function finish(event) {
      word.removeEventListener('pointermove', move);
      word.removeEventListener('lostpointercapture', finish);
      word.removeEventListener('pointerup', finish);
      preview?.remove();
      if (event.type !== 'pointerup' || !dragged) return;
      document.elementFromPoint(event.clientX, event.clientY)?.closest('.classroom-target:not(:disabled)')?.click();
    }
    word.addEventListener('pointermove', move);
    word.addEventListener('pointerup', finish);
    word.addEventListener('lostpointercapture', finish);
  });
  wordBank.append(word);
}

labels.forEach(([answer, x, y, width], index) => {
  const position = element => {
    element.style.left = x + '%';
    element.style.top = y + '%';
  };
  const solution = document.createElement('span');
  solution.className = 'overlay-label';
  solution.textContent = answer;
  position(solution);
  reference.append(solution);

  const target = document.createElement('button');
  const number = index + 1;
  target.type = 'button';
  target.className = 'overlay-label classroom-target';
  target.style.width = width + '%';
  target.setAttribute('aria-label', '空格 ' + number);
  position(target);
  target.addEventListener('click', () => {
    if (selectedWord) placeWord(selectedWord, target, answer, number);
    else labelStatus.textContent = '請先從圖片上方選一個詞語。';
  });
  targets.append(target);
});

reveal.addEventListener('click', () => {
  const showing = reference.hidden;
  reference.hidden = !showing;
  targets.hidden = showing;
  wordBank.inert = showing;
  selectWord(null);
  reveal.textContent = showing ? '隱藏參考標籤' : '顯示參考標籤';
  reveal.setAttribute('aria-pressed', String(showing));
});

resetLabels.addEventListener('click', () => {
  if (!reference.hidden) reveal.click();
  selectWord(null);
  filledLabels = 0;
  for (const word of wordBank.children) word.disabled = false;
  Array.from(targets.children).forEach((target, index) => {
    target.textContent = '';
    target.disabled = false;
    target.setAttribute('aria-label', '空格 ' + (index + 1));
  });
  labelStatus.textContent = '已清空，請重新填寫。';
});
const missions=[['請問從德明科大到西湖市場怎麼走？','沿著環山路一直往前走，到十字路口以後往左轉，經過麥當勞，再繼續往前走，市場就在你的左手邊。'],['請問從捷運站到康是美怎麼走？','從二號出口出站，往左邊走，康是美在牙醫診所和銀行中間。'],['請問基湖路在哪裡？','沿著環山路一直往前走，到十字路口以後過馬路，就是基湖路。'],['請問康是美在哪裡？','康是美在內湖路一段上，在牙醫診所和銀行中間。'],['請問銀行在哪裡？','銀行在康是美旁邊，在基湖路左側的內湖路一段上。']];missions.slice(0,3).forEach(([q,a],i)=>{const detail=document.createElement('details');detail.className='dialogue';const sum=document.createElement('summary');sum.textContent=q;const p=document.createElement('p');p.textContent=a;detail.append(sum,p);if(i===0)detail.open=true;$('dialogues').append(detail)});
const dialog=$('image-dialog');document.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{$('dialog-image').src=b.dataset.image;$('dialog-image').alt=b.dataset.caption;$('image-caption').textContent=b.dataset.caption;dialog.showModal()});$('close-image').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};$('projector').onclick=()=>{const on=document.body.classList.toggle('projector');$('projector').setAttribute('aria-pressed',String(on));$('projector').textContent=on?'一般模式':'投影模式'};

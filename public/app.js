/* 我的另一個人生：故事創作鷹架工作坊
 * 純前端 Vanilla JS。所有輔助只以提問、詞語、半成品句型骨架及引導回饋呈現，絕不代寫。
 */
(() => {
  'use strict';

  // ====================== 資料庫 ======================
  const PRESETS = {
    happy: ['買了夢寐以求的電單車', '領養了可愛的寵物', '努力成為年薪過百萬的人', '環遊世界', '組建溫馨家庭'],
    sad: ['心愛的寵物離世', '親愛的家人過身', '面對自己逐漸老去', '與伴侶離婚收場', '事業破產挫折'],
  };

  const WORDS = {
    sad: ['空蕩蕩', '鼻頭一酸', '強忍淚水', '悔不當初', '孤寂', '黯然神傷', '白髮蒼蒼', '物是人非', '依依不捨', '淚流滿面', '心如刀割'],
    happy: ['風馳電掣', '意氣風發', '欣喜若狂', '愛不釋手', '春風得意', '無憂無慮', '興高采烈', '心花怒放', '手舞足蹈'],
    link: ['緊接著', '出乎意料的是', '與此同時', '轉眼間', '就在這時', '不知不覺', '從那天起'],
    sense: ['映入眼簾', '耳邊響起', '撲鼻而來', '暖洋洋', '冷冰冰', '靜悄悄', '顫抖著', '緊緊握著'],
  };

  const SKELETONS = [
    '原以為擁有了＿＿就是幸福，直到＿＿才明白……',
    '看著＿＿的背影，我突然感到一陣＿＿，心中不禁想著：＿＿。',
    '雖然＿＿已經離開，但這段經歷教會了我＿＿。',
  ];

  const IDIOMS = ['一帆風順', '喜出望外', '垂頭喪氣', '傷心欲絕', '不知所措', '目瞪口呆', '熱淚盈眶', '百感交集', '忐忑不安', '恍然大悟',
    '歷歷在目', '無微不至', '刻骨銘心', '晴天霹靂', '驚慌失措', '心灰意冷', '東山再起', '永不放棄', '堅持不懈', '全力以赴', '再接再厲',
    '苦盡甘來', '雨過天晴', '失而復得', '心滿意足', '笑逐顏開', '眉開眼笑', '淚如雨下', '痛哭流涕', '若有所思', '恍如隔世', '光陰似箭',
    '日月如梭', '自言自語', '小心翼翼', '聚精會神', '迫不及待', '戀戀不捨', '千辛萬苦', '廢寢忘餐', '奄奄一息', '束手無策', '不屈不撓',
    '欣欣向榮', '五彩繽紛', '鳥語花香', '和藹可親', '語重心長', '默默無聞', '念念不忘', '飽經風霜', '平平安安', '一家團聚', '天倫之樂',
    '如釋重負', '大吃一驚', '心如止水', '悲痛欲絕', '一落千丈', '前所未有', '來之不易', '得來不易', '理所當然', '刻不容緩', '一事無成'];
  const GOOD_WORDS = [...new Set([...WORDS.sad, ...WORDS.happy, ...WORDS.sense, ...WORDS.link, ...IDIOMS])];

  const CARDS = [
    { key: 'p1', icon: '🏡', title: '起因與背景', goal: '主角當時的身分、環境與日常狀態',
      hints: (c) => [
        { t: '思考', text: '主角是誰？他當時幾多歲？是甚麼身分（學生、上班族、老闆……）？' },
        { t: '細想', text: `故事在甚麼地方開始（家中、街上、公司……）？在「${c.e}」發生之前，主角平日的生活是忙碌、平淡還是開心？` },
        { t: '骨架', skel: ['那年我＿＿歲，是一名＿＿。每天＿＿，日子過得＿＿。', '在＿＿的日子裏，我最期待的就是＿＿。'] },
      ] },
    { key: 'p2', icon: '⚡', title: '轉折與衝突', goal: '那件關鍵事件是如何突然發生的？',
      hints: (c) => [
        { t: '思考', text: `「${c.e}」是在哪一天、哪一刻發生的？` },
        { t: '細想', text: '事情發生前有沒有預兆？發生的一刻，主角第一個反應是甚麼？身邊的人又有甚麼反應？' },
        { t: '骨架', skel: ['就在＿＿的時候，＿＿突然＿＿，我＿＿地愣住了。', SKELETONS[0]] },
      ] },
    { key: 'p3', icon: '🔍', title: '五感與內心放大鏡', goal: '核心擴寫區！描寫當時看到的畫面、聽到的聲音、動作神態與內心掙扎', core: true,
      hints: (c) => [
        { t: '思考', text: '那一刻，你的眼睛看到甚麼？耳朵聽到甚麼？' },
        { t: '細想', text: c.mood === 'happy'
          ? '試從五感出發：看到的顏色、聽到的聲音、皮膚感受到的風或溫度；臉上有甚麼表情？手腳在做甚麼動作？心跳快不快？'
          : '主角的眼睛、鼻子、喉嚨有甚麼感覺？他想哭卻忍住了嗎？四周的環境是熱鬧還是空蕩蕩？他心裏有沒有兩把聲音在掙扎？' },
        { t: '骨架', skel: [SKELETONS[1], '我的耳邊彷彿響起＿＿的聲音，眼前浮現＿＿。', '我＿＿地握著＿＿，心裏＿＿。'] },
      ] },
    { key: 'p4', icon: '🌈', title: '結局與領悟', goal: '經歷這件事後主角的改變，自然帶出你想表達的領悟',
      hints: (c) => [
        { t: '思考', text: '經歷這件事後，主角有甚麼改變？想法、習慣或對人的態度有不同嗎？' },
        { t: '細想', text: '試把你想帶出的領悟藏在一個行動裏：主角之後會做甚麼不一樣的事？不要只寫「我明白了」。' },
        { t: '骨架', skel: [SKELETONS[2], '從那天起，我每天都會＿＿，因為我終於明白＿＿。'] },
      ] },
  ];

  const STAGES = [
    { n: 1, short: '苦與樂天秤', done: '完成苦與樂天秤' },
    { n: 2, short: '情節階梯', done: '完成情節構思' },
    { n: 3, short: '小導師回饋', done: '完成導師診斷修訂' },
    { n: 4, short: '成果匯出', done: '查看成果' },
  ];

  // ====================== 狀態 ======================
  const KEY = 'p6-story-scaffold-v1';
  const VKEY = 'p6-story-scaffold-versions-v1';
  const blank = () => ({
    name: '', cls: '', title: '',
    happy: [], sad: [],
    pick: null, // 未鎖定前的選擇 { text, mood }
    locked: null, // { text, mood }
    sections: { p1: '', p2: '', p3: '', p4: '' },
    hints: { p1: 0, p2: 0, p3: 0, p4: 0 },
    schema: 2, stage: 1, maxStage: 1,
    wbTab: null, view: 'card',
    feedback: null,
  });
  const defaultSettings = { voiceLang: 'zh-HK', aiMode: 'rule', teacherPrompt: '' };

  let state = load(KEY, blank());
  state = migrate(Object.assign(blank(), migrateData(state)));
  let settings = Object.assign({}, defaultSettings, load('p6-story-settings', {}));
  let versions = load(VKEY, []);
  versions.forEach((v) => migrateData(v.data));
  let lastTA = null;

  // 舊版（五階段、轉折組合）資料轉換為新版（四階段、單一事件）
  function migrateData(d) {
    if (!d || d.schema === 2) return d;
    const L = d.locked;
    if (L && L.mode && L.mode !== 'single') d.locked = L.mode === 'goodToBad' ? { text: L.sad, mood: 'sad' } : { text: L.happy, mood: 'happy' };
    else if (L) d.locked = { text: L.text, mood: L.mood };
    const map = { 1: 1, 2: 2, 3: 2, 4: 3, 5: 4 };
    d.stage = map[d.stage] || 1; d.maxStage = map[d.maxStage] || d.stage;
    delete d.pickMode; delete d.moralId; delete d.point; delete d.openMoral;
    d.schema = 2;
    return d;
  }
  function migrate(st) {
    migrateData(st);
    if (!st.pick || typeof st.pick.text !== 'string') st.pick = null;
    return st;
  }

  function load(k, fb) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch { return fb; }
  }
  function store(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { toast('⚠️ 儲存空間不足，請刪除部分舊版本', true); return false; }
  }
  let saveTimer;
  function save() {
    clearTimeout(saveTimer);
    $('#saveStatus').textContent = '儲存中…';
    saveTimer = setTimeout(() => {
      if (store(KEY, state)) $('#saveStatus').textContent = `✓ 已自動儲存 ${hhmm()}`;
    }, 350);
  }
  const saveSettings = () => store('p6-story-settings', settings);

  // ====================== 工具 ======================
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hhmm = (d = new Date()) => d.toLocaleTimeString('zh-HK', { hour: '2-digit', minute: '2-digit', hour12: false });
  const countChars = (t) => String(t || '').replace(/[\s\p{P}\p{S}]/gu, '').length;
  let toastTimer;
  function toast(msg, warn = false) {
    const t = $('#toast');
    t.textContent = msg; t.classList.toggle('warn', warn); t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  function ctx() {
    const L = state.locked;
    return { e: L ? L.text : '那件事', mood: L ? L.mood : 'happy' };
  }
  function eventLabel() {
    const L = state.locked; if (!L) return '';
    return `${L.mood === 'happy' ? '😊' : '😢'} ${L.text}`;
  }
  function moodLabel() {
    const L = state.locked; if (!L) return '';
    return L.mood === 'happy' ? '快樂／成就' : '失落／悲傷';
  }

  // 參考句子：預設事件直接配對；自訂事件按關鍵字配對；否則用通用句子
  function sentenceSet() {
    const L = state.locked; const lib = window.STORY_SENTENCES;
    if (!L || !lib) return null;
    if (lib.events[L.text]) return { set: lib.events[L.text], from: L.text };
    const t = L.text, happy = L.mood === 'happy';
    const rules = [
      [/電單車|摩托|車/, '買了夢寐以求的電單車', true],
      [/寵物|狗|貓|兔|倉鼠|金魚|鸚鵡/, happy ? '領養了可愛的寵物' : '心愛的寵物離世'],
      [/離婚|分開|分手/, '與伴侶離婚收場'],
      [/過身|離世|去世|病逝|死/, '親愛的家人過身'],
      [/老|白髮|退休/, '面對自己逐漸老去'],
      [/破產|倒閉|失業|生意失敗|欠債/, '事業破產挫折'],
      [/年薪|百萬|升職|發達|富有|老闆|事業/, happy ? '努力成為年薪過百萬的人' : '事業破產挫折'],
      [/環遊|旅行|旅遊|世界|出國/, '環遊世界', true],
      [/家庭|結婚|孩子|子女|BB|嬰兒/, '組建溫馨家庭', true],
    ];
    for (const [re, key, happyOnly] of rules) {
      if (re.test(t) && (!happyOnly || happy)) return { set: lib.events[key], from: key, similar: true };
    }
    return { set: lib.generic[happy ? 'happy' : 'sad'], generic: true };
  }

  // ====================== 渲染：框架 ======================
  function renderStepper() {
    $('#stepper').innerHTML = STAGES.map((s) => `
      <button class="step ${s.n === state.stage ? 'active' : ''} ${s.n < state.maxStage && s.n !== state.stage ? 'done' : ''}" data-action="goto" data-stage="${s.n}">
        <span class="num">${s.n < state.maxStage && s.n !== state.stage ? '✓' : s.n}</span>${s.short}
      </button>`).join('');
    $('#prevBtn').disabled = state.stage === 1;
    $('#nextBtn').hidden = state.stage === 4;
    $('#stageLabel').textContent = `階段 ${state.stage}／4`;
  }

  function renderCoreTags() {
    const tags = [];
    if (state.locked) tags.push(`<span class="ctag">${esc(eventLabel())}</span>`);
    $('#coreTags').innerHTML = tags.join('') || '<span class="hint-text">在階段一鎖定關鍵事件後，故事核心會顯示在這裏。</span>';
  }

  function renderDraft() {
    $('#draftSections').innerHTML = CARDS.map((c, i) => `
      <div class="draft-sec">
        <label for="d-${c.key}">${i + 1}. ${c.icon} ${c.title}<small id="dc-${c.key}"></small></label>
        <div class="ta-wrap">
          <textarea id="d-${c.key}" data-sec="${c.key}" placeholder="${esc(c.goal)}……（用自己的話寫）"></textarea>
          <button class="mic-btn" data-action="mic" data-target="d-${c.key}" aria-label="語音輸入">🎤</button>
        </div>
      </div>`).join('');
    syncSections();
  }

  function syncSections(except) {
    $$('textarea[data-sec]').forEach((ta) => {
      if (ta !== except && ta.value !== state.sections[ta.dataset.sec]) ta.value = state.sections[ta.dataset.sec];
    });
    updateCounts();
  }
  function updateCounts() {
    let total = 0;
    CARDS.forEach((c) => {
      const n = countChars(state.sections[c.key]); total += n;
      const lbl = n === 0 ? '未開始' : `${n} 字`;
      const el = $('#dc-' + c.key); if (el) el.textContent = lbl;
      const el2 = $('#lc-' + c.key);
      if (el2) {
        el2.innerHTML = n === 0 ? '<span>未開始</span>' : n < 30 ? `<span class="warn">${n} 字（建議最少 30 字）</span>` : `<span class="good">${n} 字 ✓</span>`;
      }
    });
    $('#totalCount').textContent = `${total} 字`;
  }

  function renderAll() {
    renderStepper(); renderCoreTags(); renderStage();
    $('#stuName').value = state.name; $('#stuClass').value = state.cls; $('#storyTitle').value = state.title;
    syncSections();
  }

  // ====================== 階段一 ======================
  function renderStage1() {
    const lean = Math.max(-12, Math.min(12, (state.sad.length - state.happy.length) * 4));
    const L = state.locked;
    const isSel = (side, text) => !L && state.pick && state.pick.text === text && state.pick.mood === side;
    const isLocked = (side, text) => L && L.text === text && L.mood === side;
    const list = (side) => state[side].length ? state[side].map((t, i) => `
      <li class="event-item ${isSel(side, t) || isLocked(side, t) ? 'selected' : ''}" data-action="pick" data-side="${side}" data-i="${i}">
        <span class="txt">${esc(t)}</span>
        <button class="del" data-action="del-event" data-side="${side}" data-i="${i}" aria-label="刪除">✕</button>
      </li>`).join('') : '<li class="empty">點擊下方標籤或自行輸入事件</li>';
    const chips = (side) => PRESETS[side].map((t) => `<button class="chip ${side} ${state[side].includes(t) ? 'used' : ''}" data-action="add-preset" data-side="${side}" data-text="${esc(t)}">＋ ${esc(t)}</button>`).join('');

    return `
      <div class="stage-head"><span class="stage-badge">階段一</span><div>
        <h2>⚖️ 苦與樂天秤</h2>
        <p class="stage-desc">想像你正在體驗「另一個人生」。人生中有哪些開心／成就的時刻？又有哪些難過／失落的時刻？</p></div></div>

      <div class="balance">
        <div class="beam-wrap"><span class="fulcrum-label">⚖️</span><div class="beam" style="transform: rotate(${lean}deg)"></div><div class="fulcrum"></div></div>
        <div class="pans">
          <div class="pan happy"><h3>😊 樂：開心／成就 <span class="count">${state.happy.length}</span></h3><ul class="event-list">${list('happy')}</ul></div>
          <div class="pan sad"><h3>😢 苦：難過／失落 <span class="count">${state.sad.length}</span></h3><ul class="event-list">${list('sad')}</ul></div>
        </div>
      </div>

      <div class="preset-group"><h4>😊 快樂／成就靈感標籤</h4><div class="chips">${chips('happy')}</div></div>
      <div class="preset-group"><h4>😢 難過／失落靈感標籤</h4><div class="chips">${chips('sad')}</div></div>

      <div class="add-row">
        <select id="newSide" aria-label="事件類別"><option value="happy">😊 樂</option><option value="sad">😢 苦</option></select>
        <input id="newEvent" type="text" placeholder="寫下你自己的點子……" enterkeyhint="done" />
        <button class="mic-btn" data-action="mic" data-target="newEvent" aria-label="語音輸入點子">🎤</button>
        <button class="btn primary" data-action="add-custom">加入天秤</button>
      </div>

      <div class="task-box">🎯 <b>任務：</b>在天秤上點選 <b>1 件「關鍵事件」</b>（苦或樂都可以），然後按「鎖定」作為故事核心。</div>
      ${L ? `
        <div class="locked-banner">🔒 <div>已鎖定故事核心：<br><strong>${esc(eventLabel())}</strong></div>
          <button class="btn small" data-action="unlock">🔓 解鎖重選</button></div>` : `
        <p class="hint-text">${state.pick ? `已選：⭐ ${esc(state.pick.text)}` : '在任何一邊點選一件事件。'}</p>
        <button class="btn secondary big" style="width:100%" data-action="lock">🔒 鎖定關鍵事件</button>`}`;
  }

  // ====================== 階段二：情節階梯 ======================
  function wordbankHTML() {
    const c = ctx();
    const tab = state.wbTab || (c.mood === 'sad' ? 'sad' : 'happy');
    const tabs = [['sad', '😢 失落詞庫'], ['happy', '😊 快樂詞庫'], ['link', '🔗 連接詞'], ['sense', '👀 五感詞'], ['skel', '🧩 句型骨架']];
    const body = tab === 'skel'
      ? SKELETONS.map((s) => `<button class="word skel" draggable="true" data-action="insert" data-text="${esc(s)}">${esc(s)}</button>`).join('')
      : WORDS[tab].map((w) => `<button class="word ${tab}" draggable="true" data-action="insert" data-text="${esc(w)}">${esc(w)}</button>`).join('');
    return `
      <div class="wordbank" id="wordbank">
        <h3>🧱 詞語積木 <span class="hint-text">（主題：${esc(moodLabel() || '未選')}；點擊插入游標位置，或長按拖曳到輸入框）</span></h3>
        <div class="tabs">${tabs.map(([k, l]) => `<button class="btn small ${tab === k ? 'on' : ''}" data-action="wb-tab" data-tab="${k}">${l}</button>`).join('')}</div>
        <div class="wb-body chips">${body}</div>
      </div>`;
  }

  function hintsHTML(card) {
    const c = ctx();
    const lv = state.hints[card.key];
    const hs = card.hints(c).slice(0, lv);
    return hs.map((h, i) => `<div class="hint-card"><b>第${'一二三'[i]}層・${h.t}：</b>${h.text ? esc(h.text) : ''}
      ${h.skel ? `<span class="hint-text">（點擊骨架插入，再自己填上「＿＿」）</span>` + h.skel.map((s) => `<button class="skeleton" data-action="insert" data-text="${esc(s)}" data-into="l-${card.key}">🧩 ${esc(s)}</button>`).join('') : ''}</div>`).join('');
  }

  function sentenceNote() {
    const r = sentenceSet();
    if (!r) return '<div class="task-box">⚠️ 請先回到階段一鎖定關鍵事件。</div>';
    if (r.generic) return `<div class="task-box">你的關鍵事件：<b>${esc(eventLabel())}</b>。這是你自創的事件，參考句子會留空「＿＿」讓你填上自己的內容。</div>`;
    if (r.similar) return `<div class="task-box">你的關鍵事件：<b>${esc(eventLabel())}</b>。參考句子取自相近的事件「${esc(r.from)}」，記得把人物和細節改成你的故事！</div>`;
    return `<div class="task-box">你的關鍵事件：<b>${esc(eventLabel())}</b>。參考句子是為這件事準備的，請把人物、地點和細節改成你自己的版本！</div>`;
  }
  function sentencesHTML(card) {
    const r = sentenceSet(); if (!r) return '';
    const list = r.set[card.key] || [];
    return `<details class="sentences" open>
      <summary>📝 參考句子（點擊放入，再改成你的版本）</summary>
      ${list.map((s) => `<button class="sentence" draggable="true" data-action="insert" data-text="${esc(s)}" data-into="l-${card.key}">${esc(s)}</button>`).join('')}
    </details>`;
  }

  function renderStage3() {
    return `
      <div class="stage-head"><span class="stage-badge">階段二</span><div>
        <h2>🪜 情節階梯與細節放大鏡</h2>
        <p class="stage-desc">一級一級地搭建故事。每張卡片都有「參考句子」幫你掌握文章脈絡，點擊即可放入，再改成你自己的故事。卡住了？按「神救援」逐層解鎖提示。</p></div></div>
      ${sentenceNote()}
      ${wordbankHTML()}
      ${CARDS.map((card, i) => `
        <div class="plot-card ${card.core ? 'focus3' : ''}" id="card-${card.key}">
          <h3>${card.icon} 卡片 ${i + 1}：${card.title} ${card.core ? '<span class="tag">核心擴寫區</span>' : ''}</h3>
          <p class="goal">${card.goal}</p>
          <div class="rescue">
            ${[1, 2, 3].map((n) => `<button class="btn small ${state.hints[card.key] >= n ? 'on' : ''}" data-action="hint" data-key="${card.key}" data-level="${n}" ${state.hints[card.key] < n - 1 ? 'disabled' : ''}>🛟 神救援 ${n}${state.hints[card.key] < n - 1 ? ' 🔒' : ''}</button>`).join('')}
          </div>
          ${sentencesHTML(card)}
          <div class="hint-stack" id="hints-${card.key}">${hintsHTML(card)}</div>
          <div class="ta-wrap" style="margin-top:8px">
            <textarea id="l-${card.key}" data-sec="${card.key}" placeholder="在這裏寫下你的「${card.title}」……"></textarea>
            <button class="mic-btn" data-action="mic" data-target="l-${card.key}" aria-label="語音輸入">🎤</button>
          </div>
          <div class="ta-foot"><span>右邊草稿區會同步顯示</span><span id="lc-${card.key}"></span></div>
        </div>`).join('')}`;
  }

  // ====================== 階段三：規則引擎 ======================
  const SEC_TIPS = {
    p1: '試補充主角的身分、年紀和生活環境，讓讀者認識他。',
    p2: '試補充事情發生的一刻：主角的動作是甚麼？心裏第一個想法是甚麼？',
    p3: '這是核心擴寫區！試加入動作描寫（例如雙手、眼神）或心理描寫（內心的掙扎和想法）。',
    p4: '試補充主角的改變和他以後會做的事，並自然帶出道理。',
  };
  const TRIGGERS = [
    { re: /電單車|引擎|摩托/, q: (s) => `你寫到「${s}」，能不能形容一下第一次發動引擎時的聲音，或是風吹過臉龐的感覺？` },
    { re: /寵物|狗|貓|兔/, q: (s) => `你寫到「${s}」，牠的毛摸上去是甚麼感覺？牠有甚麼獨特的小習慣令你難忘？` },
    { re: /哭|眼淚|淚/, q: (s) => `你寫到「${s}」，眼淚是怎樣流下來的？主角有沒有想忍住？當時他手上在做甚麼？` },
    { re: /開心|高興|快樂|興奮/, q: (s) => `你寫到「${s}」，除了說「開心」，可以用一個動作或表情讓讀者「看見」這份快樂嗎？` },
    { re: /傷心|難過|失落|悲傷/, q: (s) => `你寫到「${s}」，那份傷心是身體哪裏感覺到的？心口、喉嚨還是眼睛？` },
    { re: /醫院|病/, q: (s) => `你寫到「${s}」，醫院裏有甚麼聲音和氣味？那裏的燈光給你甚麼感覺？` },
    { re: /錢|百萬|年薪|公司|老闆|生意/, q: (s) => `你寫到「${s}」，主角得到（或失去）這些時，身邊的人有甚麼反應？他自己真正的感受是甚麼？` },
    { re: /旅行|飛機|環遊|國家/, q: (s) => `你寫到「${s}」，那個地方有甚麼特別的顏色、氣味或聲音？` },
    { re: /媽媽|爸爸|家人|婆婆|爺爺|嫲嫲|公公|太太|丈夫|孩子/, q: (s) => `你寫到「${s}」，這位家人當時的神情是怎樣的？他說了甚麼話？` },
    { re: /老|白髮|皺紋/, q: (s) => `你寫到「${s}」，主角照鏡子時看見了甚麼細節？他想起了哪段往事？` },
  ];
  const SENSE_RE = { 視覺: /看|望|見|眼前|映入|顏色|光/, 聽覺: /聽|聲|響|叫|靜/, 觸覺: /摸|握|冷|暖|熱|風|抱|觸/, 嗅覺味覺: /聞|香|臭|味|甜|苦|酸/ };

  function ruleFeedback() {
    const S = state.sections;
    const all = CARDS.map((c) => S[c.key]).join('\n');
    const fb = { length: [], flow: null, praise: [], questions: [], suggestions: [], words: [], source: 'rule' };

    CARDS.forEach((c, i) => {
      const n = countChars(S[c.key]);
      if (n < 30) fb.length.push(`段落 ${i + 1}「${c.title}」${n === 0 ? '還未開始' : `只有 ${n} 字`}（少於 30 字）。${SEC_TIPS[c.key]}`);
    });

    const thenCount = (all.match(/然後|後來/g) || []).length;
    if (thenCount > 3) fb.flow = { count: thenCount, alts: ['緊接著', '出乎意料的是', '與此同時', '轉眼間'] };

    const found = GOOD_WORDS.filter((w) => all.includes(w));
    if (found.length) fb.praise.push(`你運用了好詞「${found.slice(0, 6).join('」、「')}」，令文章更生動具體，做得好！`);
    const abb = [...new Set((all.match(/[一-鿿]([一-鿿])\1/g) || []).filter((w) => !found.includes(w)))];
    if (abb.length) fb.praise.push(`疊詞「${abb.slice(0, 3).join('」、「')}」讀起來很有節奏感！`);
    const aabb = [...new Set(all.match(/([一-鿿])\1([一-鿿])\2/g) || [])];
    if (aabb.length) fb.praise.push(`「${aabb.slice(0, 3).join('」、「')}」這類 AABB 詞語用得很自然。`);
    if (/好像|彷彿|仿佛|如同|似的|宛如/.test(all)) fb.praise.push('你用了比喻（好像／彷彿），讓讀者更容易想像畫面，很棒！');
    if (/「[^」]+」/.test(all)) fb.praise.push('你加入了人物對話，讓角色「活」了起來！');
    const senses = Object.entries(SENSE_RE).filter(([, re]) => re.test(S.p3)).map(([k]) => k);
    if (senses.length >= 2) fb.praise.push(`「五感與內心」一段用上了${senses.join('、')}描寫，細節很豐富！`);
    if (/心想|心裏|心中|暗暗|想著|想道/.test(all)) fb.praise.push('你寫出了主角的內心想法，讀者更能感受他的心情。');

    const clauses = all.split(/[，。！？；\n、：]/).map((s) => s.trim()).filter(Boolean);
    for (const t of TRIGGERS) {
      if (fb.questions.length >= 2) break;
      const cl = clauses.find((s) => t.re.test(s));
      if (cl) fb.questions.push(t.q(cl.length > 22 ? cl.slice(0, 22) + '……' : cl));
    }
    const missing = Object.keys(SENSE_RE).filter((k) => !senses.includes(k));
    if (fb.questions.length < 2 && S.p3.trim()) fb.questions.push(`在「五感與內心」一段，你還可以加入${missing.slice(0, 2).join('或') || '動作'}描寫嗎？那一刻還有甚麼細節？`);
    if (fb.questions.length < 2) fb.questions.push('故事中最重要的那一刻，主角的眼神和雙手在做甚麼？');

    if (!found.length) fb.suggestions.push('試從右邊的「詞語積木」選一兩個四字詞語，放進最合適的位置。');
    if (!fb.praise.length) fb.praise.push('你已經踏出了寫作的第一步，繼續加油！每段多寫一個細節，故事就會更精彩。');
    fb.words = (ctx().mood === 'sad' ? WORDS.sad : WORDS.happy).filter((w) => !all.includes(w)).slice(0, 5);
    return fb;
  }

  function highlightHTML(text) {
    const parts = esc(text).split(/(然後|後來)/g);
    return parts.map((p) => (p === '然後' || p === '後來') ? `<mark>${p}</mark>` : p).join('');
  }

  // 過濾 AI 回應：只接受字串陣列、限制長度，防止長段代寫內容
  function cleanList(arr, max = 4) {
    return (Array.isArray(arr) ? arr : []).filter((x) => typeof x === 'string').map((x) => x.trim())
      .filter((x) => x && (x.length <= 90 || x.includes('＿＿') || /[？?]/.test(x))).slice(0, max);
  }

  async function diagnose() {
    const btn = $('#diagBtn');
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> 小導師正在閱讀你的草稿……'; }
    createVersion('請小導師診斷前');
    const fb = ruleFeedback();
    if (settings.aiMode !== 'rule') {
      try {
        const res = await fetch('/api/tutor', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ provider: settings.aiMode, teacherPrompt: settings.teacherPrompt, event: eventLabel(), mood: moodLabel(), moral: '', sections: state.sections }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || 'AI error');
        const ai = data.feedback || {};
        const praise = cleanList(ai.praise, 3), qs = cleanList(ai.questions, 2), sug = cleanList(ai.suggestions, 3);
        if (praise.length) fb.praise = praise.concat(fb.praise.slice(0, 1));
        if (qs.length) fb.questions = qs;
        fb.suggestions = sug.concat(fb.suggestions).slice(0, 4);
        const w = (Array.isArray(ai.words) ? ai.words : []).filter((x) => typeof x === 'string' && x.length <= 8).slice(0, 6);
        if (w.length) fb.words = w;
        fb.source = settings.aiMode;
      } catch (e) {
        toast('AI 小導師暫時未能連線，已改用內建規則引擎 👍', true);
      }
    }
    fb.time = hhmm();
    state.feedback = fb; save();
    renderStage();
  }

  function renderStage4() {
    const fb = state.feedback;
    const src = fb ? (fb.source === 'rule' ? '內建規則引擎' : fb.source === 'gemini' ? 'Gemini（AI Gateway）' : 'OpenAI（AI Gateway）') : '';
    const all = CARDS.map((c) => state.sections[c.key]).filter(Boolean).join('\n\n');
    return `
      <div class="stage-head"><span class="stage-badge">階段三</span><div>
        <h2>🧑‍🏫 AI 寫作小導師</h2>
        <p class="stage-desc">小導師會讀你的草稿，給你讚美、提問和建議——但<b>不會</b>幫你寫。看完回饋後，到右邊草稿區親手修改吧！</p></div></div>
      <button id="diagBtn" class="btn primary big" style="width:100%" data-action="diagnose">🩺 請小導師診斷草稿</button>
      <p class="hint-text" style="text-align:center">目前模式：${settings.aiMode === 'rule' ? '內建規則引擎（離線可用）' : settings.aiMode === 'gemini' ? 'Gemini' : 'OpenAI'}　<button class="btn small ghost" data-action="open-settings">更改</button></p>
      ${fb ? `
        <p class="source-tag">🕒 ${esc(fb.time)} 診斷・來源：${src}</p>
        <div class="fb-section ${fb.length.length ? 'fb-warn' : 'fb-praise'}">
          <h3>📏 字數檢查</h3>
          ${fb.length.length ? `<ul>${fb.length.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p>四段都超過 30 字，內容充實！👏</p>'}
        </div>
        <div class="fb-section ${fb.flow ? 'fb-warn' : 'fb-praise'}">
          <h3>🔁 流水帳偵測</h3>
          ${fb.flow ? `<p>你用了 <b>${fb.flow.count}</b> 次「然後／後來」（已用黃色標記）。試換成其他連接詞，例如：</p>
            <div class="chips">${fb.flow.alts.map((w) => `<button class="word" data-action="insert" data-text="${w}">${w}</button>`).join('')}</div>
            <p class="hint-text">先在右邊草稿刪去一個「然後」，再點擊上面的詞語插入。</p>
            <div class="hl-preview">${highlightHTML(all)}</div>` : '<p>沒有過度使用「然後／後來」，句子銜接得不錯！</p>'}
        </div>
        <div class="fb-section fb-praise"><h3>🌟 亮點讚美</h3><ul>${fb.praise.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="fb-section fb-q"><h3>❓ 擴寫追問</h3><ul>${fb.questions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        ${fb.suggestions.length ? `<div class="fb-section"><h3>💡 小建議</h3><ul>${fb.suggestions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        ${fb.words && fb.words.length ? `<div class="fb-section"><h3>🧱 可以試用的詞語</h3><div class="chips">${fb.words.map((w) => `<button class="word" data-action="insert" data-text="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>` : ''}
        <p class="hint-text">修改後可以再按一次「診斷」，看看進步了多少！</p>` : `
        <div class="fb-section"><h3>小導師會檢查：</h3><ul>
          <li>📏 每段是否有 30 字或以上</li><li>🔁 有沒有太多「然後／後來」</li>
          <li>🌟 你用了哪些好詞、四字詞語</li><li>❓ 哪些地方可以寫得更細緻</li></ul></div>`}`;
  }

  // ====================== 階段四：成果匯出 ======================
  function storyParts() {
    return CARDS.map((c) => state.sections[c.key].trim()).filter(Boolean);
  }
  function storyTitle() { return state.title.trim() || '我的另一個人生'; }
  function plainStory() {
    const lines = [storyTitle(), `姓名：${state.name || '＿＿'}　班別：${state.cls || '＿＿'}`];
    if (state.locked) lines.push(`故事主題：${state.locked.text}`);
    lines.push('', ...storyParts().map((p) => '　　' + p.replace(/\n+/g, '\n　　')));
    return lines.join('\n');
  }

  function cardViewHTML() {
    return `<div class="story-card">
      <h2>${esc(storyTitle())}</h2>
      <div class="byline">${esc(state.cls || '')} ${esc(state.name || '')}</div>
      <div class="tags">${state.locked ? `<span class="ctag">${esc(eventLabel())}</span>` : ''}</div>
      ${storyParts().map((p) => p.split(/\n+/).map((x) => `<p>${esc(x)}</p>`).join('')).join('') || '<p class="hint-text">（草稿仍是空白）</p>'}
    </div>`;
  }
  function manuscriptHTML() {
    const cells = [];
    const pushRow = (text) => { // 段首空兩格
      const chars = [...('　　' + text)];
      const pad = (20 - (chars.length % 20)) % 20;
      chars.concat(Array(pad).fill('')).forEach((ch) => cells.push(`<div class="ms-cell">${esc(ch)}</div>`));
    };
    const titleChars = [...storyTitle()];
    const lead = Math.max(0, Math.floor((20 - titleChars.length) / 2));
    [...Array(lead).fill(''), ...titleChars].slice(0, 20).concat(Array(20).fill('')).slice(0, 20).forEach((ch) => cells.push(`<div class="ms-cell">${esc(ch)}</div>`));
    storyParts().forEach((p) => p.split(/\n+/).forEach((x) => pushRow(x.trim())));
    return `<div class="manuscript"><div class="ms-head">${esc(state.cls)} ${esc(state.name)}${state.locked ? '　｜　' + esc(state.locked.text) : ''}</div><div class="ms-grid">${cells.join('')}</div></div>`;
  }

  function renderStage5() {
    const n = storyParts().reduce((a, p) => a + countChars(p), 0);
    return `
      <div class="stage-head"><span class="stage-badge">階段四</span><div>
        <h2>🎉 成果匯出與總結</h2>
        <p class="stage-desc">恭喜你完成構思！四段草稿已組合成一篇文章（共 ${n} 字）。記得檢查一次，再繳交到 Google Classroom、Padlet 或 Seesaw。</p></div></div>
      <div class="export-actions">
        <button class="btn primary" data-action="copy">📋 一鍵複製</button>
        <button class="btn secondary" data-action="dl-txt">📄 下載 .txt</button>
        <button class="btn secondary" data-action="dl-doc">📝 下載 .doc</button>
        <button class="btn secondary" data-action="print">🖨️ 列印／PDF</button>
      </div>
      <div class="view-switch">
        <button class="btn ${state.view === 'card' ? 'on' : ''}" data-action="view" data-view="card">🎴 故事卡模式</button>
        <button class="btn ${state.view === 'ms' ? 'on' : ''}" data-action="view" data-view="ms">📜 稿紙模式</button>
      </div>
      ${state.view === 'ms' ? manuscriptHTML() : cardViewHTML()}`;
  }

  function renderStage() {
    const fns = [null, renderStage1, renderStage3, renderStage4, renderStage5];
    const pane = $('#scaffold');
    pane.innerHTML = fns[state.stage]();
    if (state.stage === 2) syncSections();
    updateCounts();
  }

  // ====================== 導航 ======================
  function canEnter(target) {
    if (target >= 2 && !state.locked) { toast('請先在階段一鎖定 1 件關鍵事件 🔒', true); return false; }
    return true;
  }
  function goto(n) {
    if (n === state.stage || n < 1 || n > 4) return;
    if (n > state.stage && !canEnter(n)) return;
    if (n > state.stage) createVersion(STAGES[state.stage - 1].done);
    state.stage = n; state.maxStage = Math.max(state.maxStage, n);
    save(); renderStepper(); renderStage();
    $('#scaffold').scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ====================== 版本歷史 ======================
  function snapshotData() {
    const { name, cls, title, happy, sad, locked, sections, hints, schema, stage, maxStage } = state;
    return JSON.parse(JSON.stringify({ name, cls, title, happy, sad, locked, sections, hints, schema, stage, maxStage }));
  }
  function createVersion(label, silent = true) {
    const data = snapshotData();
    const last = versions[0];
    if (silent && last && JSON.stringify(last.data) === JSON.stringify(data) && last.label === label) return;
    versions.unshift({ id: Date.now() + Math.random().toString(36).slice(2, 6), ts: Date.now(), label, data });
    versions = versions.slice(0, 40);
    store(VKEY, versions);
    if (!silent) toast(`📸 已建立版本：${hhmm()} - ${label}`);
    if ($('#historyDrawer').classList.contains('open')) renderVersions();
  }
  let previewId = null;
  function renderVersions() {
    const list = $('#versionList');
    list.innerHTML = versions.length ? versions.map((v) => {
      const n = CARDS.reduce((a, c) => a + countChars(v.data.sections[c.key]), 0);
      return `<li class="${v.id === previewId ? 'active' : ''}" data-action="preview-version" data-id="${v.id}">
        <div class="vinfo"><div class="vt">${hhmm(new Date(v.ts))} - ${esc(v.label)}</div>
        <div class="vm">${new Date(v.ts).toLocaleDateString('zh-HK')}・${n} 字・階段 ${v.data.stage}</div></div>
        <button class="btn small ghost" data-action="del-version" data-id="${v.id}" aria-label="刪除版本">🗑️</button></li>`;
    }).join('') : '<li class="empty">還沒有任何版本。</li>';
    const pv = $('#versionPreview');
    const v = versions.find((x) => x.id === previewId);
    if (!v) { pv.hidden = true; return; }
    pv.hidden = false;
    const d = v.data;
    const txt = [`題目：${d.title || '（未填）'}`, `樂：${d.happy.join('、') || '—'}`, `苦：${d.sad.join('、') || '—'}`, `關鍵事件：${d.locked ? d.locked.text : '—'}`, '',
      ...CARDS.map((c, i) => `【${i + 1}. ${c.title}】\n${d.sections[c.key] || '（空白）'}`)].join('\n');
    pv.innerHTML = `<h3>👀 預覽：${hhmm(new Date(v.ts))} - ${esc(v.label)}</h3><div class="pv">${esc(txt)}</div>
      <button class="btn primary big" style="width:100%;margin-top:10px" data-action="restore-version" data-id="${v.id}">↩️ 還原至此版本</button>`;
  }
  function restoreVersion(id) {
    const v = versions.find((x) => x.id === id); if (!v) return;
    if (!confirm(`確定還原至「${hhmm(new Date(v.ts))} - ${v.label}」？\n（現在的內容會先自動備份成一個版本）`)) return;
    createVersion('還原前自動備份');
    Object.assign(state, JSON.parse(JSON.stringify(v.data)), { feedback: null, pick: null });
    save(); renderAll(); closeHistory();
    toast('↩️ 已還原版本');
  }
  function openHistory() {
    previewId = null; renderVersions();
    $('#historyOverlay').hidden = false;
    $('#historyDrawer').classList.add('open'); $('#historyDrawer').setAttribute('aria-hidden', 'false');
  }
  function closeHistory() {
    $('#historyOverlay').hidden = true;
    $('#historyDrawer').classList.remove('open'); $('#historyDrawer').setAttribute('aria-hidden', 'true');
  }

  // ====================== 插入詞語 ======================
  function insertText(text, intoId) {
    let ta = intoId ? $('#' + intoId) : null;
    if (!ta) ta = lastTA && document.body.contains(lastTA) ? lastTA : null;
    if (!ta) ta = $(state.stage === 2 ? '#l-p3' : '#d-p1');
    if (!ta) return;
    const s = ta.selectionStart ?? ta.value.length, e = ta.selectionEnd ?? ta.value.length;
    ta.value = ta.value.slice(0, s) + text + ta.value.slice(e);
    const pos = s + text.length;
    ta.focus({ preventScroll: true });
    try { ta.setSelectionRange(pos, pos); } catch { /* ignore */ }
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    lastTA = ta;
    const card = CARDS.find((c) => c.key === ta.dataset.sec);
    toast(`已插入「${text.length > 12 ? text.slice(0, 12) + '…' : text}」${card ? '到「' + card.title + '」' : ''}`);
  }

  // ====================== 語音輸入 ======================
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null, recBtn = null;
  function stopMic() {
    if (rec) { try { rec.stop(); } catch { /* ignore */ } }
  }
  function startMic(targetId, btn) {
    if (!SR) {
      alert('😅 這個瀏覽器暫時不支援語音輸入。\n\n建議：\n• iPad 請使用最新版 Safari 開啟本網站；\n• 或使用 iPad 鍵盤上的「🎤 聽寫」按鈕（設定 > 一般 > 鍵盤 > 啟用聽寫）。');
      return;
    }
    if (rec) { stopMic(); if (recBtn === btn) return; }
    const target = $('#' + targetId); if (!target) return;
    rec = new SR();
    rec.lang = settings.voiceLang; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    recBtn = btn; btn.classList.add('listening');
    $('#micStatus').hidden = false;
    $('#micStatus').firstChild.textContent = `🎙️ 正在聆聽（${settings.voiceLang === 'zh-HK' ? '粵語' : '國語'}）……請說話 `;
    const base = target.value; const caret = target.selectionStart ?? base.length;
    const before = base.slice(0, caret), after = base.slice(caret);
    let finalText = '';
    rec.onresult = (ev) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
      }
      target.value = before + finalText + interim + after;
      target.dispatchEvent(new Event('input', { bubbles: true }));
    };
    rec.onerror = (ev) => {
      const msg = {
        'not-allowed': '請允許網站使用麥克風（Safari：網址列「大小」>「網站設定」>「麥克風」>「允許」）。',
        'service-not-allowed': '裝置未啟用語音辨識服務，請在 iPad 設定中開啟 Siri 與聽寫。',
        'no-speech': '聽不到聲音，請靠近 iPad 再說一次。',
        'audio-capture': '找不到麥克風，請檢查裝置。',
        network: '語音辨識需要網絡連線，請檢查 Wi-Fi。',
        'language-not-supported': '此裝置不支援所選語言，請在設定中切換粵語／國語。',
        aborted: '',
      }[ev.error] ?? `語音輸入出現問題（${ev.error}），請再試一次。`;
      if (msg) toast('🎤 ' + msg, true);
    };
    rec.onend = () => {
      target.value = before + finalText + after;
      target.dispatchEvent(new Event('input', { bubbles: true }));
      btn.classList.remove('listening'); $('#micStatus').hidden = true; rec = null; recBtn = null;
      if (finalText) toast('✓ 語音已轉成文字，記得檢查錯字喔！');
    };
    try { rec.start(); } catch (e) { toast('🎤 未能啟動語音輸入，請再試一次。', true); btn.classList.remove('listening'); $('#micStatus').hidden = true; rec = null; }
  }

  // ====================== 匯出 ======================
  async function copyStory() {
    const text = plainStory();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy'); ta.remove();
      if (!ok) { toast('複製失敗，請長按文字手動複製', true); return; }
    }
    toast('📋 已複製完整文章，可以貼到 Google Classroom／Padlet／Seesaw！');
  }
  function fileName(ext) {
    return `${state.cls || '六年級'}_${state.name || '學生'}_${storyTitle()}.${ext}`.replace(/[\\/:*?"<>|]/g, '');
  }
  function download(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(`⬇️ 已下載「${name}」`);
  }
  function downloadTxt() { download(new Blob(['﻿' + plainStory()], { type: 'text/plain;charset=utf-8' }), fileName('txt')); }
  function downloadDoc() {
    const paras = storyParts().map((p) => p.split(/\n+/).map((x) => `<p style="text-indent:2em;line-height:2;font-size:14pt">${esc(x)}</p>`).join('')).join('');
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>${esc(storyTitle())}</title><style>body{font-family:"PMingLiU","Songti TC",serif}</style></head><body>
<h1 style="text-align:center">${esc(storyTitle())}</h1>
<p style="text-align:center">姓名：${esc(state.name || '＿＿')}　班別：${esc(state.cls || '＿＿')}</p>
<p style="text-align:center;color:#555">${state.locked ? '故事主題：' + esc(state.locked.text) : ''}</p>
${paras}</body></html>`;
    download(new Blob(['﻿' + html], { type: 'application/msword' }), fileName('doc'));
  }
  function printStory() {
    $('#printArea').innerHTML = state.view === 'ms' ? manuscriptHTML() : cardViewHTML();
    setTimeout(() => window.print(), 50);
  }

  // ====================== 事件處理 ======================
  const actions = {
    goto: (el) => goto(+el.dataset.stage),
    next: () => goto(state.stage + 1),
    prev: () => goto(state.stage - 1),
    'add-preset': (el) => addEvent(el.dataset.side, el.dataset.text),
    'add-custom': () => {
      const inp = $('#newEvent'); const t = inp.value.trim();
      if (!t) { toast('請先寫下你的點子 ✏️', true); inp.focus(); return; }
      addEvent($('#newSide').value, t); inp.value = '';
    },
    'del-event': (el, ev) => {
      ev.stopPropagation();
      const side = el.dataset.side, i = +el.dataset.i, t = state[side][i];
      const L = state.locked;
      if (L && L.text === t && L.mood === side) { toast('這是已鎖定的關鍵事件，請先解鎖再刪除', true); return; }
      state[side].splice(i, 1);
      if (state.pick && state.pick.text === t) state.pick = null;
      save(); renderStage();
    },
    pick: (el) => {
      if (state.locked) { toast('已鎖定故事核心，如要更改請先「解鎖重選」'); return; }
      const side = el.dataset.side, t = state[side][+el.dataset.i];
      state.pick = { text: t, mood: side };
      save(); renderStage();
    },
    lock: () => {
      if (!state.pick) { toast('請先在天秤上點選 1 件事件 ⭐', true); return; }
      state.locked = { text: state.pick.text, mood: state.pick.mood };
      state.wbTab = null;
      save(); renderStage(); renderCoreTags();
      toast('🔒 已鎖定故事核心！可以進入情節階梯了');
    },
    unlock: () => { state.locked = null; save(); renderStage(); renderCoreTags(); },
    hint: (el) => {
      const k = el.dataset.key, lv = +el.dataset.level;
      if (state.hints[k] < lv) state.hints[k] = lv;
      save();
      const card = CARDS.find((c) => c.key === k);
      $('#hints-' + k).innerHTML = hintsHTML(card);
      $$(`[data-action="hint"][data-key="${k}"]`).forEach((b) => {
        const n = +b.dataset.level;
        b.classList.toggle('on', state.hints[k] >= n);
        b.disabled = state.hints[k] < n - 1;
        b.textContent = `🛟 神救援 ${n}${state.hints[k] < n - 1 ? ' 🔒' : ''}`;
      });
    },
    'wb-tab': (el) => { state.wbTab = el.dataset.tab; save(); const wb = $('#wordbank'); wb.outerHTML = wordbankHTML(); },
    insert: (el) => insertText(el.dataset.text, el.dataset.into),
    diagnose: () => diagnose(),
    view: (el) => { state.view = el.dataset.view; save(); renderStage(); },
    copy: () => copyStory(),
    'dl-txt': () => downloadTxt(),
    'dl-doc': () => downloadDoc(),
    print: () => printStory(),
    mic: (el) => startMic(el.dataset.target, el),
    'mic-stop': () => stopMic(),
    snapshot: () => createVersion('手動快照', false),
    'snapshot-named': () => { const i = $('#snapLabel'); createVersion(i.value.trim() || '手動快照', false); i.value = ''; renderVersions(); },
    'open-history': () => openHistory(),
    'close-history': () => closeHistory(),
    'preview-version': (el) => { previewId = el.dataset.id; renderVersions(); $('#versionPreview').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); },
    'restore-version': (el) => restoreVersion(el.dataset.id),
    'del-version': (el, ev) => {
      ev.stopPropagation();
      if (!confirm('確定刪除這個版本？')) return;
      versions = versions.filter((v) => v.id !== el.dataset.id); store(VKEY, versions);
      if (previewId === el.dataset.id) previewId = null; renderVersions();
    },
    'open-settings': () => openSettings(),
    'close-settings': () => { $('#settingsModal').hidden = true; },
    'reset-all': () => {
      if (!confirm('確定清除全部內容並重新開始？（現在的內容會先備份成一個版本）')) return;
      createVersion('清除前自動備份');
      state = blank(); save(); renderAll(); $('#settingsModal').hidden = true; toast('🧹 已重新開始');
    },
  };

  function addEvent(side, text) {
    if (state[side].includes(text)) { toast('這件事已經在天秤上了'); return; }
    state[side].push(text); save(); renderStage();
    toast(`已加入${side === 'happy' ? '「樂」' : '「苦」'}：${text}`);
  }

  function openSettings() {
    const m = $('#settingsModal'); m.hidden = false;
    $$('input[name="voiceLang"]').forEach((r) => { r.checked = r.value === settings.voiceLang; });
    $$('input[name="aiMode"]').forEach((r) => { r.checked = r.value === settings.aiMode; });
    $('#teacherPrompt').value = settings.teacherPrompt;
  }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    if (el.id === 'settingsModal') return;
    const fn = actions[el.dataset.action];
    if (fn) fn(el, ev);
  });
  $('#settingsModal').addEventListener('click', (ev) => { if (ev.target.id === 'settingsModal') ev.currentTarget.hidden = true; });

  document.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.dataset && t.dataset.sec) {
      state.sections[t.dataset.sec] = t.value; syncSections(t); save();
    } else if (t.id === 'stuName') { state.name = t.value; save(); }
    else if (t.id === 'stuClass') { state.cls = t.value; save(); }
    else if (t.id === 'storyTitle') { state.title = t.value; save(); }
    else if (t.id === 'teacherPrompt') { settings.teacherPrompt = t.value; saveSettings(); }
  });
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.name === 'voiceLang') { settings.voiceLang = t.value; saveSettings(); toast(`語音輸入已切換為${t.value === 'zh-HK' ? '粵語' : '國語／普通話'}`); }
    if (t.name === 'aiMode') { settings.aiMode = t.value; saveSettings(); if (state.stage === 3) renderStage(); }
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && ev.target.id === 'newEvent' && !ev.isComposing) { ev.preventDefault(); actions['add-custom'](); }
    if (ev.key === 'Escape') { closeHistory(); $('#settingsModal').hidden = true; }
  });

  // 追蹤最後聚焦的輸入框（詞語積木插入用）＋ 避免被虛擬鍵盤遮擋
  document.addEventListener('focusin', (ev) => {
    const t = ev.target;
    if (t.tagName === 'TEXTAREA' && t.dataset.sec) lastTA = t;
    if (t.matches('input[type="text"], textarea')) {
      setTimeout(() => t.scrollIntoView({ behavior: 'smooth', block: 'center' }), 350);
    }
  });
  // 詞語積木拖曳
  document.addEventListener('dragstart', (ev) => {
    const w = ev.target.closest && ev.target.closest('.word, .skeleton, .sentence');
    if (w) { ev.dataTransfer.setData('text/plain', w.dataset.text); ev.dataTransfer.effectAllowed = 'copy'; }
  });
  document.addEventListener('drop', (ev) => {
    const t = ev.target;
    if (t.tagName === 'TEXTAREA' && t.dataset.sec) setTimeout(() => t.dispatchEvent(new Event('input', { bubbles: true })), 0);
  });

  if (window.visualViewport) {
    const vv = window.visualViewport;
    const onVV = () => {
      const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--kb', kb + 'px');
      document.body.classList.toggle('kb-open', kb > 120);
    };
    vv.addEventListener('resize', onVV); vv.addEventListener('scroll', onVV);
  }
  window.addEventListener('pagehide', () => store(KEY, state));
  document.addEventListener('visibilitychange', () => { if (document.hidden) store(KEY, state); });

  // ====================== 啟動 ======================
  renderDraft();
  renderAll();
  $('#saveStatus').textContent = versions.length || state.happy.length ? '✓ 已載入上次進度' : '已自動儲存';
})();

const STORE_KEY = "integral_cockpit_v2";

const defaultState = {
  mastery:{},
  answers:{},
  mistakes:[],
  sessionsDone:{},
  currentSession:0,
  todayMinutes:0,
  settings:{goal:"95+",scope:"application",pace:"two"},
  notes:"",
  updatedAt:null
};

function clone(value){ return JSON.parse(JSON.stringify(value)); }
function loadState(){
  try{
    const stored = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if(!stored) return clone(defaultState);
    return {
      ...clone(defaultState),
      ...stored,
      mastery:{...stored.mastery},
      answers:{...stored.answers},
      mistakes:Array.isArray(stored.mistakes)?stored.mistakes:[],
      sessionsDone:{...stored.sessionsDone},
      settings:{...defaultState.settings,...stored.settings}
    };
  }catch{ return clone(defaultState); }
}

let state = loadState();
let timerId = null;
let timerSeconds = 50*60;
let timerElapsed = 0;
let practiceQueue = [];
let practiceIndex = 0;
let hintsUsed = 0;
let currentView = "today";

const points = COURSE.modules.flatMap(module => module.points.map(point => ({...point,moduleTitle:module.title,moduleId:module.id})));
const pointMap = Object.fromEntries(points.map(point => [point.id,point]));
const questionMap = Object.fromEntries(COURSE.questions.map(question => [question.id,question]));

function saveState(){
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORE_KEY,JSON.stringify(state));
  updateGlobalStats();
}

function toast(message){
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(()=>el.classList.remove("show"),2200);
}

function switchView(name){
  currentView = name;
  document.querySelectorAll(".view").forEach(view=>view.classList.toggle("active",view.id==="view-"+name));
  document.querySelectorAll("[data-view]").forEach(button=>button.classList.toggle("active",button.dataset.view===name));
  const labels = {today:"今天",map:"知识地图",practice:"练习",mistakes:"错题",settings:"设置与档案"};
  document.getElementById("crumbCurrent").textContent = labels[name] || "今天";
  if(name==="today") renderToday();
  if(name==="mistakes") renderMistakes();
  if(name==="settings") renderSettings();
  if(name==="map") renderKnowledge();
  if(name==="practice") updatePoolInfo();
  window.scrollTo({top:0,behavior:"smooth"});
}

function getMastery(id){ return state.mastery[id] || "new"; }
function isKnown(id){ return getMastery(id)==="known"; }

function updateGlobalStats(){
  const known = points.filter(point=>isKnown(point.id)).length;
  const learning = points.filter(point=>getMastery(point.id)==="learning").length;
  const percent = points.length ? Math.round((known + learning*.5) / points.length * 100) : 0;
  document.getElementById("railMastery").textContent = percent+"%";
  document.getElementById("railMasteryBar").style.width = percent+"%";
  document.getElementById("mistakeCount").textContent = state.mistakes.length;
  document.getElementById("mobileMistakeCount").textContent = state.mistakes.length;
  document.getElementById("todayMistakes").textContent = state.mistakes.length;
  document.getElementById("todayKnown").textContent = known;
  document.getElementById("todayMinutes").textContent = state.todayMinutes;
}

function planDayForIndex(index){
  if(state.settings.pace==="one") return index+1;
  if(state.settings.pace==="sprint") return 1;
  return Math.floor(index/2)+1;
}

function settingLabels(){
  const goal = state.settings.goal==="80-chapter" ? "本章 80" : state.settings.goal==="80-total" ? "整卷 80" : "95+";
  const scope = state.settings.scope==="core" ? "核心积分" : state.settings.scope==="improper" ? "积分与反常" : "积分与应用";
  const daily = state.settings.pace==="one" ? "50 min / 天" : state.settings.pace==="sprint" ? "集中冲刺" : "100 min / 天";
  return {goal,scope,daily};
}

function renderToday(){
  const index = Math.max(0,Math.min(COURSE.sessions.length-1,state.currentSession || 0));
  const session = COURSE.sessions[index];
  const next = COURSE.sessions[Math.min(COURSE.sessions.length-1,index+1)];
  const labels = settingLabels();
  document.getElementById("profilePill").textContent = `${labels.goal} · ${labels.daily}`;
  document.querySelector(".rail-summary p").textContent = `当前档案：${labels.goal} / ${labels.scope} / ${labels.daily}`;
  document.getElementById("sessionKicker").textContent = `DAY ${planDayForIndex(index)} · ${session.id}`;
  document.getElementById("sessionTitle").textContent = session.title;
  document.getElementById("sessionDesc").textContent = session.desc;
  document.getElementById("sessionFormula").innerHTML = session.formula;
  document.getElementById("sessionCheck").textContent = session.check;
  document.getElementById("sessionDuration").textContent = "50 MIN";
  document.getElementById("sessionPair").innerHTML = session.pair.map(([title,text])=>`<div><b>${title}</b><span>${text}</span></div>`).join("");
  document.getElementById("todayProgress").textContent = state.sessionsDone[session.id] ? "100%" : "0%";
  document.getElementById("todayDate").textContent = new Date().toLocaleDateString("zh-CN",{month:"2-digit",day:"2-digit",weekday:"short"});
  document.getElementById("sessionRoute").innerHTML = COURSE.sessions.map((item,itemIndex)=>{
    const status = state.sessionsDone[item.id] ? "done" : itemIndex===index ? "active" : "";
    return `<button class="route-item ${status}" data-session-index="${itemIndex}"><span class="route-dot"></span><b>${item.title.replace("：",": ")}</b><small>${item.id} · DAY ${planDayForIndex(itemIndex)}</small></button>`;
  }).join("");
  const totalDays = state.settings.pace==="one" ? 6 : state.settings.pace==="sprint" ? 1 : 3;
  document.getElementById("planHeading").textContent = `${totalDays} 天，六场`;
  document.getElementById("planSub").textContent = state.settings.pace==="one" ? "每天一场，每场 50 分钟。" : state.settings.pace==="sprint" ? "同一天完成六场，至少每两场休息 10 分钟。" : "每天两场，中间至少休息 10 分钟。";
  document.getElementById("planDayLabel").textContent = `DAY ${planDayForIndex(index)}`;
  document.querySelectorAll("[data-session-index]").forEach(button=>{
    button.onclick = ()=>{ state.currentSession=Number(button.dataset.sessionIndex); saveState(); renderToday(); };
  });
  document.getElementById("nextTitle").textContent = next.title;
  document.getElementById("nextSignal").textContent = next.next.signal;
  document.getElementById("nextMove").textContent = next.next.move;
  document.getElementById("nextCheck").textContent = next.next.check;
  document.getElementById("completeSession").textContent = state.sessionsDone[session.id] ? "本场已完成" : "完成本场";
  document.getElementById("completeSession").disabled = !!state.sessionsDone[session.id];
  updateGlobalStats();
}

function completeSession(){
  const index = Math.max(0,Math.min(COURSE.sessions.length-1,state.currentSession || 0));
  const session = COURSE.sessions[index];
  state.sessionsDone[session.id] = true;
  if(index < COURSE.sessions.length-1) state.currentSession = index+1;
  saveState();
  renderToday();
  toast(index < COURSE.sessions.length-1 ? "本场已记录，切到下一场" : "六场主线已完成");
}

function startTimer(){
  if(timerId){
    clearInterval(timerId);
    timerId=null;
    document.getElementById("timerPill").classList.remove("running");
    document.getElementById("timerState").textContent = "继续专注";
    return;
  }
  document.getElementById("timerPill").classList.add("running");
  document.getElementById("timerState").textContent = "专注中 · 暂停";
  timerId = setInterval(()=>{
    timerSeconds = Math.max(0,timerSeconds-1);
    timerElapsed++;
    renderTimer();
    if(timerElapsed >= 60){
      state.todayMinutes += 1;
      timerElapsed = 0;
      saveState();
    }
    if(timerSeconds===0){
      clearInterval(timerId); timerId=null;
      document.getElementById("timerState").textContent = "本场已结束";
      document.getElementById("timerPill").classList.remove("running");
      toast("50 分钟专注已结束，完成本场后再切到下一步");
    }
  },1000);
}

function renderTimer(){
  const minutes = String(Math.floor(timerSeconds/60)).padStart(2,"0");
  const seconds = String(timerSeconds%60).padStart(2,"0");
  document.getElementById("clock").textContent = `${minutes}:${seconds}`;
}

function renderKnowledge(){
  const active = document.querySelector("#mapFilters .filter-btn.active")?.dataset.filter || "all";
  const filters = [
    ["all","全部"],["A","不定积分基础"],["B","换元与分部"],["C","定积分"],["D","95+ 拓展"]
  ];
  if(!document.getElementById("mapFilters").children.length){
    document.getElementById("mapFilters").innerHTML = filters.map(([id,label])=>`<button class="filter-btn ${id==='all'?'active':''}" data-filter="${id}">${label}</button>`).join("");
    document.querySelectorAll("#mapFilters .filter-btn").forEach(button=>button.onclick=()=>{
      document.querySelectorAll("#mapFilters .filter-btn").forEach(item=>item.classList.remove("active"));
      button.classList.add("active");
      renderKnowledge();
    });
  }
  const modules = COURSE.modules.filter(module=>active==="all" || module.title.startsWith(active));
  document.getElementById("knowledgeModules").innerHTML = modules.map(module=>`
    <section class="module">
      <div class="module-head"><h2>${module.title}</h2><span>${module.subtitle}</span></div>
      <div class="point-grid">${module.points.map(point=>`
        <button class="point-card" data-point-id="${point.id}">
          <span><b>${point.id} · ${point.title}</b><small>${point.level} · ${point.phase} 分路线</small></span>
          <span class="mastery ${getMastery(point.id)}">${masteryLabel(getMastery(point.id))}</span>
        </button>`).join("")}
      </div>
    </section>`).join("");
  document.querySelectorAll("[data-point-id]").forEach(button=>button.onclick=()=>openPoint(button.dataset.pointId));
  updateGlobalStats();
}

function masteryLabel(value){ return value==="known"?"会做":value==="learning"?"半懂":"未学"; }

function openPoint(id){
  const point = pointMap[id];
  if(!point) return;
  document.getElementById("pointModalMeta").textContent = `${point.id} · ${point.level} · ${point.phase} 分路线`;
  document.getElementById("pointModalTitle").textContent = point.title;
  document.getElementById("pointModalBody").innerHTML = `
    <p class="point-concept">${point.concept}</p>
    <div>${point.formulas.map(formula=>`<div class="point-formula">${formula}</div>`).join("")}</div>
    <section class="modal-section"><h3>易错点</h3><ul>${point.pitfalls.map(item=>`<li>${item}</li>`).join("")}</ul></section>
    <section class="modal-section"><h3>题型地图</h3>${point.types.map(([name,method])=>`<div class="type-item"><b>${name}</b><span>${method}</span></div>`).join("")}</section>
    <section class="modal-section"><h3>母题</h3><div class="example-q">${point.exampleQ}</div><button class="secondary" id="showPointAnswer">先自己做，再看答案</button><div class="example-a" id="pointAnswer">${point.exampleA}</div></section>
    <section class="modal-section"><h3>掌握状态</h3><div class="modal-actions">
      ${["new","learning","known"].map(value=>`<button class="mastery-choice ${getMastery(id)===value?'selected':''}" data-mastery="${value}">${masteryLabel(value)}</button>`).join("")}
      <button class="primary" id="practiceThisPoint">做这个知识点</button>
    </div></section>`;
  document.getElementById("pointModal").classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("showPointAnswer").onclick = ()=>document.getElementById("pointAnswer").classList.toggle("open");
  document.querySelectorAll("[data-mastery]").forEach(button=>button.onclick=()=>{
    state.mastery[id] = button.dataset.mastery;
    saveState();
    document.querySelectorAll("[data-mastery]").forEach(item=>item.classList.toggle("selected",item===button));
    renderKnowledge();
  });
  document.getElementById("practiceThisPoint").onclick = ()=>{
    closePoint();
    document.getElementById("practicePoint").value = id;
    switchView("practice");
    drawQuestions(1);
  };
}

function closePoint(){
  document.getElementById("pointModal").classList.remove("open");
  document.body.style.overflow = "";
}

function initPractice(){
  const select = document.getElementById("practicePoint");
  select.innerHTML = `<option value="all">全部知识点</option>` + points.map(point=>`<option value="${point.id}">${point.id} · ${point.title}</option>`).join("");
  select.onchange = updatePoolInfo;
  document.getElementById("practiceDiff").onchange = updatePoolInfo;
  updatePoolInfo();
}

function getPool(){
  const point = document.getElementById("practicePoint").value;
  const diff = document.getElementById("practiceDiff").value;
  return COURSE.questions.filter(question=>(point==="all" || question.point===point) && (diff==="all" || String(question.diff)===diff));
}

function updatePoolInfo(){
  const pool = getPool();
  document.getElementById("poolInfo").textContent = `当前 ${pool.length} 题 / 题库 ${COURSE.questions.length} 题`;
}

function shuffle(array){
  const result = [...array];
  for(let i=result.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]]; }
  return result;
}

function drawQuestions(count){
  const pool = getPool();
  if(!pool.length){ toast("这个筛选下暂时没有题"); return; }
  practiceQueue = shuffle(pool).slice(0,Math.min(count,pool.length));
  practiceIndex = 0;
  hintsUsed = 0;
  renderQuiz();
}

function startQuestion(question){
  practiceQueue = [question];
  practiceIndex = 0;
  hintsUsed = 0;
  switchView("practice");
  renderQuiz();
}

function renderQuiz(){
  const question = practiceQueue[practiceIndex];
  if(!question){
    document.getElementById("quizStage").innerHTML = `<div class="empty-state"><span class="empty-mark">∫</span><h2>今天先做一道</h2><p>选择知识点后抽题。答错会自动进入错题本。</p></div>`;
    return;
  }
  const point = pointMap[question.point];
  const answer = state.answers[question.id] || {streak:0};
  const choices = question.type==="mcq" ? `<div class="choice-list">${question.options.map((option,index)=>`<button class="choice-answer" data-choice="${index}">${String.fromCharCode(65+index)}. ${option}</button>`).join("")}</div>` : "";
  document.getElementById("quizStage").innerHTML = `
    <article class="quiz-card">
      <div class="quiz-meta">
        <span>${question.point} · ${point.title}</span>
        <span class="difficulty">${[1,2,3].map(level=>`<i class="${level<=question.diff?'on':''}"></i>`).join("")}</span>
      </div>
      <h2 class="quiz-question">${question.task}</h2>
      <p class="quiz-brief">${question.brief}</p>
      ${question.type==="mcq" ? choices : `<div class="task-box">先在纸上完成计算，再展开解析自评。</div>`}
      <div class="quiz-bottom">
        <button class="hint-btn" id="hintButton">给我提示</button>
        ${question.type==="open" ? `<button class="primary" id="revealSolution">写完了，看解析</button>` : ""}
        <span class="draw-progress">${practiceIndex+1}/${practiceQueue.length} · 连对 ${answer.streak||0}/2</span>
      </div>
      <div class="hint-box hidden" id="hintBox"></div>
      <div class="solution-box" id="solutionBox">
        <b>解析</b><br>${question.solution}
        <div class="grade-row" id="gradeRow">
          <button class="grade-btn right" data-grade="right">我做对了</button>
          <button class="grade-btn wrong" data-grade="wrong">我没做对</button>
        </div>
      </div>
      <div class="quiz-bottom hidden" id="afterAnswer"><button class="secondary" id="nextQuestion">${practiceIndex<practiceQueue.length-1?"下一题":"再抽一道"}</button></div>
    </article>`;
  document.getElementById("hintButton").onclick = showHint;
  if(question.type==="mcq"){
    document.querySelectorAll("[data-choice]").forEach(button=>button.onclick=()=>chooseAnswer(question,Number(button.dataset.choice)));
  }else{
    document.getElementById("revealSolution").onclick = ()=>{
      document.getElementById("solutionBox").classList.add("open");
      document.getElementById("gradeRow").classList.add("show");
      document.getElementById("revealSolution").disabled = true;
    };
    document.querySelectorAll("[data-grade]").forEach(button=>button.onclick=()=>gradeQuestion(question,button.dataset.grade==="right"));
  }
  document.getElementById("nextQuestion")?.addEventListener("click",nextQuestion);
}

function showHint(){
  const question = practiceQueue[practiceIndex];
  const box = document.getElementById("hintBox");
  box.classList.remove("hidden");
  const hint = question.hints[Math.min(hintsUsed,question.hints.length-1)];
  box.innerHTML = `<b>提示 ${hintsUsed+1}</b><br>${hint}`;
  hintsUsed = Math.min(hintsUsed+1,question.hints.length-1);
}

function chooseAnswer(question,index){
  const buttons = [...document.querySelectorAll("[data-choice]")];
  if(buttons.some(button=>button.disabled)) return;
  buttons.forEach((button,buttonIndex)=>{
    button.disabled = true;
    if(buttonIndex===question.answer) button.classList.add("correct");
    else if(buttonIndex===index) button.classList.add("wrong");
  });
  document.getElementById("solutionBox").classList.add("open");
  document.getElementById("afterAnswer").classList.remove("hidden");
  recordAnswer(question,index===question.answer);
}

function gradeQuestion(question,correct){
  document.getElementById("gradeRow").classList.remove("show");
  document.getElementById("afterAnswer").classList.remove("hidden");
  recordAnswer(question,correct);
}

function recordAnswer(question,correct){
  const previous = state.answers[question.id] || {streak:0,attempts:0};
  const streak = correct ? (previous.streak||0)+1 : 0;
  state.answers[question.id] = {streak,attempts:(previous.attempts||0)+1,lastResult:correct?"right":"wrong",lastAt:Date.now()};
  const mistakeIndex = state.mistakes.findIndex(item=>item.id===question.id);
  if(!correct && mistakeIndex<0){
    state.mistakes.push({id:question.id,streak:0,addedAt:Date.now(),firstError:"待补充"});
  }
  if(correct && mistakeIndex>=0){
    const mistake = state.mistakes[mistakeIndex];
    mistake.streak = (mistake.streak||0)+1;
    mistake.lastAt = Date.now();
    if(mistake.streak>=2) state.mistakes.splice(mistakeIndex,1);
  }
  saveState();
  toast(correct?"已记录：独立做对":"已收进错题本，隔天再验");
}

function nextQuestion(){
  if(practiceIndex < practiceQueue.length-1){ practiceIndex++; hintsUsed=0; renderQuiz(); }
  else { practiceQueue=[]; practiceIndex=0; drawQuestions(1); }
}

function renderMistakes(){
  const box = document.getElementById("mistakeList");
  document.getElementById("mistakeSummary").textContent = state.mistakes.length ? `共 ${state.mistakes.length} 道待复查` : "当前没有错题";
  if(!state.mistakes.length){
    box.innerHTML = `<div class="empty-state"><span class="empty-mark">✓</span><h2>错题本为空</h2><p>做错的题会自动进来。连续两次独立做对后移出。</p></div>`;
    updateGlobalStats();
    return;
  }
  const rows = state.mistakes.map(mistake=>{
    const question = questionMap[mistake.id];
    if(!question) return "";
    return `<article class="mistake-item">
      <div class="mistake-head"><b>${question.point} · ${pointMap[question.point].title}</b><span>连对 ${mistake.streak||0}/2</span></div>
      <div class="mistake-question">${question.task}</div>
      <div class="mistake-foot">
        <button class="mini-btn" data-review-id="${question.id}">现在重做</button>
        <button class="mini-btn right" data-mistake-right="${question.id}">独立做对一次</button>
        <button class="mini-btn" data-mistake-remove="${question.id}">移出错题本</button>
      </div>
    </article>`;
  }).join("");
  box.innerHTML = `<div class="mistake-list">${rows}</div>`;
  document.querySelectorAll("[data-review-id]").forEach(button=>button.onclick=()=>startQuestion(questionMap[button.dataset.reviewId]));
  document.querySelectorAll("[data-mistake-right]").forEach(button=>button.onclick=()=>markMistakeRight(button.dataset.mistakeRight));
  document.querySelectorAll("[data-mistake-remove]").forEach(button=>button.onclick=()=>{
    state.mistakes = state.mistakes.filter(item=>item.id!==button.dataset.mistakeRemove);
    saveState(); renderMistakes(); toast("已手动移出错题本");
  });
  updateGlobalStats();
}

function markMistakeRight(id){
  const mistake = state.mistakes.find(item=>item.id===id);
  if(!mistake) return;
  mistake.streak = (mistake.streak||0)+1;
  mistake.lastAt = Date.now();
  if(mistake.streak>=2){
    state.mistakes = state.mistakes.filter(item=>item.id!==id);
    toast("连续两次做对，已移出错题本");
  }else toast("已记一次，再做对一次就移出");
  saveState(); renderMistakes();
}

function renderSettings(){
  const values = state.settings;
  document.querySelectorAll("[data-setting]").forEach(group=>{
    const key = group.dataset.setting;
    group.querySelectorAll("[data-value]").forEach(button=>button.classList.toggle("selected",button.dataset.value===values[key]));
    group.querySelectorAll("[data-value]").forEach(button=>button.onclick=()=>{
      state.settings[key]=button.dataset.value;
      saveState(); renderSettings(); renderToday(); toast("学习档案已更新");
    });
  });
  document.getElementById("notesText").value = state.notes || "";
}

function buildReport(){
  const known = points.filter(point=>isKnown(point.id));
  const learning = points.filter(point=>getMastery(point.id)==="learning");
  const done = COURSE.sessions.filter(session=>state.sessionsDone[session.id]).map(session=>session.id);
  return [
    "积分训练舱学习报告",
    `生成时间：${new Date().toLocaleString("zh-CN")}`,
    `目标：${state.settings.goal}`,
    `范围：${state.settings.scope}`,
    `节奏：${state.settings.pace}`,
    `完成场次：${done.length?done.join("、"):"暂无"}`,
    `已掌握：${known.length?known.map(item=>item.id).join("、"):"暂无"}`,
    `半懂：${learning.length?learning.map(item=>item.id).join("、"):"暂无"}`,
    `错题：${state.mistakes.length?state.mistakes.map(item=>item.id).join("、"):"暂无"}`,
    `今天专注：${state.todayMinutes} 分钟`,
    `备注：${state.notes||"暂无"}`
  ].join("\n");
}

function exportData(){
  const blob = new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `积分学习档案-${new Date().toISOString().slice(0,10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  toast("学习档案已导出");
}

function copyReport(){
  const report = buildReport();
  document.getElementById("reportText").value = report;
  navigator.clipboard?.writeText(report).then(()=>toast("学习报告已复制")).catch(()=>toast("报告已生成，请手动复制"));
}

function importData(file){
  const reader = new FileReader();
  reader.onload = ()=>{
    try{
      const imported = JSON.parse(reader.result);
      if(!imported || typeof imported!=="object" || !imported.mastery) throw new Error("格式不对");
      state = {...clone(defaultState),...imported,settings:{...defaultState.settings,...(imported.settings||{})}};
      saveState(); renderToday(); renderKnowledge(); renderSettings(); renderMistakes();
      toast("学习档案已导入");
    }catch{ toast("导入失败：文件不是本站档案"); }
  };
  reader.readAsText(file);
}

function bindEvents(){
  document.querySelectorAll("[data-view]").forEach(button=>button.onclick=()=>switchView(button.dataset.view));
  document.querySelectorAll("[data-view-link]").forEach(link=>link.onclick=event=>{
    event.preventDefault();
    switchView(link.dataset.viewLink);
  });
  document.getElementById("startSession").onclick = startTimer;
  document.getElementById("timerPill").onclick = startTimer;
  document.getElementById("completeSession").onclick = completeSession;
  document.getElementById("goNextSession").onclick = ()=>{
    state.currentSession = Math.min(COURSE.sessions.length-1,(state.currentSession||0)+1);
    saveState(); renderToday(); window.scrollTo({top:0,behavior:"smooth"});
  };
  document.getElementById("openSessionPoint").onclick = ()=>{
    const session = COURSE.sessions[state.currentSession||0];
    openPoint(session.points[0]);
  };
  document.getElementById("drawOne").onclick = ()=>drawQuestions(1);
  document.getElementById("drawFive").onclick = ()=>drawQuestions(5);
  document.getElementById("reviewMistake").onclick = ()=>{
    if(!state.mistakes.length){ toast("错题本是空的"); return; }
    startQuestion(questionMap[state.mistakes[0].id]);
  };
  document.getElementById("exportData").onclick = exportData;
  document.getElementById("copyReport").onclick = copyReport;
  document.getElementById("importData").onchange = event=>{ if(event.target.files[0]) importData(event.target.files[0]); };
  document.getElementById("saveNotes").onclick = ()=>{
    state.notes = document.getElementById("notesText").value.trim();
    saveState();
    document.getElementById("notesStatus").textContent = "已保存";
    setTimeout(()=>document.getElementById("notesStatus").textContent="",1600);
  };
  document.getElementById("resetProgress").onclick = ()=>{
    if(!confirm("确定清空掌握度、错题和场次进度吗？备注与学习档案设置会保留。")) return;
    const settings = {...state.settings};
    const notes = state.notes;
    state = clone(defaultState);
    state.settings = settings;
    state.notes = notes;
    saveState(); renderToday(); renderKnowledge(); renderMistakes(); renderSettings();
    toast("学习进度已重置");
  };
  document.getElementById("closePointModal").onclick = closePoint;
  document.getElementById("pointModal").onclick = event=>{ if(event.target.id==="pointModal") closePoint(); };
  document.addEventListener("keydown",event=>{ if(event.key==="Escape") closePoint(); });
}

function init(){
  bindEvents();
  initPractice();
  renderToday();
  renderKnowledge();
  renderMistakes();
  renderSettings();
  renderTimer();
  updateGlobalStats();
  if("serviceWorker" in navigator && location.protocol.startsWith("http")){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
}

init();

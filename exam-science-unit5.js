(() => {
  'use strict';
  const SECTIONS = {
    'science-7-1-5-1': {
      code:'5-1', title:'刺激與反應', section:'section-01',
      root:'chapter-bank/science/7-1/unit-05/section-01',
      levels:{
        easy:{label:'簡易',icon:'🌱',count:20,desc:'刺激、反應、受器、動器與感覺疲勞、後像等基本概念。'},
        medium:{label:'中等',icon:'🌿',count:20,desc:'情境與挖空題幹，全部以四選一呈現。'},
        hard:{label:'困難',icon:'🌳',count:30,desc:'感覺疲勞辨析、後像互補色、水溫活動與實驗推論。'}
      },
      sub:'簡易 20 題、中等 20 題（情境挖空選擇題）、困難 30 題；百分比計分，保留錯題歷程。'
    },
    'science-7-1-5-2': {
      code:'5-2', title:'神經系統', section:'section-02',
      root:'chapter-bank/science/7-1/unit-05/section-02',
      levels:{
        easy:{label:'簡易',icon:'🌱',count:20,desc:'神經元、中樞與周圍神經、大腦小腦腦幹脊髓等基本概念。'},
        medium:{label:'中等',icon:'🌿',count:20,desc:'情境與挖空題幹，全部以四選一呈現。'},
        hard:{label:'困難',icon:'🌳',count:30,desc:'傳導路徑、反射與意識行為、反應時間與接尺實驗推論。'}
      },
      sub:'簡易 20 題、中等 20 題（情境挖空選擇題）、困難 30 題；百分比計分，保留錯題歷程。'
    },
    'science-7-1-5-3': {
      code:'5-3', title:'內分泌系統', section:'section-03',
      root:'chapter-bank/science/7-1/unit-05/section-03',
      levels:{
        easy:{label:'簡易',icon:'🌱',count:20,desc:'激素、內外分泌腺與各內分泌腺位置功能等基本概念。'},
        medium:{label:'中等',icon:'🌿',count:20,desc:'情境與挖空題幹，全部以四選一呈現。'},
        hard:{label:'困難',icon:'🌳',count:30,desc:'激素異常病例推論、血糖調節、甲狀腺負回饋與系統比較。'}
      },
      sub:'簡易 20 題、中等 20 題（情境挖空選擇題）、困難 30 題；百分比計分，保留錯題歷程。'
    }
  };
  let current = null;
  const $ = (selector) => document.querySelector(selector);
  let savedView = null;
  let savedHeaderTitle = '';
  let savedHeaderSub = '';
  let savedDocumentTitle = '';

  function showCatalog() {
    $('#catalogShell')?.classList.remove('hidden');
    $('#startScreen')?.classList.add('hidden');
    $('#examScreen')?.classList.add('hidden');
    const result = $('#result');
    if (result) result.style.display = 'none';
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function saveUnitView() {
    const content = $('#catalogContent');
    if (!content || savedView) return;
    savedView = document.createDocumentFragment();
    while (content.firstChild) savedView.appendChild(content.firstChild);
    savedHeaderTitle = $('#catalogHeaderTitle')?.textContent || '自然七上｜單元 5';
    savedHeaderSub = $('#catalogHeaderSub')?.textContent || '生物體內的協調作用';
    savedDocumentTitle = document.title;
  }
  function restoreUnitView() {
    const content = $('#catalogContent');
    if (!content || !savedView) return;
    content.replaceChildren(savedView);
    savedView = null;
    if ($('#catalogHeaderTitle')) $('#catalogHeaderTitle').textContent = savedHeaderTitle;
    if ($('#catalogHeaderSub')) $('#catalogHeaderSub').textContent = savedHeaderSub;
    document.title = savedDocumentTitle || '自然七上｜單元 5';
    showCatalog();
  }
  async function fetchBank(level) {
    const response = await fetch(current.root + '/' + level + '.json', {cache:'no-store'});
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (!Array.isArray(data.questions)) throw new Error('題庫格式錯誤');
    return data;
  }
  function activeQuestions(data) {
    return data.questions.filter(q =>
      q.lifecycle === 'active' && q.answerVerified === true &&
      typeof q.questionId === 'string' && Number.isInteger(q.revision) &&
      !q.imagePending && !q.optionImagePending
    );
  }
  function makeContext(data, level) {
    const config = current.levels[level];
    const key = data.exam?.difficulty || ('science-7-1-u05-' + current.section.replace('section-','s') + '-' + level);
    return {
      ...(data.exam || {}),
      key,
      title: current.code + ' ' + current.title + '｜' + config.label,
      subtitle: '自然七上｜單元 5 生物體內的協調作用｜' + current.code + ' ' + current.title + '｜' + config.label,
      subject:'science',
      subjectLabel:'自然',
      semester:'7-1',
      semesterLabel:'七年級上學期',
      unitGroup:'unit-05',
      unitGroupLabel:'單元 5 生物體內的協調作用',
      section:current.section,
      unit:current.code + ' ' + current.title,
      difficulty:level,
      difficultyLabel:config.label,
      scoreMode:'percent',
      analysisEligible:true,
      preserveOptionOrder:false,
      backLabel:'返回 ' + current.code + ' 題庫',
      onBack:renderMenu
    };
  }
  async function openBank(level, button) {
    const config = current.levels[level];
    if (!config) return;
    const badge = button?.querySelector('.catalog-badge');
    const oldBadge = badge?.textContent || '';
    if (button) button.disabled = true;
    if (badge) badge.textContent = '載入中';
    try {
      const data = await fetchBank(level);
      const questions = activeQuestions(data);
      if (!questions.length) {
        alert(current.code + ' ' + config.label + '題庫目前沒有已核准的可作答題目。');
        return;
      }
      if (typeof banks === 'undefined' || typeof startExam !== 'function') throw new Error('題庫引擎尚未就緒');
      const context = makeContext(data,level);
      banks[context.key] = questions;
      window.examContexts = window.examContexts || {};
      window.examContexts[context.key] = context;
      startExam(context.key);
    } catch(error) {
      alert(current.code + ' ' + config.label + '題庫載入失敗：' + error.message);
    } finally {
      if (button) button.disabled = false;
      if (badge) badge.textContent = oldBadge;
    }
  }
  async function updateBadge(level) {
    const button = $('#scienceUnit5_' + current.section + '_' + level);
    const badge = button?.querySelector('.catalog-badge');
    if (!badge) return;
    try {
      const data = await fetchBank(level);
      const count = activeQuestions(data).length;
      badge.textContent = count ? count + ' 題' : '待審核';
      badge.classList.toggle('soon', !count);
      button.disabled = count === 0;
    } catch {
      badge.textContent = '載入失敗';
      button.disabled = true;
    }
  }
  function renderMenu() {
    const content = $('#catalogContent');
    if (!content) return;
    if ($('#catalogHeaderTitle')) $('#catalogHeaderTitle').textContent = '自然七上｜' + current.code;
    if ($('#catalogHeaderSub')) $('#catalogHeaderSub').textContent = current.title + '｜選擇題庫';
    document.title = current.code + ' ' + current.title + '｜自然七上';
    const options = Object.entries(current.levels).map(([level,info]) =>
      '<button class="catalog-card" id="scienceUnit5_' + current.section + '_' + level + '">' +
      '<span class="top"><span class="icon">' + info.icon + '</span><strong>' + info.label + '</strong><span class="catalog-badge">檢查中</span></span>' +
      '<span class="desc">' + info.desc + '</span></button>'
    ).join('');
    content.innerHTML =
      '<button class="catalog-back" id="backScienceUnit5Btn">← 返回單元 5</button>' +
      '<div class="catalog-path">自然　›　七年級上學期（一上）　›　單元 5 生物體內的協調作用　›　' + current.code + ' ' + current.title + '</div>' +
      '<h2 class="catalog-title">' + current.code + '　' + current.title + '</h2>' +
      '<p class="catalog-sub">' + current.sub + '</p>' +
      '<div class="catalog-grid">' + options +
      '<button class="catalog-card" disabled><span class="top"><strong>🏫 各校題庫</strong><span class="catalog-badge soon">待建立</span></span><span class="desc">' + current.code + ' 真實段考題後續獨立匯入。</span></button>' +
      '<button class="catalog-card" disabled><span class="top"><strong>📘 自修題庫</strong><span class="catalog-badge soon">待建立</span></span><span class="desc">參考書原題獨立保存。</span></button></div>';
    $('#backScienceUnit5Btn')?.addEventListener('click', restoreUnitView);
    Object.keys(current.levels).forEach(level => {
      $('#scienceUnit5_' + current.section + '_' + level)?.addEventListener('click', event => openBank(level, event.currentTarget));
      updateBadge(level);
    });
    showCatalog();
  }
  document.addEventListener('click', event => {
    const card = event.target?.closest?.('[data-science-section]');
    const section = SECTIONS[card?.getAttribute('data-science-section')];
    if (!section) return;
    current = section;
    event.preventDefault();
    event.stopImmediatePropagation();
    saveUnitView();
    renderMenu();
  }, true);
})();

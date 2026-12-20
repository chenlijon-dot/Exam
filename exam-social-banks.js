(() => {
  'use strict';

  const CHAPTERS = {
    'geo-01': {
      title: '第1章　認識位置與地圖',
      subtitle: '認識位置與地圖｜選擇難度',
      path: 'chapter-bank/social/7-1/geography/chapter-01',
      questionCount: 10,
      pointsPerQuestion: 10,
      schoolBank: 'school-exams-kaimo-0903.json',
      schoolBankCount: 68,
      schoolBankLabel: '升學王',
      supplementalBanks: [
        { label: '補習班', icon: '📘', count: 15, paths: ['school-exams-tutoring-20261010.json'], desc: '補習班考題｜AI 推定答案未官方驗證', reviewOnly: true }
      ]
    },
    'geo-02': {
      title: '第2章　世界中的臺灣',
      subtitle: '世界中的臺灣｜選擇難度',
      path: 'chapter-bank/social/7-1/geography/chapter-02',
      questionCount: 20,
      pointsPerQuestion: 5,
      schoolBank: 'school-exams-kaimo-0917.json',
      schoolBankCount: 32,
      schoolBankLabel: '升學王',
      supplementalBanks: [
        { label: '補習班', icon: '📘', count: 16, paths: ['school-exams-tutoring-20261010.json'], desc: '補習班考題｜AI 推定答案未官方驗證', reviewOnly: true }
      ]
    },
    'geo-03': {
      title: '第3章　地形',
      subtitle: '地形｜選擇難度',
      path: 'chapter-bank/social/7-1/geography/chapter-03',
      questionCount: 20,
      pointsPerQuestion: 5,
      schoolBank: 'school-exams-wrong-shengxuewang-1021.json',
      schoolBankCount: 13,
      schoolBankLabel: '各校考題〈錯題〉'
    },
    'geo-04': {
      title: '第4章　海岸與島嶼',
      subtitle: '海岸與島嶼｜選擇難度',
      path: 'chapter-bank/social/7-1/geography/chapter-04',
      questionCount: 20,
      pointsPerQuestion: 5
    },
    'geo-05': {
      title: '第5章　天氣與氣候',
      subtitle: '天氣與氣候｜講義題庫',
      path: 'chapter-bank/social/7-1/geography/chapter-05',
      hidePractice: true,
      supplementalBanks: [
        { label: '講義基礎實力題', icon: '📗', count: 17, paths: ['lecture-basic.json'], desc: '填充2＋選擇15｜講義原題，答案依講義推導非官方' },
        { label: '講義精熟思考題', icon: '📘', count: 20, paths: ['lecture-advanced.json'], desc: '單題20｜含會考題，答案依講義推導非官方' },
        { label: '講義素養 UP 題組', icon: '📙', count: 5, paths: ['lecture-literacy.json'], desc: '題組5｜答案依講義推導非官方' },
        { label: '講義原題全部', icon: '📚', count: 42, key: 'social-7-1-geo05-lecture-all', title: '第5章 天氣與氣候｜講義原題全部', subtitle: '社會七上｜地理｜講義原題｜42 題', paths: ['lecture-basic.json', 'lecture-advanced.json', 'lecture-literacy.json'], desc: '基礎17＋精熟20＋素養5 一次作答，答案依講義推導非官方' }
      ]
    },
    'hist-01': {
      title: '第1章　史前臺灣與原住民文化',
      subtitle: '導言＋第1章｜選擇難度',
      path: 'chapter-bank/social/7-1/history/chapter-01',
      questionCount: 20,
      pointsPerQuestion: 5,
      subjectName: '歷史',
      backText: '歷史章節',
      pathLabel: '歷史',
      schoolBank: 'school-exams-kaimo-0910.json',
      schoolBankExtraPaths: ['school-exams-kaimo-0903.json', 'school-exams-kaimo-0924.json', 'school-exams-kaimo-0924-kh.json'],
      schoolBankCount: 70,
      schoolBankLabel: '高雄楷模書院',
      supplementalBanks: [
        { label: '補習班', icon: '📘', count: 10, paths: ['school-exams-tutoring-20261009.json'], desc: '補習班考題｜AI 推定答案未官方驗證', reviewOnly: true }
      ]
    },
    'hist-02': {
      title: '第2章　大航海時代各方勢力的競逐',
      subtitle: '第2章｜選擇難度',
      path: 'chapter-bank/social/7-1/history/chapter-02',
      questionCount: 20,
      pointsPerQuestion: 5,
      subjectName: '歷史',
      backText: '歷史章節',
      pathLabel: '歷史',
      schoolBank: 'school-exams-kaimo-0917.json',
      schoolBankExtraPaths: ['school-exams-kaimo-0924.json', 'school-exams-kaimo-0924-kh.json'],
      schoolBankCount: 55,
      schoolBankLabel: '高雄楷模書院',
      supplementalBanks: [
        { label: '補習班', icon: '📘', count: 21, paths: ['school-exams-tutoring-20261009.json'], desc: '補習班考題｜AI 推定答案未官方驗證', reviewOnly: true }
      ]
    },
    'hist-03': {
      title: '第3章　大航海時代臺灣原住民與外來者',
      subtitle: '第3章｜選擇難度',
      path: 'chapter-bank/social/7-1/history/chapter-03',
      questionCount: 20,
      pointsPerQuestion: 5,
      subjectName: '歷史',
      backText: '歷史章節',
      pathLabel: '歷史',
      schoolBank: 'school-exams-wrong-shengxuewang-3-1-20261027.json',
      schoolBankCount: 9,
      schoolBankLabel: '升學王七年級 3-1｜紙本自我練習錯題',
      schoolBankTitle: '各校考題〈錯題〉'
    },
    'hist-05': {
      title: '第5章　清帝國時期農商業的發展',
      subtitle: '第5章｜選擇難度',
      path: 'chapter-bank/social/7-1/history/chapter-05',
      questionCounts: { easy: 20, medium: 30, hard: 50 },
      scoreMode: 'percent',
      subjectName: '歷史',
      backText: '歷史章節',
      pathLabel: '歷史'
    },
    'civics-01': {
      title: '第1章　公民與公民德性',
      subtitle: '第1章｜選擇題庫',
      path: 'chapter-bank/social/7-1/civics/chapter-01',
      questionCount: 20,
      pointsPerQuestion: 5,
      subjectName: '公民',
      backText: '公民章節',
      pathLabel: '公民',
      schoolBank: 'school-exams-kaimo-0924.json',
      schoolBankCount: 16,
      schoolBankLabel: '高雄楷模書院',
      supplementalBanks: [
        { label: '補習班', icon: '📘', count: 16, paths: ['school-exams-tutoring-20261010.json'], desc: '補習班考題｜AI 推定答案未官方驗證', reviewOnly: true }
      ]
    },
    'civics-02': {
      title: '第2章　人性尊嚴與人權保障',
      subtitle: '第2章｜選擇題庫',
      path: 'chapter-bank/social/7-1/civics/chapter-02',
      questionCount: 20,
      pointsPerQuestion: 5,
      subjectName: '公民',
      backText: '公民章節',
      pathLabel: '公民',
      schoolBank: 'school-exams-kaimo-0924.json',
      schoolBankCount: 113,
      schoolBankLabel: '高雄楷模書院',
      supplementalBanks: [
        { label: '補習班', icon: '📘', count: 15, paths: ['school-exams-tutoring-20261010.json'], desc: '補習班考題｜AI 推定答案未官方驗證', reviewOnly: true }
      ]
    },
    'civics-03': {
      title: '第3章　家庭生活',
      subtitle: '第3章｜選擇難度',
      path: 'chapter-bank/social/7-1/civics/chapter-03',
      questionCount: 20,
      pointsPerQuestion: 5,
      subjectName: '公民',
      backText: '公民章節',
      pathLabel: '公民'
    }
  };
  const $ = (sel, root = document) => root.querySelector(sel);
  const LEVELS = {
    easy: { label: '簡易', icon: '🌱', desc: '基本名詞、直接判讀與單一步驟概念。' },
    medium: { label: '中等', icon: '🌿', desc: '比較、時差、比例尺換算與生活情境。' },
    hard: { label: '困難', icon: '🌳', desc: '跨概念整合、多步驟計算與條件推理。' }
  };

  let chapterViewFragment = null;
  let savedHeaderTitle = '';
  let savedHeaderSub = '';
  let savedDocumentTitle = '';

  function showCatalog() {
    $('#catalogShell')?.classList.remove('hidden');
    $('#startScreen')?.classList.add('hidden');
    $('#examScreen')?.classList.add('hidden');
    const result = $('#result');
    if (result) result.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function saveChapterView() {
    const content = $('#catalogContent');
    if (!content || chapterViewFragment) return;
    chapterViewFragment = document.createDocumentFragment();
    while (content.firstChild) chapterViewFragment.appendChild(content.firstChild);
    savedHeaderTitle = $('#catalogHeaderTitle')?.textContent || '社會七上｜地理';
    savedHeaderSub = $('#catalogHeaderSub')?.textContent || '臺灣的環境（上）';
    savedDocumentTitle = document.title;
  }

  function restoreChapterView() {
    const content = $('#catalogContent');
    if (!content || !chapterViewFragment) return;
    content.replaceChildren();
    content.appendChild(chapterViewFragment);
    chapterViewFragment = null;
    if ($('#catalogHeaderTitle')) $('#catalogHeaderTitle').textContent = savedHeaderTitle;
    if ($('#catalogHeaderSub')) $('#catalogHeaderSub').textContent = savedHeaderSub;
    document.title = savedDocumentTitle || '地理第一冊｜七年級上學期';
    showCatalog();
  }

  let currentChapterKey = 'geo-01';

  async function openSchoolBank(button, bankConfig = null) {
    const chapter = CHAPTERS[currentChapterKey];
    if (!chapter) return;
    const badge = button?.querySelector('.catalog-badge');
    const bankPaths = bankConfig?.paths?.length
      ? bankConfig.paths
      : [chapter.schoolBank, ...(chapter.schoolBankExtraPaths || [])].filter(Boolean);
    if (!bankPaths.length) return;
    const oldBadge = badge?.textContent || `${bankConfig?.count || chapter.schoolBankCount || ''} 題`;
    if (button) button.disabled = true;
    if (badge) badge.textContent = '載入中';
    try {
      const banksData = await Promise.all(bankPaths.map(async bankPath => {
        const res = await fetch(`${chapter.path}/${bankPath}`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`${bankPath}: HTTP ${res.status}`);
        return res.json();
      }));
      const data = banksData[0] || {};
      const questions = banksData.flatMap(bank => {
        const active = Array.isArray(bank.questions) ? bank.questions : [];
        if (active.length) return active;
        if (bankConfig?.reviewOnly && Array.isArray(bank.pendingQuestions)) return bank.pendingQuestions;
        return [];
      });
      if (!questions.length) throw new Error('題庫沒有可作答題目');
      if (typeof banks === 'undefined' || typeof startExam !== 'function') throw new Error('題庫引擎尚未就緒');

      const key = bankConfig?.key || data.exam?.difficulty || data.exam?.key || `social-7-1-${currentChapterKey}-school`;
      banks[key] = questions;
      window.examContexts = window.examContexts || {};
      window.examContexts[key] = {
        ...(data.exam || {}),
        ...(bankConfig?.title ? { title: bankConfig.title } : {}),
        ...(bankConfig?.subtitle ? { subtitle: bankConfig.subtitle } : {}),
        key,
        reviewOnly: !!bankConfig?.reviewOnly,
        analysisEligible: bankConfig?.reviewOnly ? false : (data.exam?.analysisEligible ?? true),
        sourceLabel: bankConfig?.label || data.exam?.sourceLabel || chapter.schoolBankLabel || '',
        backLabel: `返回${chapter.title.split('　')[0]}題庫`,
        onBack: showSocialGeo01MenuAfterExam
      };
      startExam(key);
    } catch (error) {
      alert(`${bankConfig?.label || '各校題庫'}載入失敗：${error.message}`);
    } finally {
      if (button) button.disabled = false;
      if (badge) badge.textContent = oldBadge;
    }
  }
  async function openPractice(level, button) {
    const item = LEVELS[level];
    if (!item) return;
    const badge = button?.querySelector('.catalog-badge');
    const chapter = CHAPTERS[currentChapterKey];
    const expectedCount = chapter.questionCounts?.[level] ?? chapter.questionCount;
    const oldBadge = badge?.textContent || `${expectedCount} 題`;
    if (button) button.disabled = true;
    if (badge) badge.textContent = '載入中';
    try {
      const res = await fetch(`${chapter.path}/practice-${level}.json`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const questions = Array.isArray(data.questions) ? data.questions : [];
      if (questions.length !== expectedCount) {
        throw new Error(`題庫題數異常：預期 ${expectedCount} 題，實際 ${questions.length} 題`);
      }
      if (typeof banks === 'undefined' || typeof startExam !== 'function') throw new Error('題庫引擎尚未就緒');

      const key = data.exam?.difficulty || `social-7-1-${currentChapterKey.replace('-', '')}-${level}`;
      banks[key] = questions;
      window.examContexts = window.examContexts || {};
      window.examContexts[key] = {
        ...(data.exam || {}),
        key,
        backLabel: `返回${chapter.title.split('　')[0]}題庫`,
        onBack: showSocialGeo01MenuAfterExam
      };
      startExam(key);
    } catch (error) {
      alert(`題庫載入失敗：${error.message}`);
    } finally {
      if (button) button.disabled = false;
      if (badge) badge.textContent = oldBadge;
    }
  }

  function bindMenuButtons() {
    $('#backSocialGeo01Btn')?.addEventListener('click', restoreChapterView);
    $('#socialGeo01EasyBtn')?.addEventListener('click', event => openPractice('easy', event.currentTarget));
    $('#socialGeo01MediumBtn')?.addEventListener('click', event => openPractice('medium', event.currentTarget));
    $('#socialGeo01HardBtn')?.addEventListener('click', event => openPractice('hard', event.currentTarget));
    $('#socialGeo01SchoolBtn')?.addEventListener('click', event => openSchoolBank(event.currentTarget));
    document.querySelectorAll('[data-supplemental-bank-index]').forEach(button => {
      button.addEventListener('click', event => {
        const chapter = CHAPTERS[currentChapterKey];
        const index = Number(event.currentTarget.getAttribute('data-supplemental-bank-index'));
        const bankConfig = chapter?.supplementalBanks?.[index];
        if (bankConfig) openSchoolBank(event.currentTarget, bankConfig);
      });
    });
  }

  function renderSocialGeo01Menu() {
    const content = $('#catalogContent');
    if (!content) return;
    const chapter = CHAPTERS[currentChapterKey];
    const subjectName = chapter.subjectName || '地理';
    const backText = chapter.backText || '地理章節';
    const pathLabel = chapter.pathLabel || '地理';
    if ($('#catalogHeaderTitle')) $('#catalogHeaderTitle').textContent = `社會七上｜${subjectName}${chapter.title.split('　')[0]}`;
    if ($('#catalogHeaderSub')) $('#catalogHeaderSub').textContent = chapter.subtitle;
    document.title = `${chapter.title.replace('　',' ')}｜社會七上`;
    content.innerHTML = `
      <button class="catalog-back" id="backSocialGeo01Btn">← 返回${backText}</button>
      <div class="catalog-path">社會　›　${pathLabel}　›　七年級上學期（一上）　›　第一冊　›　${chapter.title}</div>
      <h2 class="catalog-title">${chapter.title}</h2>
      <p class="catalog-sub">${chapter.hidePractice ? '講義原題共 42 題，可分段作答或一次全部作答，採百分制；答案依講義重點推導，非官方答案卷。' : `目前先以文字選擇題為主；${chapter.questionCounts ? `簡易 ${chapter.questionCounts.easy} 題、中等 ${chapter.questionCounts.medium} 題、困難 ${chapter.questionCounts.hard} 題，採百分制。` : `每個難度 ${chapter.questionCount} 題，每題 ${chapter.pointsPerQuestion} 分。`}`}</p>
      <div class="catalog-grid">
        ${chapter.hidePractice ? '' : Object.entries(LEVELS).map(([key, item]) => `
          <button class="catalog-card" id="socialGeo01${key[0].toUpperCase() + key.slice(1)}Btn">
            <span class="top"><span class="icon">${item.icon}</span><strong>${item.label}</strong><span class="catalog-badge">${chapter.questionCounts?.[key] ?? chapter.questionCount} 題</span></span>
            <span class="desc">${item.desc}</span>
          </button>`).join('')}
        ${chapter.schoolBank ? `
          <button class="catalog-card" id="socialGeo01SchoolBtn">
            <span class="top"><span class="icon">🏫</span><strong>${chapter.schoolBankTitle || (chapter.schoolBankLabel === '各校考題〈錯題〉' ? '各校考題〈錯題〉' : '各校題庫')}</strong><span class="catalog-badge school">${chapter.schoolBankCount} 題</span></span>
            <span class="desc">${chapter.schoolBankLabel || '真實段考／複習卷'}｜保留原題與原選項順序</span>
          </button>` : ''}
        ${(chapter.supplementalBanks || []).map((bank, index) => `
          <button class="catalog-card" data-supplemental-bank-index="${index}">
            <span class="top"><span class="icon">${bank.icon || '📚'}</span><strong>${bank.label}</strong><span class="catalog-badge school">${bank.count} 題</span></span>
            <span class="desc">${bank.desc || '其他來源題庫'}｜保留原題與原選項順序</span>
          </button>`).join('')}
      </div>`;
    bindMenuButtons();
    showCatalog();
  }

  function openSocialGeo01Menu(chapterKey = 'geo-01') {
    currentChapterKey = chapterKey;
    saveChapterView();
    renderSocialGeo01Menu();
  }

  function showSocialGeo01MenuAfterExam() {
    renderSocialGeo01Menu();
  }

  window.openSocialChapterBank = openSocialGeo01Menu;

  document.addEventListener('click', event => {
    const chapter = event.target.closest?.('[data-social-chapter="geo-01"], [data-social-chapter="geo-02"], [data-social-chapter="geo-03"], [data-social-chapter="geo-04"], [data-social-chapter="hist-01"], [data-social-chapter="hist-02"], [data-social-chapter="hist-03"], [data-social-chapter="hist-05"], [data-social-chapter="civics-01"], [data-social-chapter="civics-02"], [data-social-chapter="civics-03"]');
    if (!chapter) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openSocialGeo01Menu(chapter.getAttribute('data-social-chapter'));
  }, true);
})();
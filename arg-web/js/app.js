/**
 * AppController — 溯命APP ARG 主控制器
 * 负责：页面切换、应用打开、进度管理
 */
const AppController = (() => {
  /* ---------- 应用注册表 ---------- */
  const apps = {
    email:    { name: '邮箱',     icon: '📧', unlocked: true,  module: EmailApp },
    qq:       { name: 'QQ',      icon: '💬', unlocked: false, module: QQApp },
    browser:  { name: '浏览器',   icon: '🌐', unlocked: false, module: BrowserApp },
    explorer: { name: '文件',     icon: '📁', unlocked: false, module: ExplorerApp },
    suming:   { name: '溯命APP',  icon: '⏳', unlocked: false, module: SumingApp },
    notepad:  { name: '备忘录',   icon: '📝', unlocked: false, module: NotepadApp }
  };

  /* ---------- 序章文本（黑屏独白） ---------- */
  const prologueLines = [
    '你叫陆昭，27岁，南京农业大学毕业生。',
    '今天，你失业了。',
    '',
    '父亲在家庭群里说最近在忙一个离奇的案子。',
    '原告是一个律师的儿子，坚持不懈很多年，一直在上诉。',
    '你没当回事。',
    '',
    '你默默回到了自己的房间。',
    '不知怎么，你打开了温晚的照片。',
    '',
    '温晚是你的青梅竹马，住在你家对面，从小和你一起长大。',
    '高二那年秋天，你们大吵了一架。',
    '当时吵得非常蹊跷。',
    '后来，她死了。',
    '',
    '她的遗书里提到了一个医药科技公司的软件。',
    '叫什么——溯命。',
    '',
    '你打开了许久未用的邮箱。',
    '收件箱里，躺着两封2017年的邮件。'
  ];

  /* ---------- 初始化 ---------- */
  function init() {
    document.getElementById('newGameOption').onclick = handleNewGame;
    document.getElementById('continueGameOption').onclick = handleContinue;
    document.getElementById('exitGameOption').onclick = handleExit;
    document.getElementById('openGameBtn').onclick = handleOpenGame;

    // 前言 Tab 切换
    document.querySelectorAll('.preface-tab').forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll('.preface-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.preface-content-section').forEach(s => s.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
      };
    });

    showTitleScreen();
  }

  /* ---------- 标题页 ---------- */
  function showTitleScreen() {
    const ts = document.getElementById('title-screen');
    ts.style.display = 'flex';
    document.body.classList.add('title-active');

    const hasSave = ClueTracker.getState && Object.keys(ClueTracker.getState()).length > 0;
    document.getElementById('continueGameOption').style.display = hasSave ? 'block' : 'none';
  }

  function hideTitleScreen() {
    document.getElementById('title-screen').style.display = 'none';
    document.body.classList.remove('title-active');
  }

  /* ---------- 新游戏 ---------- */
  function handleNewGame() {
    showConfirm(
      '重新开始',
      '这将清除所有已有数据，确定要重新开始吗？',
      () => {
        ClueTracker.reset();
        startGame(true);
      }
    );
  }

  /* ---------- 继续游戏 ---------- */
  function handleContinue() {
    startGame(false);
  }

  /* ---------- 退出 ---------- */
  function handleExit() {
    showNotification('感谢游玩！可以关闭此页面。');
  }

  /* ---------- 前言 → 开始游戏 ---------- */
  function handleOpenGame() {
    hidePrefaceDialog();
    showLoading('正在进入游戏...');
    setTimeout(() => {
      hideLoading();
      showDesktop();
    }, 1200);
  }

  /* ---------- 开始游戏 ---------- */
  function startGame(isNew) {
    hideTitleScreen();
    if (isNew || !ClueTracker.isPrologueComplete()) {
      // 直接进入黑屏序章，不走白色卡片
      showPrologue();
    } else {
      showLoading('正在加载进度...');
      setTimeout(() => {
        hideLoading();
        showDesktop();
      }, 800);
    }
  }

  /* ---------- 前言对话框 ---------- */
  function showPrefaceDialog() {
    document.getElementById('prefaceDialog').classList.add('show');
  }

  function hidePrefaceDialog() {
    document.getElementById('prefaceDialog').classList.remove('show');
  }

  /* ---------- 确认对话框 ---------- */
  function showConfirm(title, text, onConfirm) {
    document.getElementById('dialogTitle').textContent = title;
    document.getElementById('dialogText').textContent = text;
    document.getElementById('confirmDialog').classList.add('show');
    document.getElementById('dialogConfirmBtn').onclick = () => {
      document.getElementById('confirmDialog').classList.remove('show');
      onConfirm();
    };
    document.getElementById('dialogCancelBtn').onclick = () => {
      document.getElementById('confirmDialog').classList.remove('show');
    };
  }

  /* ---------- 加载动画 ---------- */
  function showLoading(text) {
    document.getElementById('loadingText').textContent = text || '加载中...';
    document.getElementById('loading').classList.add('show');
  }

  function hideLoading() {
    document.getElementById('loading').classList.remove('show');
  }

  /* ---------- 通知 ---------- */
  function showNotification(text) {
    const n = document.getElementById('notification');
    const t = document.getElementById('notification-text');
    t.textContent = text;
    n.classList.add('show');
    setTimeout(() => n.classList.remove('show'), 3000);
  }

  /* ---------- 进入桌面 ---------- */
  function showDesktop() {
    // 显示桌面图标
    document.getElementById('desktop-icons').classList.remove('hidden');

    // 更新图标锁定状态
    updateDesktopIcons();

    // 渲染侧边栏
    renderSidebar();
  }

  /* ---------- 更新桌面图标锁定状态 ---------- */
  function updateDesktopIcons() {
    document.querySelectorAll('.desktop-icon').forEach(icon => {
      const appId = icon.dataset.app;
      if (appId && apps[appId]) {
        if (apps[appId].unlocked) {
          icon.classList.remove('locked');
        } else {
          icon.classList.add('locked');
        }
      }
    });
    // 同步更新 Dock
    document.querySelectorAll('.dock-item[data-app]').forEach(item => {
      const appId = item.dataset.app;
      if (appId && apps[appId]) {
        if (apps[appId].unlocked) {
          item.classList.remove('locked');
        } else {
          item.classList.add('locked');
        }
      }
    });
  }

  /* ---------- 序章独白（黑屏白字） ---------- */
  function showPrologue() {
    // 创建全黑遮罩
    const overlay = document.createElement('div');
    overlay.id = 'prologue-overlay';
    overlay.style.cssText = `
      position:fixed;top:0;left:0;width:100%;height:100%;
      background:#000;z-index:12000;
      display:flex;justify-content:center;align-items:center;
      cursor:pointer;
    `;
    const textBox = document.createElement('div');
    textBox.id = 'prologue-box';
    textBox.style.cssText = `
      max-width:520px;width:85%;
      font-family:'Noto Serif SC','SimSun',serif;
      font-size:17px;line-height:2.4;
      color:rgba(255,255,255,0.85);
      white-space:pre-line;
      min-height:200px;
    `;
    overlay.appendChild(textBox);
    document.body.appendChild(overlay);

    // 点击跳过
    overlay.addEventListener('click', () => {
      finishPrologue(overlay);
    });

    showPrologueLine(0, textBox, overlay);
  }

  function showPrologueLine(index, textBox, overlay) {
    if (index >= prologueLines.length) {
      // 全部显示完毕，等1.5秒后淡出
      setTimeout(() => finishPrologue(overlay), 1500);
      return;
    }

    const line = prologueLines[index];

    // 空行 = 段落间隔，加一个空行
    if (line === '') {
      textBox.textContent += '\n';
      setTimeout(() => showPrologueLine(index + 1, textBox, overlay), 600);
      return;
    }

    // 逐字打印
    let charIndex = 0;
    const interval = setInterval(() => {
      if (!document.getElementById('prologue-overlay')) {
        clearInterval(interval);
        return;
      }
      if (charIndex < line.length) {
        textBox.textContent += line[charIndex];
        charIndex++;
      } else {
        clearInterval(interval);
        textBox.textContent += '\n';
        setTimeout(() => showPrologueLine(index + 1, textBox, overlay), 500);
      }
    }, 40);
  }

  function finishPrologue(overlay) {
    if (!overlay) overlay = document.getElementById('prologue-overlay');
    if (!overlay) return;
    overlay.style.transition = 'opacity 1s ease';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      ClueTracker.completePrologue();
      showDesktop();
      renderSidebar();
    }, 1000);
  }

  /* ---------- 打开应用 ---------- */
  function openApp(appId) {
    const app = apps[appId];
    if (!app) return;
    if (!app.unlocked) {
      showNotification('该模块尚未解锁');
      return;
    }
    openWindow(appId);
  }

  /* ---------- 打开窗口 ---------- */
  function openWindow(appId) {
    const win = document.getElementById('window-' + appId);
    if (!win) return;

    // 显示窗口
    win.classList.add('active');

    // 聚焦
    document.querySelectorAll('.window').forEach(w => w.classList.remove('focused'));
    win.classList.add('focused');

    // 渲染应用内容
    const app = apps[appId];
    if (app && app.module && typeof app.module.render === 'function') {
      const container = document.getElementById(appId + '-content');
      if (container && !container.hasChildNodes()) {
        const result = app.module.render(container);
        // 如果render返回了HTML字符串，设置到container中
        if (typeof result === 'string' && result.length > 0) {
          container.innerHTML = result;
        }
      }
    }

    // 更新顶栏标题
    const appName = document.getElementById('menu-app-name');
    if (appName) {
      appName.textContent = app ? app.name : '访达';
    }

    // 更新 Dock 运行状态
    updateDockRunning();
  }

  /* ---------- 渲染侧边栏 ---------- */
  function renderSidebar() {
    const state = ClueTracker.getState();
    const progress = ClueTracker.getProgress();
    const totalClues = progress.totalClues || 20;
    const discoveredClues = progress.clues || 0;
    const percent = totalClues > 0 ? Math.round((discoveredClues / totalClues) * 100) : 0;

    // 更新进度显示
    const chapterNames = ['第一周目', '第二周目', '第三周目'];
    const chapter = chapterNames[state.currentLoop - 1] || '第一周目';
    document.getElementById('progress-chapter').textContent = chapter;
    document.getElementById('progress-clues').textContent = `线索：${discoveredClues} / ${totalClues}`;
    document.getElementById('clue-progress-bar').style.width = percent + '%';
    document.getElementById('clue-percent').textContent = percent + '%';

    // 更新进度指示器
    document.getElementById('progress-fraction').textContent = `${discoveredClues} / ${totalClues}`;

    // 更新已解锁模块
    let modulesHtml = '';
    Object.entries(apps).forEach(([id, app]) => {
      if (app.unlocked) {
        modulesHtml += `<div class="module-item"><span class="status">✅</span><span>${app.name}</span></div>`;
      }
    });
    // 显示锁定的模块
    Object.entries(apps).forEach(([id, app]) => {
      if (!app.unlocked) {
        modulesHtml += `<div class="module-item"><span class="status">🔒</span><span>${app.name}</span></div>`;
      }
    });

    document.getElementById('unlocked-modules').innerHTML = modulesHtml;

    // 更新线索清单
    const clueNames = [
      { id: 'clue_001', name: '温晚的遗书' },
      { id: 'clue_app_downloaded', name: '下载溯命APP' },
      { id: 'clue_tds_1001', name: 'TDS-1001 穿越日' },
      { id: 'clue_tds_1002', name: 'TDS-1002 召回日' },
      { id: 'clue_company_secret', name: '溯命公司秘密' },
      { id: 'clue_wanwan_escape', name: '温晚在"逃"' },
      { id: 'clue_memory_rewrite', name: '记忆重写' },
      { id: 'clue_heart_rate', name: '心率 = 存在值' },
      { id: 'clue_zhouyue_identity', name: '周岳真实身份' },
      { id: 'clue_liuyan_plan', name: '刘衍的计划' },
      { id: 'clue_causality_loop', name: '因果闭环' },
      { id: 'clue_luzhao_choice', name: '陆昭的选择' },
      { id: 'clue_truth', name: '真相' }
    ];

    let clueHtml = '';
    clueNames.forEach(clue => {
      const found = ClueTracker.hasClue(clue.id);
      clueHtml += `<div class="clue-item ${found ? 'found' : ''}">
        <span class="checkbox">${found ? '✅' : '☐'}</span>
        <span>${clue.name}</span>
      </div>`;
    });

    document.getElementById('clue-list').innerHTML = clueHtml;

    // 同步更新桌面图标和 Dock
    updateDesktopIcons();
  }

  /* ---------- Dock 运行状态 ---------- */
  function updateDockRunning() {
    document.querySelectorAll('.dock-item[data-app]').forEach(item => {
      const appId = item.getAttribute('data-app');
      const win = document.getElementById('window-' + appId);
      if (win && win.classList.contains('active')) {
        item.classList.add('running');
      } else {
        item.classList.remove('running');
      }
    });
  }

  /* ---------- 更新指定窗口的内容（供各 app 的 switchTab 调用） ---------- */
  function showAppContent(appId, html) {
    const container = document.getElementById(appId + '-content');
    if (container) container.innerHTML = html;
  }

  /* ---------- 公开接口 ---------- */
  return {
    init,
    openApp,
    openWindow,
    showDesktop,
    showNotification,
    showAppContent,
    renderSidebar,
    apps
  };
})();

/* ---------- 全局函数（供内联 onclick 调用） ---------- */
function toggleSidebar() {
  const panel = document.getElementById('sidebar-panel');
  panel.classList.toggle('open');
}

/* ---------- 启动 ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  await ClueTracker.init();
  AppController.init();
});

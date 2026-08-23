/**
 * clue-tracker.js — 线索追踪 & 存档系统
 * 管理玩家发现的线索、解锁进度、多存档槽位
 */

const ClueTracker = (() => {
  const SAVE_KEY = 'retrofate_saves';
  const CURRENT_KEY = 'retrofate_current';

  // 当前游戏状态
  let state = {
    discoveredClues: [],     // 已发现的线索ID列表
    unlockedChats: [],       // 已解锁的聊天ID列表
    unlockedFiles: [],       // 已解锁的文件ID列表
    unlockedPages: [],       // 已解锁的浏览器页面
    readNotes: [],           // 已读的备忘录ID
    endingFlags: {},         // 结局标记
    timestamp: null,         // 存档时间
    prologueComplete: false, // 序章是否完成
  };

  // 线索定义（从 JSON 加载或内联）
  let clueDefinitions = {};

  // 初始化
  async function init() {
    // 尝试加载线索定义
    try {
      const resp = await fetch('shared/clues.json');
      if (resp.ok) clueDefinitions = await resp.json();
    } catch (e) {
      console.log('线索定义未加载，使用内联数据');
    }

    // 加载当前进度
    const saved = localStorage.getItem(CURRENT_KEY);
    if (saved) {
      try {
        state = JSON.parse(saved);
      } catch (e) {
        console.error('存档数据损坏');
      }
    }
  }

  // 保存当前进度
  function saveCurrent() {
    state.timestamp = Date.now();
    localStorage.setItem(CURRENT_KEY, JSON.stringify(state));
  }

  // 发现线索
  function discoverClue(clueId) {
    if (state.discoveredClues.includes(clueId)) return false;
    state.discoveredClues.push(clueId);
    saveCurrent();

    // 触发通知
    const clue = clueDefinitions[clueId];
    const title = clue ? clue.title : clueId;
    showNotification(`发现线索：${title}`);

    // 检查是否解锁新内容
    checkUnlocks();
    return true;
  }

  // 解锁聊天
  function unlockChat(chatId) {
    if (!state.unlockedChats.includes(chatId)) {
      state.unlockedChats.push(chatId);
      saveCurrent();
      return true;
    }
    return false;
  }

  // 解锁文件
  function unlockFile(fileId) {
    if (!state.unlockedFiles.includes(fileId)) {
      state.unlockedFiles.push(fileId);
      saveCurrent();
      return true;
    }
    return false;
  }

  // 解锁浏览器页面
  function unlockPage(pageId) {
    if (!state.unlockedPages.includes(pageId)) {
      state.unlockedPages.push(pageId);
      saveCurrent();
      return true;
    }
    return false;
  }

  // 标记已读备忘录
  function markNoteRead(noteId) {
    if (!state.readNotes.includes(noteId)) {
      state.readNotes.push(noteId);
      saveCurrent();
    }
  }

  // 设置结局标记
  function setEndingFlag(key, value) {
    state.endingFlags[key] = value;
    saveCurrent();
  }

  // 检查是否满足解锁条件
  function checkUnlocks() {
    const clues = state.discoveredClues;

    // 根据线索组合解锁内容
    if (clues.includes('clue_001')) {
      unlockChat('chat_lu_wen');
      unlockPage('corporate_home');
    }
    if (clues.includes('clue_002')) {
      unlockFile('doc_tds_report');
    }
    if (clues.includes('clue_003')) {
      unlockChat('chat_lu_father');
    }
    if (clues.includes('clue_004')) {
      unlockPage('news_huaiyu');
    }
    if (clues.includes('clue_005')) {
      unlockChat('chat_wen_mother');
    }
  }

  // 判断是否已发现线索
  function hasClue(clueId) {
    return state.discoveredClues.includes(clueId);
  }

  // 判断是否已解锁
  function isChatUnlocked(chatId) {
    return state.unlockedChats.includes(chatId);
  }

  function isFileUnlocked(fileId) {
    return state.unlockedFiles.includes(fileId);
  }

  function isPageUnlocked(pageId) {
    return state.unlockedPages.includes(pageId);
  }

  // 获取进度统计
  function getProgress() {
    const totalClues = Object.keys(clueDefinitions).length || 20;
    return {
      clues: state.discoveredClues.length,
      totalClues,
      chats: state.unlockedChats.length,
      files: state.unlockedFiles.length,
      percentage: Math.round((state.discoveredClues.length / totalClues) * 100)
    };
  }

  // ====== 存档系统 ======

  // 保存到指定槽位
  function saveToSlot(slot) {
    const saves = getSaveList();
    saves[slot] = {
      ...JSON.parse(JSON.stringify(state)),
      timestamp: Date.now(),
      label: generateSaveLabel()
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saves));
    return true;
  }

  // 从指定槽位读取
  function loadFromSlot(slot) {
    const saves = getSaveList();
    if (!saves[slot]) return false;
    state = JSON.parse(JSON.stringify(saves[slot]));
    saveCurrent();
    return true;
  }

  // 获取存档列表
  function getSaveList() {
    try {
      return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  // 删除存档
  function deleteSlot(slot) {
    const saves = getSaveList();
    delete saves[slot];
    localStorage.setItem(SAVE_KEY, JSON.stringify(saves));
  }

  // 生成存档标签
  function generateSaveLabel() {
    const p = getProgress();
    return `线索 ${p.clues}/${p.totalClues} (${p.percentage}%)`;
  }

  // 重置当前进度
  function reset() {
    state = {
      discoveredClues: [],
      unlockedChats: [],
      unlockedFiles: [],
      unlockedPages: [],
      readNotes: [],
      endingFlags: {},
      timestamp: null,
      prologueComplete: false,
    };
    saveCurrent();
  }

  // 完成序章
  function completePrologue() {
    state.prologueComplete = true;
    saveCurrent();
  }

  function isPrologueComplete() {
    return state.prologueComplete;
  }

  // 获取当前状态（只读副本）
  function getState() {
    return JSON.parse(JSON.stringify(state));
  }

  // ====== 通知系统 ======

  function showNotification(text) {
    const el = document.getElementById('clue-notification');
    const textEl = document.getElementById('clue-notification-text');
    if (!el || !textEl) return;

    textEl.textContent = text;
    el.classList.remove('hidden');

    setTimeout(() => {
      el.classList.add('hidden');
    }, 3000);
  }

  return {
    init,
    discoverClue,
    unlockChat,
    unlockFile,
    unlockPage,
    markNoteRead,
    setEndingFlag,
    hasClue,
    isChatUnlocked,
    isFileUnlocked,
    isPageUnlocked,
    getProgress,
    saveToSlot,
    loadFromSlot,
    getSaveList,
    deleteSlot,
    reset,
    completePrologue,
    isPrologueComplete,
    getState,
    showNotification,
  };
})();

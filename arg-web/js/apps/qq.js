/**
 * js/apps/qq.js — QQ聊天应用
 * 展示角色之间的聊天记录
 */

const QQApp = (() => {
  // 聊天数据（从JSON加载或内联）
  let chats = {};

  // 头像颜色映射
  const avatarColors = {
    '陆昭': '#4a9eff',
    '温晚': '#ff9ecf',
    '温怀瑜': '#8b7355',
    '沈若辞': '#d4a574',
    '顾临渊': '#666',
    '陆崇安': '#556b2f',
    '张志明': '#cd853f',
    '陆桂兰': '#daa520',
  };

  async function init() {
    try {
      const resp = await fetch('shared/chats.json');
      if (resp.ok) chats = await resp.json();
    } catch (e) {
      console.log('聊天数据未加载');
    }
  }

  // 渲染聊天列表
  function renderList() {
    const chatEntries = Object.entries(chats);
    if (chatEntries.length === 0) {
      return '<div class="qq-locked-overlay"><span class="lock-icon">💬</span><p>暂无聊天记录</p></div>';
    }

    let html = '<div class="qq-chat-list">';
    chatEntries.forEach(([id, chat]) => {
      const unlocked = ClueTracker.isChatUnlocked(id);
      const lastMsg = chat.messages[chat.messages.length - 1];
      const p1 = chat.participants[0];
      const p2 = chat.participants[1];

      if (!unlocked) {
        html += `
          <div class="qq-chat-item" style="opacity:0.4">
            <div class="chat-avatar" style="background:#555">🔒</div>
            <div class="chat-info">
              <div class="chat-name">${p1} ↔ ${p2}</div>
              <div class="chat-preview">需要找到线索才能查看</div>
            </div>
          </div>`;
        return;
      }

      html += `
        <div class="qq-chat-item" onclick="QQApp.openChat('${id}')">
          <div class="chat-avatar" style="background:${avatarColors[p1] || '#888'}">${p1[0]}</div>
          <div class="chat-info">
            <div class="chat-name">${p1} ↔ ${p2}</div>
            <div class="chat-preview">${lastMsg ? lastMsg.text.substring(0, 30) + '...' : ''}</div>
          </div>
          <div class="chat-time">${lastMsg ? lastMsg.time.split(' ')[0] : ''}</div>
        </div>`;
    });
    html += '</div>';
    return html;
  }

  // 渲染单个聊天
  function renderChat(chatId) {
    const chat = chats[chatId];
    if (!chat) return '<p>聊天记录不存在</p>';

    let html = `
      <div class="qq-container">
        <div class="qq-header">
          <span style="cursor:pointer;margin-right:12px" onclick="QQApp.back()">‹</span>
          ${chat.participants[0]} ↔ ${chat.participants[1]}
        </div>
        <div class="qq-messages">`;

    let lastDate = '';
    chat.messages.forEach(msg => {
      const isSelf = msg.sender === chat.participants[0];
      const color = avatarColors[msg.sender] || '#888';
      const datePart = msg.time.split(' ')[0];
      const timePart = msg.time.split(' ')[1] || '';

      // 日期分割线
      if (datePart !== lastDate) {
        lastDate = datePart;
        html += `<div class="msg-time" style="text-align:center;padding:8px 0;font-size:12px;color:#999">${datePart}</div>`;
      }

      // 检查是否包含线索
      const hasClue = msg.clueId && !ClueTracker.hasClue(msg.clueId);

      html += `
        <div class="qq-msg ${isSelf ? 'self' : ''}">
          <div class="avatar" style="background:${color}">${msg.sender[0]}</div>
          <div>
            <div class="bubble" ${hasClue ? `onclick="ClueTracker.discoverClue('${msg.clueId}')" style="cursor:pointer;border:1px solid rgba(0,212,255,0.3)"` : ''}>
              ${EmojiUtils.parseEmojis(msg.text)}
            </div>
            <div class="msg-time">${timePart}</div>
          </div>
        </div>`;
    });

    html += '</div></div>';
    return html;
  }

  function openChat(chatId) {
    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('qq', renderChat(chatId));
    }
  }

  function back() {
    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('qq', renderList());
    }
  }

  return { init, renderList, renderChat, openChat, back };
})();

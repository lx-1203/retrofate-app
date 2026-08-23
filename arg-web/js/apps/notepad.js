/**
 * js/apps/notepad.js — 备忘录应用
 * 展示日记、笔记、加密文件
 */

const NotepadApp = (() => {
  const notes = {
    'note_001': {
      title: '2026年3月15日',
      content: `今天又去医院复查了。医生说我的症状很奇怪，各项指标都正常，但就是止不住地头疼。
他说可能是工作压力太大，让我休息。
但我已经失业三个月了，哪来的工作压力？
最近总是做同一个梦。梦里我在一个陌生的城市，梧桐叶落了满地。
有个人在前面走，我看不清她的脸，但我确定我认识她。
醒来之后心跳很快，手心全是汗。`,
      date: '2026-03-15',
      locked: false,
    },
    'note_002': {
      title: '给温晚',
      content: `温晚，如果你看到这条消息，说明有些事情已经来不及了。

我知道你不认识现在的我。
但我认识你。

2016年9月1日，你站在社团招新的桌子前面，穿了一件白色的T恤。
你说："同学，你是新生吧？社团招新了解一下？"
我说："不用了。"
你追上来说："你看起来很需要一个社团。"

那是我人生中第一次觉得，一个人可以亮得像太阳。

我不确定我能不能改变什么。
但如果可以，我愿意用我所有的明天去换你一个完整的未来。

—— 陆昭`,
      date: '2026-05-20',
      locked: true,
      clueId: 'clue_007',
    },
    'note_003': {
      title: '证据清单（勿删）',
      content: `以下文件已备份至加密U盘：
1. TDS-III期临床报告（伪造数据部分已标注）
2. 顾临渊与温怀瑜的股权协议原件
3. 2010年4月的监控录像备份
4. 药物配方中隐藏副作用的化学分析
5. 张志明的证词录音

存放地点：北京朝阳区 XX路XX号 储物柜B-17
密码：温晚生日（倒序）

—— 陆崇安`,
      date: '2025-12-01',
      locked: true,
      clueId: 'clue_008',
    },
    'note_004': {
      title: '温晚的日记',
      content: `2010年4月25日
明天就要回2010年了。
药够用20天。如果20天之内找不到证据，爸爸就真的会死。
妈妈说不要去，但我怎么能不去？
他是我爸爸啊。不是亲生的又怎样？
他给我买过生日蛋糕，教我骑自行车，在我被欺负的时候站在我面前。
如果连我都放弃他，那他这辈子也太不公平了。

我知道代价是什么。
每次穿越都在消耗寿命。
但我只剩这三次机会了。`,
      date: '2010-04-25',
      locked: true,
      clueId: 'clue_009',
    },
  };

  function render() {
    let html = '<div class="notepad-container"><div class="notepad-list">';

    Object.entries(notes).forEach(([id, note]) => {
      const unlocked = !note.locked || ClueTracker.hasClue(note.clueId) || ClueTracker.getState().discoveredClues.length >= 3;

      html += `
        <div class="notepad-item ${unlocked ? '' : 'locked'}"
             onclick="${unlocked ? `NotepadApp.openNote('${id}')` : 'ClueTracker.showNotification(\'🔒 需要更多线索才能查看\')'}">
          <div class="note-title">${note.title}</div>
          <div class="note-preview">${unlocked ? note.content.substring(0, 40) + '...' : '已加密'}</div>
          <div class="note-date">${note.date}</div>
        </div>`;
    });

    html += '</div></div>';
    return html;
  }

  function openNote(noteId) {
    const note = notes[noteId];
    if (!note) return;

    // 发现线索
    if (note.clueId) {
      ClueTracker.discoverClue(note.clueId);
    }
    ClueTracker.markNoteRead(noteId);

    let html = '<div class="notepad-container">';
    html += `<div style="padding:8px 16px;background:var(--bg-secondary);border-bottom:0.5px solid rgba(255,255,255,0.1);cursor:pointer" onclick="NotepadApp.back()">
      <span style="color:var(--accent);font-size:17px">‹ 返回</span>
    </div>`;
    html += '<div class="notepad-viewer">';
    html += `<div class="viewer-title">${note.title}</div>`;
    html += `<div class="viewer-content">${note.content}</div>`;
    html += '</div></div>';

    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('notepad', html);
    }
  }

  function back() {
    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('notepad', render());
    }
  }

  return { init: () => {}, render, openNote, back };
})();

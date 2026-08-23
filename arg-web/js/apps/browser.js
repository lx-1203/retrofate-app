/**
 * js/apps/browser.js — 浏览器应用
 * 模拟手机浏览器，展示新闻、官网、论坛等页面
 */

const BrowserApp = (() => {
  // 浏览器页面内容（内联，避免JSON多行问题）
  const pages = {
    'corporate_home': {
      title: '溯命科技 — 官方网站',
      url: 'https://www.suming-tech.com',
      clueId: 'clue_010',
      content: `
        <h1>溯命科技 SUMING TECHNOLOGY</h1>
        <p class="article-meta">量子健康监测 · 守护每一个时空</p>
        <h2>关于我们</h2>
        <p>溯命科技成立于1998年，是一家专注于量子健康监测技术的高新技术企业。我们的核心产品——<strong>时维宁™</strong>系列健康监测设备，采用前沿量子传感技术，为用户提供全方位的健康数据追踪。</p>
        <h2>核心产品</h2>
        <p><strong>时维宁™ Q7 健康监测仪</strong></p>
        <p>全球首款基于量子相位检测技术的可穿戴健康设备。实时监测用户的量子态偏差指数，预警潜在的健康风险。</p>
        <p style="font-size:13px;color:#999">⚠ 本产品仅供健康监测参考，不构成医疗诊断建议。</p>
        <h2>企业新闻</h2>
        <p><strong>2024年度报告：</strong>溯命科技连续第五年实现营收增长，时维宁™系列产品累计用户突破<span class="redacted" data-clue-id="clue_012">500万</span>。</p>
        <p><strong>2019年：</strong>公司创始人顾渊明先生荣获"中国量子科技终身成就奖"。</p>
        <h2>联系我们</h2>
        <p>地址：北京市海淀区中关村科技园<br>邮箱：contact@suming-tech.com<br>电话：010-XXXX-XXXX</p>
      `
    },
    'news_huaiyu': {
      title: '知名企业家温怀瑜意外身亡',
      url: 'https://news.sina.com.cn/2010-04-22/...',
      clueId: 'clue_004',
      content: `
        <h1>知名企业家温怀瑜意外身亡 警方排除他杀</h1>
        <p class="article-meta">2010年04月22日 14:30 新浪新闻</p>
        <p>本报讯 记者从北京市公安局获悉，4月21日凌晨，知名企业家、溯命科技股份有限公司股东温怀瑜（男，45岁）被发现死于其住所。警方初步判定为<span class="redacted" data-clue-id="clue_004">心脏骤停导致的意外死亡</span>。</p>
        <p>据知情人士透露，温怀瑜近期曾多次在公司董事会上提出关于<span class="redacted" data-clue-id="clue_010">公司核心技术的公开化方案</span>，但遭到其他股东的反对。</p>
        <p>温怀瑜是溯命科技的早期投资者之一，持有公司15%的股份。他在量子健康监测领域有着深厚的学术背景，曾发表多篇相关论文。</p>
        <p>温怀瑜身后留下养女温晚（17岁）。据了解，温晚目前正在南京农业大学就读。</p>
        <p>警方表示，经法医鉴定，温怀瑜体表无外伤，<span class="redacted" data-clue-id="clue_004">但器官呈现异常衰老迹象，具体原因有待进一步调查</span>。</p>
        <p style="font-size:13px;color:#999">（编辑：张XX | 责任编辑：李XX）</p>
      `
    },
    'forum_tds': {
      title: 'TDS患者互助论坛',
      url: 'https://bbs.tds-help.org',
      clueId: 'clue_012',
      content: `
        <h1>TDS患者互助论坛</h1>
        <p class="article-meta">互助 · 分享 · 希望</p>
        <div style="border:1px solid #eee;border-radius:8px;padding:16px;margin-bottom:12px">
          <p><strong>匿名用户A</strong> · 2025-11-20</p>
          <p>有没有人吃时维宁三年以上的？我最近开始掉头发，记忆力也变差了。医生说跟药没关系，但我总觉得不对劲。</p>
          <p style="color:#999;font-size:13px">23回复 · 156浏览</p>
        </div>
        <div style="border:1px solid #eee;border-radius:8px;padding:16px;margin-bottom:12px">
          <p><strong>匿名用户B</strong> · 2025-11-18</p>
          <p>那个公司到底在干什么？我查了一下溯命科技，他们的产品线很单一，就一个时维宁。但利润高得吓人。一个药能赚这么多？</p>
          <p style="color:#999;font-size:13px">45回复 · 892浏览</p>
        </div>
        <div style="border:1px solid #eee;border-radius:8px;padding:16px;margin-bottom:12px;background:#fff5f5">
          <p><strong style="color:red">【帖子已删除】</strong></p>
          <p style="color:#999">此内容已被管理员删除</p>
          <p style="color:#999;font-size:13px">原帖发布时间：2025-10-05</p>
        </div>
      `
    }
  };

  // 页面解锁条件
  const unlockConditions = {
    'corporate_home': () => true,  // 序章后默认解锁
    'news_huaiyu': () => ClueTracker.hasClue('clue_004'),
    'forum_tds': () => ClueTracker.hasClue('clue_010'),
  };

  function init() {
    // 页面数据已内联，无需加载
  }

  function render() {
    const pageEntries = Object.entries(pages);
    let html = '<div class="browser-container">';
    html += '<div class="browser-tabs">';
    html += '<div class="browser-tab active">书签</div>';
    html += '</div>';
    html += '<div class="browser-content" id="browser-content">';

    html += '<h1 style="font-size:18px;margin-bottom:16px">📌 书签</h1>';

    pageEntries.forEach(([id, page]) => {
      const condition = unlockConditions[id];
      const unlocked = condition ? condition() : true;

      if (!unlocked) return;

      html += `
        <div style="padding:12px;border-bottom:1px solid #eee;cursor:pointer" onclick="BrowserApp.openPage('${id}')">
          <div style="font-size:16px;font-weight:500;color:#333">${page.title}</div>
          <div style="font-size:13px;color:#999;margin-top:4px">${page.url || ''}</div>
        </div>`;
    });

    html += '</div></div>';
    return html;
  }

  function openPage(pageId) {
    const page = pages[pageId];
    if (!page) return;

    let html = '<div class="browser-container">';
    html += `<div class="browser-url-bar">
      <span style="color:#999;font-size:13px">🔒</span>
      <input class="browser-url-input" value="${page.url || ''}" readonly>
    </div>`;
    html += `<div class="browser-content">${page.content}</div>`;
    html += '</div>';

    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('browser', html);
    }

    // 发现页面上的线索
    if (page.clueId) {
      ClueTracker.discoverClue(page.clueId);
    }

    // 延迟绑定涂黑文字的点击事件
    setTimeout(() => {
      document.querySelectorAll('.redacted').forEach(el => {
        el.addEventListener('click', () => {
          el.classList.toggle('revealed');
          if (el.dataset.clueId) {
            ClueTracker.discoverClue(el.dataset.clueId);
          }
        });
      });
    }, 100);
  }

  function showHome() {
    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('browser', render());
    }
  }

  return { init, render, openPage, showHome };
})();

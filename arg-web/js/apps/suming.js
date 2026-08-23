/**
 * js/apps/suming.js — 溯命APP
 * 双界面系统：
 *   表面层：「溯命医药」伪装成在线医药购药软件
 *   真实层：TDS回溯记录系统（原有内容）
 */

const SumingApp = (() => {
  let currentTab = 'home';
  let isReal = false;  // false = 医药伪装界面, true = 真实回溯系统
  let triggerCount = 0; // 隐藏触发计数

  /* =============================================
   *  主渲染 — 根据 isReal 切换界面
   * ============================================= */
  function render(container) {
    const html = isReal ? renderReal() : renderSurface();
    if (container) {
      container.innerHTML = html;
    }
    return html;
  }

  /* =============================================
   *  表面层：「溯命医药」伪装界面
   * ============================================= */
  function renderSurface() {
    let html = '<div class="suming-container surface-mode">';

    // 顶部状态栏（模拟真实APP）
    html += `
      <div class="pharma-status-bar">
        <span>9:41</span>
        <span class="pharma-signal">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M2 20h2V10H2v10zm4 0h2V4H6v16zm4 0h2v-8h-2v8zm4 0h2V6h-2v14zm4 0h2v-4h-2v4z"/></svg>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2a7.074 7.074 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>
          <svg width="18" height="14" viewBox="0 0 30 14" fill="white"><rect x="0" y="1" width="24" height="12" rx="2" stroke="white" stroke-width="1.5" fill="none"/><rect x="2" y="3" width="18" height="8" rx="1" fill="white"/><rect x="25" y="4" width="3" height="6" rx="1" fill="white" opacity="0.4"/></svg>
        </span>
      </div>`;

    // 顶部导航
    html += `
      <div class="pharma-header">
        <div class="pharma-logo-area">
          <div class="pharma-logo-icon">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <rect x="13" y="4" width="6" height="24" rx="2" fill="#fff"/>
              <rect x="4" y="13" width="24" height="6" rx="2" fill="#fff"/>
            </svg>
          </div>
          <div>
            <div class="pharma-app-name">溯命医药</div>
            <div class="pharma-app-slogan">安心用药 · 呵护健康</div>
          </div>
        </div>
        <div class="pharma-header-actions">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
        </div>
      </div>`;

    // 内容区
    html += '<div class="pharma-content">';

    switch (currentTab) {
      case 'home':
        html += renderSurfaceHome();
        break;
      case 'forum':
        html += renderSurfaceForum();
        break;
      case 'mine':
        html += renderSurfaceMine();
        break;
    }

    html += '</div>';

    // 底部Tab栏
    html += `
      <div class="pharma-tab-bar">
        <div class="pharma-tab ${currentTab === 'home' ? 'active' : ''}" onclick="SumingApp.switchTab('home')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="${currentTab === 'home' ? '#00b578' : 'rgba(255,255,255,0.4)'}"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1"/></svg>
          <span>首页</span>
        </div>
        <div class="pharma-tab ${currentTab === 'forum' ? 'active' : ''}" onclick="SumingApp.switchTab('forum')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="${currentTab === 'forum' ? '#00b578' : 'rgba(255,255,255,0.4)'}"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>
          <span>论坛</span>
        </div>
        <div class="pharma-tab ${currentTab === 'mine' ? 'active' : ''}" onclick="SumingApp.switchTab('mine')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="${currentTab === 'mine' ? '#00b578' : 'rgba(255,255,255,0.4)'}"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z"/></svg>
          <span>我的</span>
        </div>
      </div>`;

    html += '</div>';
    return html;
  }

  /* ---------- 首页 ---------- */
  function renderSurfaceHome() {
    let html = '';

    // 搜索栏
    html += `
      <div class="pharma-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <span>搜索药品、症状、品牌...</span>
      </div>`;

    // Banner轮播
    html += `
      <div class="pharma-banner">
        <div class="pharma-banner-slide" style="background: linear-gradient(135deg, #1a8a5c, #00b578);">
          <div class="pharma-banner-content">
            <div class="pharma-banner-tag">限时特惠</div>
            <div class="pharma-banner-title">家庭常备药<br/>满199减50</div>
            <div class="pharma-banner-desc">多品牌联合补贴，全国包邮</div>
          </div>
          <div class="pharma-banner-icon">
            <svg viewBox="0 0 64 64" width="70" height="70">
              <rect x="24" y="8" width="16" height="48" rx="4" fill="rgba(255,255,255,0.9)"/>
              <rect x="8" y="24" width="48" height="16" rx="4" fill="rgba(255,255,255,0.9)"/>
            </svg>
          </div>
        </div>
      </div>`;

    // 快捷分类
    html += `
      <div class="pharma-categories">
        <div class="pharma-cat-item">
          <div class="pharma-cat-icon" style="background:linear-gradient(135deg,#ff6b6b,#ee5a24)">
            <svg viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          </div>
          <span>感冒发烧</span>
        </div>
        <div class="pharma-cat-item">
          <div class="pharma-cat-icon" style="background:linear-gradient(135deg,#ffa726,#ff9800)">
            <svg viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          </div>
          <span>维生素保健</span>
        </div>
        <div class="pharma-cat-item">
          <div class="pharma-cat-icon" style="background:linear-gradient(135deg,#42a5f5,#1e88e5)">
            <svg viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65a.49.49 0 00.12-.61l-2-3.46a.49.49 0 00-.59-.22l-2.49 1a7.03 7.03 0 00-1.51-.88l-.38-2.65A.48.48 0 0014 2h-4a.48.48 0 00-.49.42l-.38 2.65c-.53.2-1.05.47-1.51.88l-2.49-1a.49.49 0 00-.59.22l-2 3.46a.488.488 0 00.12.61l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65a.49.49 0 00-.12.61l2 3.46c.12.22.37.29.59.22l2.49-1c.46.36.98.65 1.51.88l.38 2.65c.05.24.26.42.49.42h4c.24 0 .44-.18.49-.42l.38-2.65c.53-.2 1.05-.47 1.51-.88l2.49 1c.22.08.47 0 .59-.22l2-3.46c.12-.22.07-.47-.12-.61l-2.11-1.65z"/></svg>
          </div>
          <span>医疗器械</span>
        </div>
        <div class="pharma-cat-item">
          <div class="pharma-cat-icon" style="background:linear-gradient(135deg,#ab47bc,#8e24aa)">
            <svg viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          </div>
          <span>助眠安神</span>
        </div>
        <div class="pharma-cat-item">
          <div class="pharma-cat-icon" style="background:linear-gradient(135deg,#66bb6a,#43a047)">
            <svg viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20a4 4 0 004-4 4 4 0 00-.76-2.27 5 5 0 00-1.14-1.12C11.68 10.58 14.25 9.25 17 8z"/></svg>
          </div>
          <span>中药养生</span>
        </div>
      </div>`;

    // 限时秒杀
    html += `
      <div class="pharma-section">
        <div class="pharma-section-header">
          <span class="pharma-section-title">⚡ 限时秒杀</span>
          <span class="pharma-section-more">更多 ></span>
        </div>
        <div class="pharma-flash-sale">
          <div class="pharma-sale-item">
            <div class="pharma-sale-badge">3折</div>
            <div class="pharma-sale-icon">💊</div>
            <div class="pharma-sale-name">布洛芬缓释胶囊</div>
            <div class="pharma-sale-spec">0.3g×20粒</div>
            <div class="pharma-sale-price"><span class="pharma-price-now">¥8.9</span><span class="pharma-price-old">¥28.0</span></div>
          </div>
          <div class="pharma-sale-item">
            <div class="pharma-sale-badge" style="background:#ff6b35">5折</div>
            <div class="pharma-sale-icon">🩹</div>
            <div class="pharma-sale-name">云南白药创可贴</div>
            <div class="pharma-sale-spec">100片/盒</div>
            <div class="pharma-sale-price"><span class="pharma-price-now">¥15.8</span><span class="pharma-price-old">¥32.0</span></div>
          </div>
          <div class="pharma-sale-item">
            <div class="pharma-sale-badge">4折</div>
            <div class="pharma-sale-icon">🧴</div>
            <div class="pharma-sale-name">氯雷他定片</div>
            <div class="pharma-sale-spec">10mg×6片</div>
            <div class="pharma-sale-price"><span class="pharma-price-now">¥12.5</span><span class="pharma-price-old">¥32.0</span></div>
          </div>
        </div>
      </div>`;

    // 热销推荐
    html += `
      <div class="pharma-section">
        <div class="pharma-section-header">
          <span class="pharma-section-title">🔥 热销推荐</span>
        </div>
        <div class="pharma-hot-list">
          <div class="pharma-hot-item">
            <div class="pharma-hot-img">💊</div>
            <div class="pharma-hot-info">
              <div class="pharma-hot-name">连花清瘟胶囊</div>
              <div class="pharma-hot-desc">清瘟解毒，宣肺泄热。用于流行性感冒属热毒袭肺证。</div>
              <div class="pharma-hot-bottom">
                <span class="pharma-price-now">¥23.8</span>
                <span class="pharma-hot-sales">已售 12.6万</span>
              </div>
            </div>
          </div>
          <div class="pharma-hot-item">
            <div class="pharma-hot-img">🩺</div>
            <div class="pharma-hot-info">
              <div class="pharma-hot-name">电子血压计（家用型）</div>
              <div class="pharma-hot-desc">一键测量，大屏显示，语音播报，适合中老年人群。</div>
              <div class="pharma-hot-bottom">
                <span class="pharma-price-now">¥89.0</span>
                <span class="pharma-hot-sales">已售 3.2万</span>
              </div>
            </div>
          </div>
          <div class="pharma-hot-item">
            <div class="pharma-hot-img">💉</div>
            <div class="pharma-hot-info">
              <div class="pharma-hot-name">褪黑素片（改善睡眠）</div>
              <div class="pharma-hot-desc">调节生物钟，改善入睡困难。适合出差/倒班人群。</div>
              <div class="pharma-hot-bottom">
                <span class="pharma-price-now">¥35.0</span>
                <span class="pharma-hot-sales">已售 8.4万</span>
              </div>
            </div>
          </div>
        </div>
      </div>`;

    // 健康资讯
    html += `
      <div class="pharma-section" style="margin-bottom:16px;">
        <div class="pharma-section-header">
          <span class="pharma-section-title">📰 健康资讯</span>
        </div>
        <div class="pharma-article">
          <div class="pharma-article-title">反复头晕可能不是小事！医生提醒：这些症状要重视</div>
          <div class="pharma-article-meta">三甲医院联合发布 · 2.3万阅读</div>
        </div>
        <div class="pharma-article">
          <div class="pharma-article-title">长期服用安眠药的副作用有哪些？药师为您解答</div>
          <div class="pharma-article-meta">执业药师在线 · 1.8万阅读</div>
        </div>
        <div class="pharma-article">
          <div class="pharma-article-title">记忆力下降怎么办？5个科学方法帮你改善</div>
          <div class="pharma-article-meta">健康时报 · 5.1万阅读</div>
        </div>
      </div>`;

    return html;
  }

  /* ---------- 论坛页 ---------- */
  function renderSurfaceForum() {
    let html = `
      <div class="pharma-forum-tabs">
        <div class="pharma-forum-tab active">最新</div>
        <div class="pharma-forum-tab">热门</div>
        <div class="pharma-forum-tab">问答</div>
      </div>`;

    // 精选帖子
    html += `
      <div class="pharma-post">
        <div class="pharma-post-header">
          <div class="pharma-post-avatar" style="background:#4ecdc4">医</div>
          <div class="pharma-post-user">
            <div class="pharma-post-username">执业药师小张</div>
            <div class="pharma-post-time">2小时前 · 来自健康问答区</div>
          </div>
          <span class="pharma-post-tag official">官方认证</span>
        </div>
        <div class="pharma-post-body">
          <div class="pharma-post-title">【科普】服药期间需要注意的饮食禁忌</div>
          <div class="pharma-post-text">很多药物在服用期间都有饮食禁忌，比如头孢类抗生素不能饮酒，布洛芬建议饭后服用减少胃部刺激。今天给大家整理了常见药物的饮食注意事项...</div>
        </div>
        <div class="pharma-post-footer">
          <span>👍 326</span>
          <span>💬 89</span>
          <span>⭐ 512</span>
        </div>
      </div>`;

    html += `
      <div class="pharma-post">
        <div class="pharma-post-header">
          <div class="pharma-post-avatar" style="background:#ff6b6b">用</div>
          <div class="pharma-post-user">
            <div class="pharma-post-username">甜甜妈咪</div>
            <div class="pharma-post-time">5小时前 · 来自感冒发烧区</div>
          </div>
        </div>
        <div class="pharma-post-body">
          <div class="pharma-post-title">孩子反复低烧怎么办？已经第三天了</div>
          <div class="pharma-post-text">宝宝3岁，最近三天都是37.5度左右，精神还好，吃了一点退烧药但不见好转，有经验的宝妈分享一下...</div>
        </div>
        <div class="pharma-post-footer">
          <span>👍 45</span>
          <span>💬 128</span>
          <span>⭐ 36</span>
        </div>
      </div>`;

    // === 隐藏触发帖子 ===
    html += `
      <div class="pharma-post" style="cursor:pointer;" onclick="SumingApp.secretTrigger()">
        <div class="pharma-post-header">
          <div class="pharma-post-avatar" style="background:linear-gradient(135deg,#667eea,#764ba2)">W</div>
          <div class="pharma-post-user">
            <div class="pharma-post-username">W***n</div>
            <div class="pharma-post-time">来自「其他」分区</div>
          </div>
        </div>
        <div class="pharma-post-body">
          <div class="pharma-post-title">有没有人经历过突然的眩晕和记忆混乱？</div>
          <div class="pharma-post-text">最近经常出现短暂的眩晕感，有时候会突然看到一些很真实的画面，像是不属于自己的记忆。去检查了脑CT和核磁都没有问题。吃了安定类药物也没有好转。有没有类似经历的朋友？很害怕……</div>
        </div>
        <div class="pharma-post-footer">
          <span>👍 7</span>
          <span>💬 23</span>
          <span>⭐ 3</span>
        </div>
      </div>`;

    html += `
      <div class="pharma-post">
        <div class="pharma-post-header">
          <div class="pharma-post-avatar" style="background:#ffa726">药</div>
          <div class="pharma-post-user">
            <div class="pharma-post-username">老药罐子</div>
            <div class="pharma-post-time">昨天 · 来自用药经验区</div>
          </div>
        </div>
        <div class="pharma-post-body">
          <div class="pharma-post-title">长期吃安神补脑液有依赖性吗？</div>
          <div class="pharma-post-text">最近失眠严重，同事推荐了安神补脑液，想问问长期服用会不会有依赖性？有没有更好的替代方案？</div>
        </div>
        <div class="pharma-post-footer">
          <span>👍 89</span>
          <span>💬 156</span>
          <span>⭐ 67</span>
        </div>
      </div>`;

    return html;
  }

  /* ---------- 我的页面 ---------- */
  function renderSurfaceMine() {
    let html = `
      <div class="pharma-mine-header">
        <div class="pharma-mine-avatar">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="rgba(255,255,255,0.6)"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z"/></svg>
        </div>
        <div class="pharma-mine-name">138****6789</div>
        <div class="pharma-mine-vip">普通会员</div>
      </div>`;

    html += `
      <div class="pharma-mine-stats">
        <div class="pharma-mine-stat"><span class="pharma-mine-stat-val">0</span><span>待付款</span></div>
        <div class="pharma-mine-stat"><span class="pharma-mine-stat-val">0</span><span>待发货</span></div>
        <div class="pharma-mine-stat"><span class="pharma-mine-stat-val">2</span><span>待收货</span></div>
        <div class="pharma-mine-stat"><span class="pharma-mine-stat-val">12</span><span>已完成</span></div>
      </div>`;

    html += `
      <div class="pharma-mine-menu">
        <div class="pharma-mine-menu-item">
          <span>📍 收货地址</span><span class="pharma-mine-arrow">></span>
        </div>
        <div class="pharma-mine-menu-item">
          <span>💊 用药提醒</span><span class="pharma-mine-arrow">></span>
        </div>
        <div class="pharma-mine-menu-item">
          <span>🩺 在线问诊</span><span class="pharma-mine-arrow">></span>
        </div>
        <div class="pharma-mine-menu-item">
          <span>❤️ 健康档案</span><span class="pharma-mine-arrow">></span>
        </div>
        <div class="pharma-mine-menu-item">
          <span>🎁 优惠券</span><span class="pharma-mine-arrow">></span>
        </div>
        <div class="pharma-mine-menu-item">
          <span>📞 联系客服</span><span class="pharma-mine-arrow">></span>
        </div>
        <div class="pharma-mine-menu-item" style="border-bottom:none;opacity:0.4;">
          <span>⚙️ 设置</span><span class="pharma-mine-arrow">></span>
        </div>
      </div>`;

    return html;
  }

  /* =============================================
   *  真实层：TDS 回溯记录系统（原内容）
   * ============================================= */
  function renderReal() {
    let html = '<div class="suming-container real-mode">';

    // 顶部 header（真实版本）
    html += `
      <div class="suming-header-bar">
        <div class="app-logo">
          <svg viewBox="0 0 32 32" width="20" height="20" style="vertical-align:middle;margin-right:6px;">
            <circle cx="16" cy="16" r="12" fill="none" stroke="var(--suming-glow)" stroke-width="2"/>
            <path d="M16 8v8l5 3.5" stroke="var(--suming-glow)" stroke-width="2" stroke-linecap="round" fill="none"/>
            <circle cx="16" cy="16" r="1.5" fill="var(--suming-glow)"/>
          </svg>
          溯 命
        </div>
        <div class="app-subtitle">TEMPORAL REGRESSION SYSTEM v2.1</div>
        <div class="app-real-badge">■ 已连接安全通道</div>
      </div>`;

    html += `
      <div class="suming-tabs">
        <div class="suming-tab ${currentTab === 'regression' ? 'active' : ''}" onclick="SumingApp.switchTab('regression')">回溯记录</div>
        <div class="suming-tab ${currentTab === 'health' ? 'active' : ''}" onclick="SumingApp.switchTab('health')">TDS监测</div>
        <div class="suming-tab ${currentTab === 'timeline' ? 'active' : ''}" onclick="SumingApp.switchTab('timeline')">时间线</div>
      </div>`;

    html += '<div class="suming-content">';

    switch (currentTab) {
      case 'regression':
        html += renderRegression();
        break;
      case 'health':
        html += renderHealth();
        break;
      case 'timeline':
        html += renderTimeline();
        break;
    }

    html += '</div></div>';
    return html;
  }

  function renderRegression() {
    const records = [
      {
        id: 'reg_001',
        title: '第一次回溯',
        date: '2026 → 2017年10月',
        desc: '目标时间：2017年10月12日。停留时间：10天。时空稳定剂消耗：10瓶。',
        status: '完成',
        clueId: null,
      },
      {
        id: 'reg_002',
        title: '第二次回溯',
        date: '2026 → 2017年10月',
        desc: '目标时间：2017年10月。已知温晚会消失。获取了她的账号密码。',
        status: '完成',
        clueId: 'clue_003',
      },
      {
        id: 'reg_003',
        title: '第三次回溯',
        date: '2026 → 2010年4月',
        desc: '目标时间：2010年4月28日。停留20天。在此遇见了三个不同时间线的温晚。',
        status: '完成',
        clueId: 'clue_006',
      },
    ];

    let html = '<div style="margin-bottom:12px;font-size:13px;color:var(--text-tertiary)">回溯次数：3/3（已达上限）</div>';
    records.forEach(rec => {
      const discovered = !rec.clueId || ClueTracker.hasClue(rec.clueId);
      html += `
        <div class="suming-record ${discovered ? '' : 'locked'}"
             ${rec.clueId && !ClueTracker.hasClue(rec.clueId) ? '' : `onclick="ClueTracker.discoverClue('${rec.clueId || ''}')"`}>
          <div class="record-title">${rec.title}</div>
          <div class="record-date">${rec.date}</div>
          <div class="record-desc">${rec.desc}</div>
          <div style="margin-top:8px;font-size:12px;color:var(--accent-green)">● ${rec.status}</div>
        </div>`;
    });

    html += `
      <div style="margin-top:16px;padding:12px;background:rgba(233,69,96,0.1);border-radius:8px;font-size:13px;color:var(--accent-red)">
        ⚠️ 警告：回溯次数已达上限。每次回溯消耗寿命，无法逆转。
      </div>`;

    return html;
  }

  function renderHealth() {
    const progress = ClueTracker.getProgress();
    const tdsLevel = Math.min(95, 30 + progress.clues * 5);

    let html = '<div class="tds-dashboard">';
    html += `
      <div class="tds-stat ${tdsLevel > 70 ? 'danger' : ''}">
        <div class="stat-value">${tdsLevel}%</div>
        <div class="stat-label">TDS指数</div>
      </div>
      <div class="tds-stat">
        <div class="stat-value">3/3</div>
        <div class="stat-label">已用回溯次数</div>
      </div>
      <div class="tds-stat">
        <div class="stat-value">${progress.clues}</div>
        <div class="stat-label">已发现线索</div>
      </div>
      <div class="tds-stat">
        <div class="stat-value">${progress.percentage}%</div>
        <div class="stat-label">真相进度</div>
      </div>`;
    html += '</div>';

    html += `
      <div style="margin-top:16px">
        <h3 style="font-size:15px;margin-bottom:12px;color:var(--text-primary)">📋 症状记录</h3>
        <div style="font-size:13px;color:var(--text-secondary);line-height:1.8">
          <p>• 2026-03-15 间歇性头痛，鼻腔出血</p>
          <p>• 2026-04-02 记忆闪回（2017年画面）</p>
          <p>• 2026-04-18 手指末端刺痛，持续3小时</p>
          <p style="color:var(--accent-red)">• 2026-05-01 内脏位移感（严重）</p>
        </div>
      </div>`;

    return html;
  }

  function renderTimeline() {
    const events = [
      { year: '1986', text: '顾渊明发现平行时空芯片', color: 'var(--text-tertiary)' },
      { year: '1998', text: '溯命公司成立', color: 'var(--text-tertiary)' },
      { year: '2010.04', text: '温怀瑜遇害', color: 'var(--accent-red)' },
      { year: '2010.04', text: '温晚第一次回溯（2026→2010）', color: 'var(--accent-orange)' },
      { year: '2010.05', text: '温晚第二次回溯', color: 'var(--accent-orange)' },
      { year: '2010.05', text: '温晚第三次回溯', color: 'var(--accent-orange)' },
      { year: '2017.10', text: '陆昭第一次回溯（2026→2017）', color: 'var(--accent)' },
      { year: '2017.10', text: '陆昭第二次回溯', color: 'var(--accent)' },
      { year: '2026', text: '陆昭第三次回溯（2026→2010）', color: 'var(--accent)' },
      { year: '2026', text: '顾临渊自首', color: 'var(--accent-green)' },
    ];

    let html = '<div style="position:relative;padding-left:20px">';
    html += '<div style="position:absolute;left:8px;top:0;bottom:0;width:2px;background:linear-gradient(var(--accent),var(--accent-red))"></div>';

    events.forEach((evt, i) => {
      const discovered = i < ClueTracker.getState().discoveredClues.length + 2;
      html += `
        <div style="position:relative;margin-bottom:20px;padding-left:16px;${discovered ? '' : 'opacity:0.3'}">
          <div style="position:absolute;left:-16px;top:4px;width:12px;height:12px;border-radius:50%;background:${evt.color};border:2px solid var(--suming-primary)"></div>
          <div style="font-size:12px;color:${evt.color};font-weight:600">${evt.year}</div>
          <div style="font-size:14px;color:var(--text-primary);margin-top:2px">${discovered ? evt.text : '???'}</div>
        </div>`;
    });

    html += '</div>';
    return html;
  }

  /* =============================================
   *  Tab 切换
   * ============================================= */
  function switchTab(tab) {
    currentTab = tab;
    // 重新渲染整个窗口内容
    const html = isReal ? renderReal() : renderSurface();
    AppController.showAppContent('suming', html);
  }

  /* =============================================
   *  隐藏触发器（论坛帖子点击5次切换真实界面）
   * ============================================= */
  function secretTrigger() {
    triggerCount++;
    if (triggerCount >= 5) {
      triggerCount = 0;
      enterRealMode();
    }
  }

  function enterRealMode() {
    isReal = true;
    currentTab = 'regression';

    // 更新桌面图标为真实LOGO
    updateDesktopIconToReal();

    // 更新窗口标题
    const titleEl = document.querySelector('#window-suming .window-title');
    if (titleEl) titleEl.textContent = '溯命APP';

    // 触发线索
    if (typeof ClueTracker !== 'undefined') {
      ClueTracker.discoverClue('clue_app_downloaded');
    }

    // 通知
    if (typeof AppController !== 'undefined') {
      AppController.showNotification('检测到安全通道建立... 正在接入 TDS 系统...');
    }

    // 重新渲染
    setTimeout(() => {
      const container = document.getElementById('suming-content');
      if (container) container.innerHTML = renderReal();
    }, 800);
  }

  function updateDesktopIconToReal() {
    // 更新左侧桌面图标
    const desktopIcon = document.querySelector('.desktop-icon[data-app="suming"]');
    if (desktopIcon) {
      const iconDiv = desktopIcon.querySelector('.icon-img');
      if (iconDiv) {
        iconDiv.style.background = 'linear-gradient(135deg, #8b0000, #c0392b)';
        iconDiv.innerHTML = `
          <svg class="svg-icon" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="14" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="2.5"/>
            <path d="M24 14v10l7 5" stroke="rgba(255,255,255,0.9)" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="24" cy="24" r="2" fill="rgba(255,255,255,0.9)"/>
          </svg>`;
      }
    }
    // 更新Dock图标
    const dockItem = document.querySelector('.dock-item[data-app="suming"]');
    if (dockItem) {
      const dockIcon = dockItem.querySelector('.dock-icon');
      if (dockIcon) {
        dockIcon.style.background = 'linear-gradient(135deg, #8b0000, #c0392b)';
      }
    }
  }

  /* =============================================
   *  公开接口
   * ============================================= */
  return {
    init: () => {},
    render,
    switchTab,
    secretTrigger,
    get isReal() { return isReal; }
  };
})();

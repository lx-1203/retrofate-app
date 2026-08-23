/**
 * email.js — 邮箱模块
 * 设计原则：表面越普通，翻开越吓人
 * 邮箱 = 一个真实的、有正常邮件、有回收站的邮箱
 */

const EmailApp = (() => {

  /* ====== 全部邮件数据 ====== */
  const emails = {
    /* --- 收件箱 --- */
    inbox: [
      // 普通邮件（看起来像真实邮箱）
      {
        id: 'job_reject',
        from: '智联招聘',
        fromAddr: 'hr@zhaopin.com',
        subject: '很遗憾，您未通过初筛',
        preview: '尊敬的陆昭先生，感谢您投递我司运营岗位，经过慎重评估……',
        time: '2026-05-18',
        body: `<p>尊敬的陆昭先生：</p>
<p>感谢您投递我司运营岗位。经过慎重评估，很遗憾地通知您，您的简历未能通过本轮筛选。</p>
<p>祝您求职顺利。</p>
<p style="color:#999;font-size:12px;margin-top:20px;">智联招聘 · 自动发送</p>`
      },
      {
        id: 'spam_course',
        from: '网易云课堂',
        fromAddr: 'newsletter@yidun.com',
        subject: '🔥 限时特惠！Python全栈课程仅需99元',
        preview: 'Python、AI、大数据……高薪就业不是梦！',
        time: '2026-05-16',
        body: `<p>🔥 限时特惠！</p>
<p>Python全栈开发课程，原价3999，限时<strong>99元</p>
<p>AI时代已来，高薪就业不是梦！</p>
<p style="margin-top:20px;text-align:center;"><a style="color:#e74c3c;">立即抢购 →</a></p>
<p style="color:#ccc;font-size:11px;margin-top:20px;">退订请回复TD</p>`
      },
      {
        id: 'father_group',
        from: '家庭群',
        fromAddr: 'family_group@wechat',
        subject: '[群消息] 陆崇安',
        preview: '最近在忙一个案子，原告是个律师的儿子，坚持上诉好多年了……',
        time: '2026-05-15',
        body: `<p style="color:#999;font-size:12px;">—— 家庭群 ——</p>
<p><strong>陆崇安</strong>（父亲）<span style="color:#999;font-size:11px;">2026-05-15 19:23</span></p>
<p>最近在忙一个案子，挺离奇的。原告是一个律师的儿子，他爸死了之后他一直坚持上诉，好多年了。</p>
<p style="margin-top:10px;"><strong>陆桂兰</strong>（母亲）<span style="color:#999;font-size:11px;">19:25</span></p>
<p>别太累了，注意身体。</p>
<p style="margin-top:10px;"><strong>陆崇安</strong><span style="color:#999;font-size:11px;">19:26</span></p>
<p>知道了。对了昭昭最近怎么样？找到工作了没？</p>
<p style="margin-top:10px;color:#999;">你没有回复。</p>`
      },
      {
        id: 'spam_loan',
        from: '平安普惠',
        fromAddr: 'loan@pingan.com',
        subject: '【专属额度】最高可借20万，点击领取',
        preview: '尊敬的用户，您有一笔信用额度待领取……',
        time: '2026-05-14',
        body: `<p>尊敬的用户：</p>
<p>您有一笔最高<strong>200,000元</strong>的信用额度待领取。</p>
<p>年化利率低至3.6%，最快5分钟到账。</p>
<p style="color:#ccc;font-size:11px;margin-top:20px;">退订请回复TD</p>`
      },
      {
        id: 'alumni',
        from: '南农大校友会',
        fromAddr: 'alumni@njau.edu.cn',
        subject: '2026年校友返校日活动邀请',
        preview: '亲爱的校友，母校将于6月15日举办返校日活动……',
        time: '2026-05-10',
        body: `<p>亲爱的陆昭校友：</p>
<p>母校将于<strong>2026年6月15日</strong>举办校友返校日活动，诚挚邀请您参加。</p>
<p>活动安排：</p>
<ul><li>校园参观</li><li>校友座谈</li><li>晚宴联谊</li></ul>
<p>期待与您重逢。</p>
<p style="color:#999;font-size:12px;margin-top:20px;">南京农业大学校友会</p>`
      },
      {
        id: 'spam_bilibili',
        from: 'bilibili',
        fromAddr: 'notify@bilibili.com',
        subject: '你关注的UP主更新了',
        preview: '「老番茄」发布了新视频：《我花了50万装修……》',
        time: '2026-05-08',
        body: `<p>你关注的UP主更新啦！</p>
<p><strong>老番茄</strong> 发布了新视频</p>
<p style="font-size:16px;margin:10px 0;">《我花了50万装修，结果……》</p>
<p style="color:#999;">播放 234.5万 · 弹幕 1.2万</p>`
      },
      // ====== 两封关键的2017年邮件 ======
      {
        id: 'wenwan',
        from: '温晚',
        fromAddr: 'wenwan_qq@xxx.com',
        subject: '(无主题)',
        preview: '陆昭。你还记得我笑起来的样子吗？',
        time: '2017-10-21',
        isSpecial: true,
        body: null // 温晚邮件用独立渲染
      },
      {
        id: 'suming_ad',
        from: '溯命科技',
        fromAddr: 'noreply@sumingtech.com',
        subject: '您是否经历过无法解释的眩晕？——关于TDS的健康告知',
        preview: '突发性神经退行综合征（TDS）是一种近年被确认的罕见神经系统疾病……',
        time: '2017-10-15',
        isSpecial: true,
        body: null // 溯命邮件用独立渲染
      },
    ],

    /* --- 已发送 --- */
    sent: [
      {
        id: 'sent_resume',
        to: 'hr@xxx科技.com',
        subject: '应聘：新媒体运营岗',
        preview: '您好，我是陆昭，南京农业大学2021届毕业生……',
        time: '2026-05-12',
        body: `<p>您好，</p>
<p>我是陆昭，南京农业大学2021届毕业生，专业是市场营销。</p>
<p>我对贵司的新媒体运营岗位非常感兴趣，附上简历，期待回复。</p>
<p>陆昭</p>`
      },
      {
        id: 'sent_mom',
        to: '陆桂兰',
        subject: '(无主题)',
        preview: '妈，我最近挺好的，别担心。',
        time: '2026-05-10',
        body: `<p>妈，我最近挺好的，别担心。</p>
<p>工作在找了，有消息跟你说。</p>`
      },
    ],

    /* --- 回收站 --- */
    trash: [
      {
        id: 'trash_old_job',
        from: '前程无忧',
        fromAddr: 'hr@51job.com',
        subject: '面试邀请：XXX公司',
        preview: '陆昭先生，我们对您的简历非常感兴趣……',
        time: '2026-04-20',
        body: `<p>陆昭先生：</p>
<p>我们对您的简历非常感兴趣，诚邀您参加面试。</p>
<p>时间：4月25日 14:00<br>地点：XXX大厦12楼</p>
<p style="color:#999;font-size:12px;margin-top:20px;">此邮件已被删除</p>`
      },
      {
        id: 'trash_spam',
        from: '拼多多',
        fromAddr: 'notify@pinduoduo.com',
        subject: '🎉 恭喜你获得一张5元无门槛优惠券',
        preview: '限时领取，过期作废！',
        time: '2026-04-15',
        body: `<p>🎉 恭喜你获得一张<strong>5元无门槛优惠券</p>
<p>限时24小时，过期作废！</p>
<p style="color:#ccc;font-size:11px;">退订请回复TD</p>`
      },
      {
        id: 'trash_reminder',
        from: '中国移动',
        fromAddr: '10086@chinamobile.com',
        subject: '话费账单提醒',
        preview: '尊敬的用户，您本月话费89元……',
        time: '2026-04-01',
        body: `<p>尊敬的用户：</p>
<p>您本月话费 <strong>89.00元</strong>，流量已使用12.3GB/20GB。</p>
<p style="color:#999;font-size:12px;">中国移动</p>`
      },
    ]
  };

  /* ====== 当前文件夹 ====== */
  let currentFolder = 'inbox';

  /* ====== 渲染邮箱主界面 ====== */
  function render() {
    currentFolder = 'inbox';
    return renderMailClient();
  }

  function renderMailClient() {
    const folders = [
      { id: 'inbox', label: '📬 收件箱', count: emails.inbox.length },
      { id: 'sent', label: '📤 已发送', count: emails.sent.length },
      { id: 'trash', label: '🗑️ 回收站', count: emails.trash.length },
    ];

    let html = `
      <div style="font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;display:flex;gap:0;height:100%;">

        <!-- 左侧文件夹栏 -->
        <div style="width:140px;border-right:1px solid #eee;padding:16px 0;flex-shrink:0;background:#fafafa;">
          <div style="font-size:11px;color:#bbb;padding:0 16px;margin-bottom:12px;text-transform:uppercase;letter-spacing:1px;">邮箱</div>
    `;

    folders.forEach(f => {
      const isActive = f.id === currentFolder;
      html += `
        <div onclick="EmailApp.switchFolder('${f.id}')" style="
          padding:8px 16px;cursor:pointer;font-size:13px;
          color:${isActive ? '#333' : '#666'};
          background:${isActive ? '#e8e8e8' : 'transparent'};
          display:flex;justify-content:space-between;align-items:center;
          transition:background 0.1s;
        " onmouseenter="this.style.background='#eee'" onmouseleave="this.style.background='${isActive ? '#e8e8e8' : 'transparent'}'">
          <span>${f.label}</span>
          <span style="font-size:11px;color:#bbb;">${f.count}</span>
        </div>
      `;
    });

    html += `
        </div>

        <!-- 右侧邮件列表 -->
        <div style="flex:1;overflow-y:auto;">
          ${renderFolderList(currentFolder)}
        </div>
      </div>
    `;

    return html;
  }

  /* ====== 渲染某文件夹的邮件列表 ====== */
  function renderFolderList(folderId) {
    const list = emails[folderId];
    if (!list || list.length === 0) {
      return `<div style="padding:40px;text-align:center;color:#bbb;font-size:13px;">此文件夹为空</div>`;
    }

    let html = '';

    // 按时间排序（新的在前）
    const sorted = [...list].sort((a, b) => b.time.localeCompare(a.time));

    sorted.forEach(mail => {
      const isSpecial = mail.isSpecial;
      // 特殊邮件（2017年）外表看起来完全普通
      const fromLabel = folderId === 'sent' ? `→ ${mail.to}` : mail.from;
      const previewText = mail.preview;

      html += `
        <div class="email-item" data-email-id="${mail.id}" data-folder="${folderId}" style="
          padding:12px 16px;
          border-bottom:1px solid #f5f5f5;
          cursor:pointer;
          transition:background 0.1s;
        " onmouseenter="this.style.background='#f7f7f7'" onmouseleave="this.style.background='transparent'"
           onclick="EmailApp.openEmail('${mail.id}', '${folderId}')">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <div style="font-size:13px;color:#333;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px;">${fromLabel}</div>
            <div style="font-size:11px;color:#bbb;flex-shrink:0;margin-left:8px;">${mail.time}</div>
          </div>
          <div style="font-size:12px;color:#666;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${mail.subject || '(无主题)'}</div>
          <div style="font-size:12px;color:#999;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${previewText}</div>
        </div>
      `;
    });

    return html;
  }

  /* ====== 切换文件夹 ====== */
  function switchFolder(folderId) {
    currentFolder = folderId;
    const content = document.getElementById('email-content');
    if (content) content.innerHTML = renderMailClient();
  }

  /* ====== 打开邮件 ====== */
  function openEmail(emailId, folderId) {
    const list = emails[folderId];
    const mail = list ? list.find(m => m.id === emailId) : null;
    if (!mail) return;

    const content = document.getElementById('email-content');
    const emailWindow = document.getElementById('window-email');
    const title = emailWindow ? emailWindow.querySelector('.window-title') : null;
    if (!content) return;

    // 温晚邮件 → 诡异红色
    if (emailId === 'wenwan') {
      if (title) title.textContent = '来自温晚的邮件';
      content.innerHTML = renderWenwanEmail();
      ClueTracker.discoverClue('clue_001');
      AppController.renderSidebar();
      // 信封 → 诡异切换
      setTimeout(() => {
        const envelope = document.getElementById('wenwan-envelope');
        const eerie = document.getElementById('wenwan-eerie');
        if (envelope && eerie) {
          setTimeout(() => {
            envelope.style.opacity = '0';
            envelope.style.pointerEvents = 'none';
            eerie.style.opacity = '1';
            eerie.style.transform = 'translateY(0)';
          }, 800);
        }
      }, 50);
      bindBackButton(title);
      return;
    }

    // 溯命广告邮件
    if (emailId === 'suming_ad') {
      if (title) title.textContent = '溯命科技';
      content.innerHTML = renderSumingEmail();
      setTimeout(() => {
        const btn = document.getElementById('download-suming-btn');
        const status = document.getElementById('download-status');
        if (btn) {
          btn.addEventListener('click', () => {
            if (!AppController.apps.suming.unlocked) {
              AppController.apps.suming.unlocked = true;
              btn.textContent = '已下载 ✓';
              btn.style.background = 'rgba(40,200,64,0.1)';
              btn.style.borderColor = 'rgba(40,200,64,0.3)';
              btn.style.color = '#28c840';
              btn.style.cursor = 'default';
              if (status) { status.textContent = '溯命APP 已安装到桌面'; status.style.color = '#28c840'; }
              AppController.renderSidebar();
              AppController.showNotification('溯命APP 已下载并安装到桌面');
              ClueTracker.discoverClue('clue_app_downloaded');
            }
          });
        }
      }, 50);
      bindBackButton(title);
      return;
    }

    // 普通邮件
    if (title) title.textContent = mail.subject || '邮件';
    content.innerHTML = renderNormalEmail(mail, folderId);
    bindBackButton(title);
  }

  /* ====== 普通邮件渲染 ====== */
  function renderNormalEmail(mail, folderId) {
    const isSent = folderId === 'sent';
    const headerLeft = isSent
      ? `<div style="font-size:16px;color:#333;">收件人：${mail.to}</div>`
      : `<div style="font-size:16px;color:#333;">${mail.from}</div>
         <div style="font-size:12px;color:#999;">${mail.fromAddr}</div>`;

    return `
      <div style="font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;max-width:600px;margin:0 auto;">
        <button id="email-back-btn" class="dialog-btn cancel" style="margin-bottom:20px;">← 返回</button>

        <div style="border:1px solid #e5e5e5;border-radius:6px;padding:24px;background:#fff;">
          <div style="border-bottom:1px solid #eee;padding-bottom:12px;margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;">
              <div>${headerLeft}</div>
              <div style="font-size:12px;color:#999;">${mail.time}</div>
            </div>
            <div style="font-size:15px;font-weight:600;color:#333;margin-top:8px;">${mail.subject || '(无主题)'}</div>
          </div>
          <div style="font-size:14px;line-height:1.8;color:#444;">
            ${mail.body}
          </div>
        </div>
      </div>
    `;
  }

  /* ====== 返回按钮绑定 ====== */
  function bindBackButton(title) {
    setTimeout(() => {
      const btn = document.getElementById('email-back-btn');
      if (btn) {
        btn.onclick = () => {
          if (title) title.textContent = '邮箱';
          const content = document.getElementById('email-content');
          if (content) content.innerHTML = renderMailClient();
        };
      }
    }, 50);
  }

  /* ====== 温晚邮件（诡异红色） ====== */
  function renderWenwanEmail() {
    return `
      <div style="font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;max-width:600px;margin:0 auto;">
        <button id="email-back-btn" class="dialog-btn cancel" style="margin-bottom:20px;">← 返回</button>

        <!-- 第一层：普通信封 -->
        <div id="wenwan-envelope" style="
          border:1px solid #ddd;border-radius:6px;padding:40px 30px;
          background:#fafafa;text-align:center;
          transition:opacity 0.6s ease;
          position:absolute;top:80px;left:50%;transform:translateX(-50%);
          width:calc(100% - 40px);max-width:560px;z-index:2;
        ">
          <div style="font-size:40px;margin-bottom:12px;">✉️</div>
          <div style="font-size:14px;color:#666;">来自 <strong>温晚</strong> 的邮件</div>
          <div style="font-size:12px;color:#bbb;margin-top:6px;">2017年10月21日 23:47</div>
          <div style="font-size:12px;color:#ccc;margin-top:16px;">正在打开...</div>
        </div>

        <!-- 第二层：诡异信件 -->
        <div id="wenwan-eerie" style="
          opacity:0;transform:translateY(12px);
          transition:opacity 0.8s ease, transform 0.8s ease;
          position:relative;z-index:1;
        ">
          <div style="border:1px solid rgba(139,0,0,0.15);padding:30px;background:#fffef9;box-shadow:0 2px 20px rgba(139,0,0,0.06);">
            <div style="border-bottom:1px solid rgba(139,0,0,0.1);padding-bottom:15px;margin-bottom:20px;">
              <div style="display:flex;justify-content:space-between;">
                <div>
                  <div style="font-size:18px;font-weight:bold;color:#8b0000;">温晚</div>
                  <div style="font-size:12px;color:#999;">wenwan_qq@xxx.com</div>
                </div>
                <div style="font-size:12px;color:#999;text-align:right;">
                  <div>2017年10月21日</div><div>23:47</div>
                </div>
              </div>
            </div>
            <div style="font-size:16px;line-height:2.2;color:#333;">
              <p>陆昭。</p>
              <p>你还记得我笑起来的样子吗？</p>
              <p>我记得你的。</p>
              <p>我记得你看我的眼神。</p>
              <p>我记得你<span style="background:#8b0000;color:#8b0000;user-select:none;border-radius:2px;padding:0 4px;" title="通关后解锁">████████</span>的样子。</p>
              <p>我记得你看着我喝下去的那一刻。</p>
              <p>你现在变了一点。头发长了些。瘦了。</p>
              <p>没关系，</p>
              <p>我一直在等你。<img class="inline-emoji" src="assets/face/微笑.png" alt="微笑" style="width:28px;height:28px;vertical-align:middle;" /></p>
            </div>
            <div style="margin-top:30px;padding-top:15px;border-top:1px solid rgba(139,0,0,0.1);font-size:12px;color:#999;">
              <div>发送时间：2017年10月21日 23:47</div>
              <div style="margin-top:4px;color:#8b0000;">⚠ 此邮件发送于 9 年前</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ====== 溯命广告邮件 ====== */
  function renderSumingEmail() {
    return `
      <div style="font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;max-width:600px;margin:0 auto;">
        <button id="email-back-btn" class="dialog-btn cancel" style="margin-bottom:20px;">← 返回</button>
        <div style="border:1px solid #e5e5e5;border-radius:6px;padding:30px;background:#fff;">
          <div style="border-bottom:1px solid #eee;padding-bottom:15px;margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;">
              <div>
                <div style="font-size:18px;color:#333;">溯命科技</div>
                <div style="font-size:12px;color:#999;">noreply@sumingtech.com</div>
              </div>
              <div style="font-size:12px;color:#999;text-align:right;">
                <div>2017年10月15日</div><div>09:30</div>
              </div>
            </div>
            <div style="font-size:16px;font-weight:600;color:#333;margin-top:10px;">
              您是否经历过无法解释的眩晕？——关于TDS的健康告知
            </div>
          </div>
          <div style="font-size:14px;line-height:1.8;color:#444;">
            <p>尊敬的用户，您好。</p>
            <p><strong>突发性神经退行综合征（TDS）</strong>是一种近年被确认的罕见神经系统疾病。</p>
            <p style="margin-top:15px;">您是否有过以下症状？</p>
            <ul style="margin:10px 0 10px 20px;">
              <li>反复发作的眩晕与偏头痛</li>
              <li>无法解释的皮下出血或牙龈出血</li>
              <li>睡眠紊乱，梦境异常真实</li>
              <li>记忆力减退，对某些记忆有强烈的、无法释怀的感受</li>
              <li>内脏部位偶尔出现不明原因的疼痛</li>
            </ul>
            <p>如果您有以上任意两项症状，您可能已经是TDS的潜在患者。</p>
            <p>TDS目前尚无根治方法，但<strong>早期干预可以显著延缓病程进展</strong>。</p>
            <p style="margin-top:15px;">溯命科技是国内首家专注于TDS研究的科研机构，历时四十年。我们的核心产品——<strong>溯命APP</strong>——通过专利神经校准技术，帮助用户稳定神经系统，延缓TDS的发展。</p>
            <p style="margin-top:15px;text-align:center;">
              <span id="download-suming-btn" style="display:inline-block;padding:12px 30px;background:#f5f5f5;border:1px solid #ddd;border-radius:4px;color:#333;font-weight:500;cursor:pointer;transition:all 0.2s;">
                下载溯命APP
              </span>
            </p>
            <p id="download-status" style="text-align:center;color:#999;margin-top:10px;">早一天干预，多一天安心。</p>
          </div>
          <div style="margin-top:20px;padding-top:15px;border-top:1px solid #eee;font-size:11px;color:#bbb;">
            <div>本邮件由系统自动发送，请勿直接回复。</div>
            <div>溯命科技有限公司 | 京ICP备XXXXXXXX号</div>
          </div>
        </div>
      </div>
    `;
  }

  return { render, openEmail, switchFolder };
})();

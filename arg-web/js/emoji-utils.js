/**
 * js/emoji-utils.js — 微信表情工具
 * 解析聊天文本中的表情短码 [表情名]，替换为 <img>
 */

const EmojiUtils = (() => {
  // 表情名称 → 文件路径映射（基于 assets/ 实际文件）
  const EMOJI_MAP = {
    // ===== face/ (75个) =====
    '微笑': 'face/微笑.png', '撇嘴': 'face/撇嘴.png', '色': 'face/色.png',
    '发呆': 'face/发呆.png', '得意': 'face/得意.png', '流泪': 'face/流泪.png',
    '害羞': 'face/害羞.png', '闭嘴': 'face/闭嘴.png', '睡': 'face/睡.png',
    '大哭': 'face/大哭.png', '尴尬': 'face/尴尬.png', '发怒': 'face/发怒.png',
    '调皮': 'face/调皮.png', '呲牙': 'face/呲牙.png', '惊讶': 'face/惊讶.png',
    '难过': 'face/难过.png', '抓狂': 'face/抓狂.png', '吐': 'face/吐.png',
    '偷笑': 'face/偷笑.png', '白眼': 'face/白眼.png', '傲慢': 'face/傲慢.png',
    '困': 'face/困.png', '惊恐': 'face/惊恐.png', '憨笑': 'face/憨笑.png',
    '咒骂': 'face/咒骂.png', '疑问': 'face/疑问.png', '嘘': 'face/嘘.png',
    '晕': 'face/晕.png', '衰': 'face/衰.png', '骷髅': 'face/骷髅.png',
    '敲打': 'face/敲打.png', '再见': 'face/再见.png', '擦汗': 'face/擦汗.png',
    '抠鼻': 'face/抠鼻.png', '鼓掌': 'face/鼓掌.png', '坏笑': 'face/坏笑.png',
    '右哼哼': 'face/右哼哼.png', '鄙视': 'face/鄙视.png', '委屈': 'face/委屈.png',
    '快哭了': 'face/快哭了.png', '阴险': 'face/阴险.png', '亲亲': 'face/亲亲.png',
    '可怜': 'face/可怜.png', '猪头': 'face/猪头.png',
    '玫瑰': 'face/玫瑰.png', '凋谢': 'face/凋谢.png',
    '爱心': 'face/爱心.png', '心碎': 'face/心碎.png', '蛋糕': 'face/蛋糕.png',
    '炸弹': 'face/炸弹.png', '便便': 'face/便便.png',
    '月亮': 'face/月亮.png', '太阳': 'face/太阳.png', '礼物': 'face/礼物.png',
    '拥抱': 'face/拥抱.png', '强': 'face/强.png', '弱': 'face/弱.png',
    '握手': 'face/握手.png', '胜利': 'face/胜利.png', '抱拳': 'face/抱拳.png',
    '勾引': 'face/勾引.png', '拳头': 'face/拳头.png',
    'OK': 'face/OK.png',
    '跳跳': 'face/跳跳.png', '发抖': 'face/发抖.png', '转圈': 'face/转圈.png',
    '咖啡': 'face/咖啡.png', '啤酒': 'face/啤酒.png',
    // 更多表情
    '666': 'face/666.png', 'Emm': 'face/Emm.png',
    '加油': 'face/加油.png', '叹气': 'face/叹气.png', '吃瓜': 'face/吃瓜.png',
    '嘿哈': 'face/嘿哈.png', '哇': 'face/哇.png', '天啊': 'face/天啊.png',
    '失望': 'face/失望.png', '奸笑': 'face/奸笑.png', '好的': 'face/好的.png',
    '无语': 'face/无语.png', '旺柴': 'face/旺柴.png',
    '机智': 'face/机智.png', '汗': 'face/汗.png', '生病': 'face/生病.png',
    '愉快': 'face/愉快.png', '悠闲': 'face/悠闲.png',
    '打脸': 'face/打脸.png', '捂脸': 'face/捂脸.png',
    '破涕为笑': 'face/破涕为笑.png', '社会社会': 'face/社会社会.png',
    '笑脸': 'face/笑脸.png', '翻白眼': 'face/翻白眼.png',
    '耶': 'face/耶.png', '脸红': 'face/脸红.png',
    '苦涩': 'face/苦涩.png', '裂开': 'face/裂开.png',
    '让我看看': 'face/让我看看.png', '皱眉': 'face/皱眉.png',
    '左哼哼': 'face/左哼哼.png', '囧': 'face/囧.png',

    // ===== gesture/ (10个) =====
    '合十': 'gesture/合十.png', 'OK手势': 'gesture/OK.png',
    '胜利手势': 'gesture/胜利.png', '强手势': 'gesture/强.png',
    '弱手势': 'gesture/弱.png', '抱拳手势': 'gesture/抱拳.png',
    '合十手势': 'gesture/合十.png', '拳头手势': 'gesture/拳头.png',
    '握手手势': 'gesture/握手.png', '勾引手势': 'gesture/勾引.png',
    '拥抱手势': 'gesture/拥抱.png',

    // ===== animal/ (4个) =====
    '猪头动物': 'animal/猪头.png', '跳跳动物': 'animal/跳跳.png',
    '发抖动物': 'animal/发抖.png', '转圈动物': 'animal/转圈.png',

    // ===== blessing/ (7个) =====
    '庆祝': 'blessing/庆祝.png', '红包': 'blessing/红包.png',
    '烟花': 'blessing/烟花.png', '爆竹': 'blessing/爆竹.png',
    '發': 'blessing/發.png', '礼物祝福': 'blessing/礼物.png',
    '福': 'blessing/福.png',

    // ===== other/ (13个) =====
    '便便其他': 'other/便便.png', '凋谢其他': 'other/凋谢.png',
    '咖啡其他': 'other/咖啡.png', '啤酒其他': 'other/啤酒.png',
    '嘴唇': 'other/嘴唇.png', '太阳其他': 'other/太阳.png',
    '心碎其他': 'other/心碎.png', '月亮其他': 'other/月亮.png',
    '炸弹其他': 'other/炸弹.png', '爱心其他': 'other/爱心.png',
    '玫瑰其他': 'other/玫瑰.png', '菜刀': 'other/菜刀.png',
    '蛋糕其他': 'other/蛋糕.png',
  };

  function getEmojiPath(name) {
    const relative = EMOJI_MAP[name];
    return relative ? `assets/${relative}` : null;
  }

  function hasEmoji(name) {
    return name in EMOJI_MAP;
  }

  function getAllEmojiNames() {
    return Object.keys(EMOJI_MAP);
  }

  /**
   * 解析文本中的表情短码 [表情名]，替换为 <img>
   * 例: "你好[微笑]今天[太阳]不错"
   */
  function parseEmojis(text) {
    if (!text) return '';
    return text.replace(/\[([^\]]+)\]/g, (match, name) => {
      const path = getEmojiPath(name);
      if (path) {
        return `<img class="inline-emoji" src="${path}" alt="${name}" title="${name}" />`;
      }
      return match; // 未知表情保持原样
    });
  }

  /**
   * 获取按分类组织的表情列表（用于 picker 面板）
   */
  function getEmojisForPicker() {
    const categories = {
      'face':     { label: '😊 表情', emojis: [] },
      'gesture':  { label: '👋 手势', emojis: [] },
      'animal':   { label: '🐷 动物', emojis: [] },
      'blessing': { label: '🎉 祝福', emojis: [] },
      'other':    { label: '💡 其他', emojis: [] },
    };

    for (const [name, path] of Object.entries(EMOJI_MAP)) {
      // 跳过带中文后缀的别名（如"OK手势"），只保留原始名
      if (/手势$|动物$|其他$/.test(name)) continue;
      const category = path.split('/')[0];
      if (categories[category]) {
        categories[category].emojis.push({ name, path: `assets/${path}` });
      }
    }

    return categories;
  }

  return { getEmojiPath, hasEmoji, getAllEmojiNames, parseEmojis, getEmojisForPicker };
})();

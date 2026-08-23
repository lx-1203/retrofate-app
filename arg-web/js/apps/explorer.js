/**
 * js/apps/explorer.js — 文件管理器应用
 * 模拟手机文件系统，浏览文档、照片等
 */

const ExplorerApp = (() => {
  let fileSystem = {};
  let currentPath = '/';

  async function init() {
    try {
      const resp = await fetch('shared/filesystem.json');
      if (resp.ok) fileSystem = await resp.json();
    } catch (e) {
      console.log('文件系统数据未加载');
    }
  }

  function render() {
    return renderPath('/');
  }

  function renderPath(path) {
    currentPath = path;
    const parts = path.split('/').filter(Boolean);
    let current = fileSystem;

    // 导航到指定路径
    for (const part of parts) {
      if (current.children && current.children[part]) {
        current = current.children[part];
      } else if (current[part]) {
        current = current[part];
      } else {
        return '<div class="explorer-container"><div class="explorer-path">路径不存在</div></div>';
      }
    }

    let html = '<div class="explorer-container">';
    html += `<div class="explorer-path">📁 ${path}</div>`;
    html += '<div class="explorer-list">';

    // 返回上级目录
    if (path !== '/') {
      const parentPath = parts.length > 1 ? '/' + parts.slice(0, -1).join('/') : '/';
      html += `
        <div class="explorer-item" onclick="ExplorerApp.navigate('${parentPath}')">
          <span class="item-icon">⬆️</span>
          <div class="item-info"><div class="item-name">..</div></div>
        </div>`;
    }

    // 渲染目录和文件
    const items = current.children || current;
    if (typeof items === 'object') {
      Object.entries(items).forEach(([name, item]) => {
        if (name === 'children') return;

        if (item.type === 'folder') {
          html += `
            <div class="explorer-item" onclick="ExplorerApp.navigate('${path === '/' ? '' : path}/${name}')">
              <span class="item-icon">📁</span>
              <div class="item-info">
                <div class="item-name">${item.displayName || name}</div>
                <div class="item-meta">${Object.keys(item.children || {}).length} 项</div>
              </div>
              <span class="item-arrow">›</span>
            </div>`;
        } else if (item.type === 'file') {
          const unlocked = !item.locked || ClueTracker.isFileUnlocked(item.id);
          const icon = getFileIcon(item.fileType || 'txt');

          html += `
            <div class="explorer-item ${unlocked ? '' : 'locked'}"
                 onclick="${unlocked ? `ExplorerApp.openFile('${item.id}')` : 'ExplorerApp.showLocked()'}"
                 style="${unlocked ? '' : 'opacity:0.4'}">
              <span class="item-icon">${unlocked ? icon : '🔒'}</span>
              <div class="item-info">
                <div class="item-name">${item.displayName || name}</div>
                <div class="item-meta">${item.size || ''} ${item.date || ''}</div>
              </div>
            </div>`;
        }
      });
    }

    html += '</div></div>';
    return html;
  }

  function navigate(path) {
    const html = renderPath(path);
    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('explorer', html);
    }
  }

  function openFile(fileId) {
    // 在文件系统中查找文件
    const file = findFileById(fileId);
    if (!file) {
      ClueTracker.showNotification('文件不存在');
      return;
    }

    // 发现文件中的线索
    if (file.clueId) {
      ClueTracker.discoverClue(file.clueId);
    }

    let html = '<div class="explorer-container">';
    html += `<div class="explorer-path" style="cursor:pointer" onclick="ExplorerApp.navigate('${currentPath}')">‹ 返回</div>`;
    html += '<div class="file-viewer">';
    html += `<div class="file-title">${file.displayName || fileId}</div>`;

    if (file.encrypted) {
      html += `<div class="encrypted-content">${file.content || '████████████████'}</div>`;
      html += `<div class="encrypted-hint">此文件已加密，需要密码才能查看内容</div>`;
    } else {
      html += `<div style="white-space:pre-wrap;line-height:1.8;color:var(--text-secondary)">${file.content || '（空文件）'}</div>`;
    }

    html += '</div></div>';

    if (typeof AppController !== 'undefined') {
      AppController.showAppContent('explorer', html);
    }
  }

  function findFileById(id, obj) {
    obj = obj || fileSystem;
    if (obj.id === id) return obj;
    if (obj.children) {
      for (const child of Object.values(obj.children)) {
        const found = findFileById(id, child);
        if (found) return found;
      }
    }
    return null;
  }

  function getFileIcon(type) {
    const icons = {
      'txt': '📄',
      'pdf': '📕',
      'jpg': '🖼️',
      'png': '🖼️',
      'doc': '📝',
      'folder': '📁',
    };
    return icons[type] || '📄';
  }

  function showLocked() {
    ClueTracker.showNotification('🔒 需要找到对应线索才能访问此文件');
  }

  return { init, render, navigate, openFile, showLocked };
})();

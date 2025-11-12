export const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    const iconMap = {
      js: '🟨',
      jsx: '🔵',
      ts: '🟦',
      tsx: '🔷',
      css: '🎨',
      json: '📄',
      md: '📝',
      png: '🖼️',
      jpg: '🖼️',
      jpeg: '🖼️',
      ico: '🔸'
    };
    return iconMap[ext] || '📄';
  };
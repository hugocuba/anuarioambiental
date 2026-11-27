(() => {
  const urlPattern = /https?:\/\/[^\s<>"']+/g;

  document.querySelectorAll('[data-linkify] li').forEach((item) => {
    const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
      if (current.nodeValue && current.nodeValue.includes('http')) {
        textNodes.push(current);
      }
    }

    textNodes.forEach((node) => {
      const text = node.nodeValue;
      urlPattern.lastIndex = 0;
      let match;
      let lastIndex = 0;
      const frag = document.createDocumentFragment();
      let changed = false;

      while ((match = urlPattern.exec(text)) !== null) {
        let rawUrl = match[0];
        let trailing = '';
        while (/[.,;:)]$/.test(rawUrl)) {
          if (rawUrl.endsWith(')')) {
            const opens = (rawUrl.match(/\(/g) || []).length;
            const closes = (rawUrl.match(/\)/g) || []).length;
            if (closes <= opens) break;
          }
          trailing = rawUrl.slice(-1) + trailing;
          rawUrl = rawUrl.slice(0, -1);
        }

        if (match.index > lastIndex) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }

        const link = document.createElement('a');
        link.href = rawUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = rawUrl;
        frag.appendChild(link);

        if (trailing) {
          frag.appendChild(document.createTextNode(trailing));
        }

        lastIndex = match.index + match[0].length;
        changed = true;
      }

      if (changed) {
        if (lastIndex < text.length) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        node.parentNode.replaceChild(frag, node);
      }
    });
  });

  const copyBtn = document.querySelector('[data-copy-citation]');
  const citationEl = document.getElementById('citation-text');
  const statusEl = document.querySelector('[data-copy-status]');
  if (copyBtn && citationEl) {
    const defaultLabel = copyBtn.textContent.trim();
    let timerId;

    const resetAfterDelay = () => {
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        copyBtn.textContent = defaultLabel;
        if (statusEl) statusEl.textContent = '';
      }, 2200);
    };

    const showCopied = () => {
      copyBtn.textContent = 'Referência copiada';
      if (statusEl) {
        statusEl.textContent = 'Referência copiada para a área de transferência.';
      }
      resetAfterDelay();
    };

    const showManualCopy = () => {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(citationEl);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      copyBtn.textContent = 'Selecione e copie manualmente';
      if (statusEl) {
        statusEl.textContent = 'Selecione e copie manualmente.';
      }
      resetAfterDelay();
    };

    const fallbackCopy = (value) => {
      const helper = document.createElement('textarea');
      helper.value = value;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(helper);
      }
      return copied;
    };

    copyBtn.addEventListener('click', () => {
      const value = citationEl.textContent.trim();
      if (!value) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(showCopied).catch(() => {
          if (fallbackCopy(value)) showCopied();
          else showManualCopy();
        });
        return;
      }

      if (fallbackCopy(value)) showCopied();
      else showManualCopy();
    });
  }
})();

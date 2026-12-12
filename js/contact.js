(() => {
  const trigger = document.querySelector('.wechat-trigger');
  const dialog = document.querySelector('#wechat-contact');
  const closeBtn = dialog.querySelector('.contact-close');
  const id = document.querySelector('#wechat-id');
  const copy = document.querySelector('#copy-wechat');
  const copyIcon = copy.querySelector('i');
  const copyLabel = copy.querySelector('span');
  const status = document.querySelector('#wechat-status');

  const resetCopyState = () => {
    status.textContent = '';
    delete status.dataset.state;
    delete copy.dataset.copied;
    copyIcon.className = 'fa-regular fa-copy';
    copyLabel.textContent = 'Copy ID';
  };

  trigger.addEventListener('click', () => {
    resetCopyState();
    dialog.showModal();
    id.focus();
    id.select();
  });

  closeBtn.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => trigger.focus());

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusables = [...dialog.querySelectorAll('button, input')];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  copy.addEventListener('click', async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(id.value);
      copied = true;
    } catch {
      // Older browsers and denied clipboard permissions can still allow copying
      // a selected field during a user gesture.
      id.focus();
      id.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
    }

    if (copied) {
      status.dataset.state = 'success';
      status.textContent = 'WeChat ID copied.';
      copy.dataset.copied = 'true';
      copyIcon.className = 'fa-solid fa-check';
      copyLabel.textContent = 'Copied';
      if (dialog.open) copy.focus();
    } else {
      status.dataset.state = 'error';
      delete copy.dataset.copied;
      copyIcon.className = 'fa-regular fa-copy';
      copyLabel.textContent = 'Copy ID';
      status.textContent = 'Could not copy automatically. Select the ID and copy it manually.';
      if (dialog.open) {
        id.focus();
        id.select();
      }
    }
  });
})();

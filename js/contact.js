(() => {
  const trigger = document.querySelector('.wechat-trigger');
  const dialog = document.querySelector('#wechat-contact');
  const id = document.querySelector('#wechat-id');
  const copy = document.querySelector('#copy-wechat');
  const status = document.querySelector('#wechat-status');

  trigger.addEventListener('click', () => {
    status.textContent = '';
    dialog.showModal();
    id.select();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const last = dialog.querySelector('button[type="submit"]');
    if (event.shiftKey && document.activeElement === id) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      id.focus();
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
      status.textContent = 'WeChat ID copied.';
      if (dialog.open) copy.focus();
    } else {
      status.textContent = 'Could not copy automatically. Select the ID and copy it manually.';
      if (dialog.open) {
        id.focus();
        id.select();
      }
    }
  });
})();

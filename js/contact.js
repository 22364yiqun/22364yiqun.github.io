(() => {
  const initContactDialog = ({
    triggerSelector,
    dialogSelector,
    valueSelector,
    copySelector,
    statusSelector,
    copyLabelText,
    copiedMessage,
    errorMessage,
  }) => {
    const trigger = document.querySelector(triggerSelector);
    const dialog = document.querySelector(dialogSelector);
    if (!trigger || !dialog) return;

    const closeBtn = dialog.querySelector('.contact-close');
    const field = dialog.querySelector(valueSelector);
    const copy = dialog.querySelector(copySelector);
    const copyIcon = copy.querySelector('i');
    const copyLabel = copy.querySelector('span');
    const status = dialog.querySelector(statusSelector);

    const resetCopyState = () => {
      status.textContent = '';
      delete status.dataset.state;
      delete copy.dataset.copied;
      copyIcon.className = 'fa-regular fa-copy';
      copyLabel.textContent = copyLabelText;
    };

    trigger.addEventListener('click', () => {
      resetCopyState();
      dialog.showModal();
      field.focus();
      field.select();
    });

    closeBtn.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => trigger.focus());

    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusables = [...dialog.querySelectorAll('button, input, a[href]')];
      if (!focusables.length) return;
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
        await navigator.clipboard.writeText(field.value);
        copied = true;
      } catch {
        // Older browsers and denied clipboard permissions can still allow copying
        // a selected field during a user gesture.
        field.focus();
        field.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
      }

      if (copied) {
        status.dataset.state = 'success';
        status.textContent = copiedMessage;
        copy.dataset.copied = 'true';
        copyIcon.className = 'fa-solid fa-check';
        copyLabel.textContent = 'Copied';
        if (dialog.open) copy.focus();
      } else {
        status.dataset.state = 'error';
        delete copy.dataset.copied;
        copyIcon.className = 'fa-regular fa-copy';
        copyLabel.textContent = copyLabelText;
        status.textContent = errorMessage;
        if (dialog.open) {
          field.focus();
          field.select();
        }
      }
    });
  };

  initContactDialog({
    triggerSelector: '.wechat-trigger',
    dialogSelector: '#wechat-contact',
    valueSelector: '#wechat-id',
    copySelector: '#copy-wechat',
    statusSelector: '#wechat-status',
    copyLabelText: 'Copy ID',
    copiedMessage: 'WeChat ID copied.',
    errorMessage: 'Could not copy automatically. Select the ID and copy it manually.',
  });

  initContactDialog({
    triggerSelector: '.email-trigger',
    dialogSelector: '#email-contact',
    valueSelector: '#email-address',
    copySelector: '#copy-email',
    statusSelector: '#email-status',
    copyLabelText: 'Copy Email',
    copiedMessage: 'Email address copied.',
    errorMessage: 'Could not copy automatically. Select the email address and copy it manually.',
  });
})();

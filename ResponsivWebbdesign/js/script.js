const copyButton = document.querySelector('[data-js-action="copy-email"]');
const copyStatus = document.querySelector('[data-js-target="copy-status"]');

function handleCopyEmail() {
  const email = copyButton.dataset.email;
  // Vi lägger till själva ctrl c grejerna här sen
}

copyButton?.addEventListener('click', handleCopyEmail);
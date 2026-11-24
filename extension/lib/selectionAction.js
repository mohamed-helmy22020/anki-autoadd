export function createSelectionAction(rect, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Anki Autoadd');
  button.title = 'Anki Autoadd';
  button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="20" height="20" aria-hidden="true"><defs><linearGradient id="anki-autoadd-selection-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#3730a3"/></linearGradient></defs><rect width="96" height="96" rx="24" fill="url(#anki-autoadd-selection-gradient)"/><text x="48" y="67" text-anchor="middle" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#fff">A</text><circle cx="75" cy="21" r="12" fill="#fff"/><path d="M75 15v12M69 21h12" stroke="#3730a3" stroke-width="3" stroke-linecap="round"/></svg>';
  button.style.position = 'fixed';
  button.style.zIndex = '2147483647';
  button.style.left = `${Math.min(window.innerWidth - 28, Math.max(8, rect.right + 4))}px`;
  button.style.top = `${Math.max(8, rect.top)}px`;
  button.style.width = '24px';
  button.style.height = '24px';
  button.style.padding = '0';
  button.style.border = 'none';
  button.style.borderRadius = '4px';
  button.style.background = 'transparent';
  button.style.boxShadow = 'none';
  button.style.cursor = 'pointer';
  button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    onClick();
  });
  return button;
}

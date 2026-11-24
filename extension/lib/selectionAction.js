export function createSelectionAction(rect, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Aa';
  button.style.position = 'fixed';
  button.style.zIndex = '2147483647';
  button.style.left = `${Math.min(window.innerWidth - 28, Math.max(8, rect.right + 4))}px`;
  button.style.top = `${Math.max(8, rect.top)}px`;
  button.style.width = '24px';
  button.style.height = '24px';
  button.style.border = '1px solid #ccc';
  button.style.borderRadius = '4px';
  button.style.background = '#fff';
  button.style.cursor = 'pointer';
  button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    onClick();
  });
  return button;
}

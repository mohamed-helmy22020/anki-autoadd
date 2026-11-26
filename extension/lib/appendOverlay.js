export function appendOverlay(element) {
  const parent = document.querySelector('.vpe-stage') || document.body;
  element.style.setProperty('display', 'block', 'important');
  parent.appendChild(element);
}

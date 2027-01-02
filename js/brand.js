// The Brand Kit: copies a color, an address or the sentence for AI agents.
// On a draft the addresses lead to the draft, not to the real website.
(() => {
  for (const el of document.querySelectorAll('[data-here]')) el.textContent = el.textContent.replace(/https:\/\/www\.blink\.sv(?=\/brand)/g, location.origin);
  for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', () => {
    const word = b.querySelector('small') ?? b.querySelector('span') ?? b, was = word.textContent;
    if (was === b.dataset.done) return;
    navigator.clipboard.writeText(b.dataset.copy || b.parentElement.querySelector('[data-here]').textContent).then(() => {
      word.textContent = b.dataset.done;
      setTimeout(() => { word.textContent = was; }, 1400);
    }).catch(() => getSelection().selectAllChildren(b.parentElement.querySelector('[data-here]') ?? b));
  });
})();

// Before the page is drawn: who plays in its first two pictures (src/lib/casting.ts)? Their players are all in the page,
// the number on <html> shows one of them. 0 to 9: a honey badger in the first picture, a neighbor in the second one;
// 10 to 19: the other way round. They take turns, one after the other, so that every page opens differently from the last one.
(() => {
  let n = Math.floor(Math.random() * 20);
  try {
    const last = parseInt(localStorage.getItem('turn'), 10);
    if (last >= 0 && last < 20) n = last < 10 ? last + 10 : (last - 9) % 10; // 3, 13, 4, 14, 5 …
    localStorage.setItem('turn', n);
    localStorage.removeItem('cast'); localStorage.removeItem('cast-before');
  } catch {}
  document.documentElement.dataset.cast = n;
})();

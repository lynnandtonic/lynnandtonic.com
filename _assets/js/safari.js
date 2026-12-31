// I have exhausted all my energy trying to figure out this horizontal scroll problem, so doing this to save my sanity
// Mea culpa

const isSafari = /^((?!chrome|android|crios|fxios|edgios).)*safari/i.test(navigator.userAgent);

if (isSafari) {
  const main = document.querySelector('main');

  if (main) {
    let startX = 0;
    let startY = 0;

    // Reset main’s horizontal scroll position
    main.addEventListener('scroll', () => {
      if (main.scrollLeft !== 0) {
        main.scrollLeft = 0;
      }
    }, { passive: true });
  }
}

var body = document.body;
var root = document.getElementsByTagName( 'html' )[0];

body.classList.remove('no-js');

// adjust width if user has scrolling always on
var main = document.getElementsByTagName( 'main' )[0];
const gutterWidth = main.offsetWidth - main.clientWidth;

if (gutterWidth > 0) {
  main.classList.add('has-scrollbar-gutter');
  main.style.setProperty('--gutter-w', gutterWidth + 'px');
}

const printBtn = document.getElementById('printBtn');

if (printBtn) {
  printBtn.addEventListener('click', () => {
    window.print();
  });
} else {
}

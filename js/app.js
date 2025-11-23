// =========================
//  PILDIRAAMI VAHETUS
// =========================

const frameImage = document.querySelector('#frame');
const images = ['1.webp', '2.webp', '3.webp', '4.webp', '5.webp', '6.webp'];
let currentImageIndex = 0;

if (frameImage) {
  frameImage.addEventListener('click', () => {
    currentImageIndex++;
    if (currentImageIndex >= images.length) {
      currentImageIndex = 0;
    }
    frameImage.src = 'images/' + images[currentImageIndex];
  });
}

// =========================
//  HAMBURGER-MENÜÜ
// =========================

const hamburger = document.querySelector('.hamburger');
const menuPanel = document.querySelector('.menu-panel');

if (hamburger && menuPanel) {

  // Ava/sulge menüü hamburgerile vajutades
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();                 // et klik ei läheks dokumendile
    menuPanel.classList.toggle('active');
  });

  // Klikk väljaspool menüüd → peidame
  document.addEventListener('click', (e) => {
    const clickOnMenu = menuPanel.contains(e.target);
    const clickOnHamburger = hamburger.contains(e.target);

    if (!clickOnMenu && !clickOnHamburger) {
      menuPanel.classList.remove('active');
    }
  });
}

// Kontroll, et skript üldse jookseb
console.log('app.js loaded');










const shareBtn = document.querySelector('.share');
const shareMenu = document.querySelector('.share-link');

shareBtn.addEventListener('click', () => {
  shareMenu.classList.toggle('active');
});

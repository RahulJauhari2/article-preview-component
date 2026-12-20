const shareBtn = document.querySelector('.share');
const shareMenu = document.querySelector('.share-link');

shareBtn.addEventListener('click', () => {
    const isOpen = shareMenu.classList.toggle('active');
    shareBtn.setAttribute("aria-expanded", isOpen);
});

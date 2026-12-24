const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');

iconButtonArray.forEach((iconButton, index) => {
  const heart = likeHeartArray[index];
  const textButton = likeButtonArray[index];
  const buttonText = textButton.querySelector('.button__text');
  let textTimer;

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));

    clearTimeout(textTimer);
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
    textTimer = setTimeout(() => {
      buttonText.textContent = isLiked ? 'Unlike' : 'Like';
    }, delay);
  }

  iconButton.addEventListener('click', toggleLike);
  textButton.addEventListener('click', toggleLike);
});

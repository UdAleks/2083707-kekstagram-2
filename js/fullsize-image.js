import { isEscapeKey } from './util.js';
import { renderComments } from './comments-render.js';

const bigPicture = document.querySelector('.big-picture');
const picture = bigPicture.querySelector('img');
const likes = bigPicture.querySelector('.likes-count');
const shownComments = bigPicture.querySelector('.social__comment-shown-count');
const totalComments = bigPicture.querySelector('.social__comment-total-count');
const pictureDescription = bigPicture.querySelector('.social__caption');
const commentsCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const body = document.body;
// const pictures = document.querySelector('.pictures');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

// pictures.addEventListener('click', (evt) => {
//   const link = evt.target.closest('a');
//   evt.preventDefault();
//   bigPicture.classList.remove('hidden');
//   commentsCount.classList.add('hidden');
//   commentsLoader.classList.add('hidden');
//   body.classList.add('modal-open');
//   const linkImage = link.querySelector('.picture__img');
//   picture.src = linkImage.src;
//   picture.alt = linkImage.alt;
//   pictureDescription.textContent = linkImage.alt;


// });

// const openFullsize = ({ url, description }) => {
//   bigPicture.classList.remove('hidden');
//   body.classList.add('modal-open');
//   commentsCount.classList.add('hidden');
//   commentsLoader.classList.add('hidden');
//   picture.src = url;
//   picture.alt = description;
//   pictureDescription.textContent = description;

// };

const openFullsize = (photo) => {
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');
  commentsCount.classList.add('hidden');
  commentsLoader.classList.add('hidden');
  picture.src = photo.url;
  picture.alt = photo.description;
  pictureDescription.textContent = photo.description;
  likes.textContent = photo.likes;
  shownComments.textContent = photo.comments.length;
  totalComments.textContent = photo.comments.length;
  renderComments(photo.comments);
};

// Закрытие окна по нажатию на электронную кнопку
closeButton.addEventListener('click', () => {
  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
});


//Закрытие окна по нажатию ESC
document.addEventListener('keydown', (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    bigPicture.classList.add('hidden');
    body.classList.remove('modal-open');
  }
});

export { openFullsize };

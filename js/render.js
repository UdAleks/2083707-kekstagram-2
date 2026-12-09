import { openFullsize } from './fullsize-image.js';

const pictures = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content;
const createPicture = pictureTemplate.querySelector('.picture');
const fragment = document.createDocumentFragment();

const render = (photos) => {
  photos.forEach((photo) => {
    const newPicture = createPicture.cloneNode(true);
    const pictureData = newPicture.querySelector('.picture__img');
    pictureData.src = photo.url;
    pictureData.alt = photo.description;
    newPicture.querySelector('.picture__comments').textContent = photo.comments.length;
    newPicture.querySelector('.picture__likes').textContent = photo.likes;

    newPicture.addEventListener('click', () => {
      openFullsize(photo);
    });
    fragment.appendChild(newPicture);
  });


  pictures.appendChild(fragment);
};

export { render };

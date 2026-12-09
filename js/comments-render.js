const socialComments = document.querySelector('.social__comments');

const createComment = (photo) => {
  const comment = document.createElement('li');
  comment.classList.add('social__comment');

  const img = document.createElement('img');
  img.width = 35;
  img.height = 35;
  img.src = photo.avatar;
  img.alt = photo.name;
  img.classList.add('social__picture');

  const message = document.createElement('p');
  message.classList.add('social__text');
  message.textContent = photo.message;

  comment.append(img, message);

  return comment;
};

const renderComments = (comments) => {
  socialComments.innerHTML = '';
  const fragment = document.createDocumentFragment();

  comments.forEach((comment) => {
    fragment.append(createComment(comment));
  });

  socialComments.append(fragment);
};

export { renderComments };

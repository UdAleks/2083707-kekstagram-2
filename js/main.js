import { createPhotos } from './data.js';
import { render } from './render.js';
//
//
//Поправить импорт при сдаче задания
//
import './fullsize-image.js';
//
//
//
//

const photos = createPhotos(); // eslint-disable-line
render(photos);

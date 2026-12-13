import { createPhotos } from './data.js';
import { render } from './render.js';
import './form.js'; //по готовности поправить на экспортированную функцию?

const photos = createPhotos();
render(photos);

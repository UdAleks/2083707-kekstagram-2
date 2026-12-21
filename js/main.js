// import { createPhotos } from './data.js';
import { render } from './render.js';
import { uploadValidForm } from './form.js';
import { getData, sendData } from './api.js';

getData(render);

// const photos = createPhotos();
// render(photos);
uploadValidForm();
sendData();

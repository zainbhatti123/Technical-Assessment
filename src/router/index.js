import { createMemoryHistory, createRouter } from 'vue-router';
import routes from './routes';

export default createRouter({
  history: createMemoryHistory(),
  base: '/',
  routes,
});

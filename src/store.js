import services from './services';
import { createStore } from 'vuex';

export default createStore({
  actions: {
    async fetchUsers(_, search) {
      const response = await services.fetchUsers(search);
      return response;
    },
  },
});

<template>
  <!-- implement router link -->
  <input v-model="search" class="input" @input="handleDebounce" />
  <div style="text-align: left" v-if="isLoading">
    <img src="./assets/Loading_icon.gif" class="loading-img" />
  </div>
  <div style="margin-top: 15px" v-else-if="usersList.length && !isLoading">
    <UsersList :usersList="usersList" />
  </div>
  <span
    style="margin-top: 20px; color: red; display: block"
    v-else-if="isApiCalled && !usersList.length"
  >
    Users not found
  </span>
</template>

<script>
import UsersList from './views/UsersList.vue';
export default {
  name: 'App',
  components: {
    UsersList,
  },
  data() {
    return {
      search: '',
      usersList: [],
      isLoading: false,
      isApiCalled: false,
      debounceTimeout: null,
    };
  },
  methods: {
    debounce(func, delay) {
      clearTimeout(this.debounceTimeout);
      this.debounceTimeout = setTimeout(func, delay);
    },
    handleDebounce() {
      this.debounce(() => {
        if (this.search) {
          this.handleSearch();
        } else {
          this.isApiCalled = false;
          this.usersList = [];
        }
      }, 500);
    },
    async handleSearch() {
      try {
        this.isApiCalled = true;
        this.isLoading = true;
        const response = await this.$store.dispatch('fetchUsers', this.search);
        this.usersList = response.items || [];
      } catch (error) {
        console.log(error, 'error');
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>

<style scoped>
.input {
  padding: 6px 10px;
}
.loading-img {
  max-width: 200px;
  height: auto;
}
</style>

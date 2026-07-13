<template>
  <div>
    <div class="user-list" v-for="(user, index) in usersList" :key="index">
      <img :src="user.avatar_url" class="user-img" />
      <h4>{{ user.login }}</h4>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UsersList',
  props: {
    usersList: {
      type: Array,
      default: () => [],
    },
  },
};
</script>

<style scoped>
.user-list {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 20px;
}
.user-img {
    height: 60px;
    width: 60px;
    border-radius: 50%;
}
</style>

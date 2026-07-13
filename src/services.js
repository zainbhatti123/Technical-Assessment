export default {
async fetchUsers(search) {
    const response = await fetch(`https://api.github.com/search/users?q=${search}`);
    const result = await response.json();
    return result;
  },
};

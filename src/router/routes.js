export default [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home/MainPage.vue'),
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About/AboutUs.vue'),
  },
];

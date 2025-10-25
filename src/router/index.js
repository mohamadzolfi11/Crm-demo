import { createWebHistory, createRouter } from "vue-router";

const routes = [
  {
    path: "/",
    name: "index",
    component: () => import('@/pages/index.vue'),
  },
  {
    path: "/explore-property",
    name: "explore-property",
    component: () => import('@/pages/explore-property.vue'),
  },
  {
    path: "/favorite-property",
    name: "favorite-property",
    component: () => import('@/pages/favorite-property.vue'),
  },
  {
    path: "/add-property",
    name: "add-property",
    component: () => import('@/pages/add-property.vue'),
  },
  {
    path: "/property-detail",
    name: "property-details",
    component: () => import('@/pages/property-detail.vue'),
  },
  {
    path: "/property-detail/:id",
    name: "property-detail",
    component: () => import('@/pages/property-detail.vue'),
  },
  {
    path: "/chat",
    name: "chat",
    component: () => import('@/pages/chat.vue'),
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import('@/pages/user-profile/profile.vue'),
  },
  {
    path: "/profile-setting",
    name: "profile-setting",
    component: () => import('@/pages/user-profile/profile-setting.vue'),
  },
  {
    path: "/blog",
    name: "blog",
    component: () => import('@/pages/blog/blog.vue'),
  },
  {
    path: "/blog-detail",
    name: "blog-details",
    component: () => import('@/pages/blog/blog-detail.vue'),
  },
  {
    path: "/blog-detail/:id",
    name: "blog-detail",
    component: () => import('@/pages/blog/blog-detail.vue'),
  },
  {
    path: "/starter",
    name: "starter",
    component: () => import('@/pages/pages/starter.vue'),
  },
  {
    path: "/faqs",
    name: "faqs",
    component: () => import('@/pages/pages/faqs.vue'),
  },
  {
    path: "/pricing",
    name: "pricing",
    component: () => import('@/pages/pages/pricing.vue'),
  },
  {
    path: "/review",
    name: "review",
    component: () => import('@/pages/pages/review.vue'),
  },
  {
    path: "/privacy",
    name: "privacy",
    component: () => import('@/pages/pages/privacy.vue'),
  },
  {
    path: "/terms",
    name: "terms",
    component: () => import('@/pages/pages/terms.vue'),
  },
  {
    path: "/login",
    name: "login",
    component: () => import('@/pages/auth-pages/login.vue'),
  },
  {
    path: "/signup",
    name: "signup",
    component: () => import('@/pages/auth-pages/signup.vue'),
  },
  {
    path: "/signup-success",
    name: "signup-success",
    component: () => import('@/pages/auth-pages/signup-success.vue'),
  },
  {
    path: "/reset-password",
    name: "reset-password",
    component: () => import('@/pages/auth-pages/reset-password.vue'),
  },
  {
    path: "/lock-screen",
    name: "lock-screen",
    component: () => import('@/pages/auth-pages/lock-screen.vue'),
  },
  {
    path: "/comingsoon",
    name: "comingsoon",
    component: () => import('@/pages/miscellaneous/comingsoon.vue'),
  },
  {
    path: "/maintenance",
    name: "maintenance",
    component: () => import('@/pages/miscellaneous/maintenance.vue'),
  },
  {
    path: "/thankyou",
    name: "thankyou",
    component: () => import('@/pages/miscellaneous/thankyou.vue'),
  },
  {
    path: "/:error(.*)",
    name: "error",
    component: () => import('@/pages/miscellaneous/error.vue'),
  },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
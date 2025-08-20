import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import TodosPage from "../pages/TodosPage.vue";
import AboutPage from "../pages/AboutPage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/todos", component: TodosPage },
  { path: "/about", component: AboutPage },
  { path: "/:pathMatch(.*)*", component: { template: '<div class="container"><h1>404</h1><a href="/">Voltar</a></div>' } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;

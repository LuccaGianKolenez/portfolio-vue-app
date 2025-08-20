import { createApp } from "vue";
import { createPinia } from "pinia";
import { VueQueryPlugin, QueryClient } from "@tanstack/vue-query";
import { VueQueryDevtools } from "@tanstack/vue-query-devtools";
import router from "./routes";
import App from "./App.vue";
import "./styles.css";

const app = createApp(App);
const pinia = createPinia();
const queryClient = new QueryClient();

app.use(pinia);
app.use(router);
app.use(VueQueryPlugin, { queryClient });

if (import.meta.env.VITE_RQ_DEVTOOLS === "true") {
  app.use(VueQueryDevtools, { initialIsOpen: false });
}

app.mount("#app");

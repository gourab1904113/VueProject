import Vue from "vue";
import App from "./App.vue";
import axios from "axios";
import VueAxios from "vue-axios";
import Vuex from "vuex";
import VueRouter from "vue-router";
import { store } from "./store/store";
import Routes from "./routes";

Vue.use(VueRouter);
Vue.use(VueAxios, axios);
Vue.use(Vuex);

const router = new VueRouter({
  routes: Routes,
  mode: 'history'
});
new Vue({
  store: store,
  render: (h) => h(App),
  router: router,
}).$mount("#app");

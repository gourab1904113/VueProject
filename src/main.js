import Vue from "vue";
import App from "./App.vue";
import axios from "axios";
import VueAxios from "vue-axios";
import Vuex from "vuex";
import VueRouter from "vue-router";
import { store } from "./store/store";
import Routes from "./routes";
import VueSweetalert2 from 'vue-sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

Vue.use(VueSweetalert2)
Vue.use(VueRouter);
// Vue.use(VueAxios, axios);
Vue.use(Vuex);


const router = new VueRouter({
  routes: Routes,
  mode: 'history'
});

export const bus = new Vue();
new Vue({
  store: store,
  render: (h) => h(App),
  router: router,
}).$mount("#app");

import Vuex from "vuex";
import Vue from "vue";
import axios from "axios";
Vue.use(Vuex);

export const store = new Vuex.Store({
  state: {
    products: [
      {
        name: "grourab",
        price: 12,
      },
    ],
    jokes: [],
    editing: false,
    editingIndex: 0,
    setUp: "",
    punchLine: "",
    adding: false,
    newSetUp: "",
    newPunchLine: "",
  },
  getters: {
    // saleProducts: (state) => {
    //   var saleProducts = state.products.map((product) => {
    //     return {
    //       name: product.name,
    //       price: product.price / 2,
    //     };
    //   });
    //   return saleProducts;
    // },
  },
  mutations: {
    // reducePrice: (state, payload) => {
    //   state.products.forEach((product) => {
    //     product.price -= payload;
    //   });
    // },
    addJoke: (state, payload) => {
      state.jokes.push(payload);
    },
    editJoke: (state, index) => {
      state.editing = true;
      state.editingIndex = index;
      state.setUp = state.jokes[index].setup;
      state.punchLine = state.jokes[index].punchline;
    },
    saveData: (state) => {
      state.jokes[state.editingIndex] = {
        punchline: state.punchLine,
        setup: state.setUp,
      };
      state.editing = false;
      state.setUp = "";
      state.punchLine = "";
    },
    cancel: (state) => {
      state.setUp = "";
      state.punchLine = "";
      state.editing = false;
    },
    addNewJoke: (state) => {
      state.adding = true;
      state.newSetUp = "";
      state.newPunchLine = "";
    },
    saveJoke: (state) => {
      state.adding = false;
      state.jokes.push({
        punchline: state.newPunchLine,
        setup: state.newSetUp,
      });
    },
    newFunction: (state, value) => {
      state.setUp = value;
    },
    deleteJoke: (state, index) => {
      state.jokes.splice(index, 1);
    },
    updateSetUp:(state, value)=>{
        state.newSetUp= value;
    },
    updateNewPunchLine:(state, value)=>{
        state.newPunchLine= value;
    },
    updatePunchLine:(state,value)=>{
        state.punchLine = value;
    }
  },
  actions: {
    // reducePrice: (context, payload) => {
    //   setTimeout(function () {
    //     context.commit("reducePrice", payload);
    //   }, 2);
    // },
    addJoke: (context) => {
      axios
        .get("https://official-joke-api.appspot.com/random_joke")
        .then((response) => {
          context.commit("addJoke", response.data);
        })
        .catch((error) => alert("Failed to fetch joke."));
    },
    editJoke: (context, index) => {
      context.commit("editJoke", index);
    },
    saveData: (context) => {
      context.commit("saveData");
    },
    cancel: (context) => {
      context.commit("cancel");
    },
    addNewJoke: (context) => {
      context.commit("addNewJoke");
    },
    saveJoke: (context) => {
      context.commit("saveJoke");
    },
    newFunction: (context, value) => {
      context.commit("newFunction", value);
    },
    deleteJoke: (context, index) => {
      context.commit("deleteJoke", index);
    },
  },
});

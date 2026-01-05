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
    isDisable: false,
    isActive: false,
    editedStatus: false,
    errors: [],
    editingErrors: [],
    changeRoute: false,
    editingJokeId: 0,
    selectedStatus: "all",
    newImage: null,
    newEditedImage: null,
    paginatedLinks: "",
    currentPage: 1,
    page: {
      all: 1,
      active: 1,
      inactive: 1,
    },
    lastPage: 1,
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
    addJoke: (state, payload) => {
      state.jokes.push(payload);
    },
    editJoke: (state, index) => {
      state.editing = true;
      state.editingIndex = index;
      state.setUp = state.jokes[index].setup;
      state.punchLine = state.jokes[index].punchline;
      state.editedStatus = state.jokes[index].status;
      state.editingJokeId = state.jokes[index].id;
    },
    saveEditedJoke: (state) => {
      state.jokes[state.editingIndex] = {
        punchline: state.punchLine,
        setup: state.setUp,
        status: state.editedStatus ? 1 : 0,
        id: state.editingJokeId,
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
    saveJoke: (state, value) => {
      state.jokes.push(value);
      state.adding = false;
      state.isActive = false;
      state.changeRoute = true;
      state.errors = [];
    },
    newFunction: (state, value) => {
      state.setUp = value;
    },
    deleteJoke: (state, index) => {
      state.jokes.splice(index, 1);
    },
    updateSetUp: (state, value) => {
      state.newSetUp = value;
    },
    updateNewPunchLine: (state, value) => {
      state.newPunchLine = value;
    },
    updateImage: (state, value) => {
      state.newImage = value;
    },
    updateEditedPunchLine: (state, value) => {
      state.punchLine = value;
    },

    updateEditedSetUp: (state, value) => {
      state.setUp = value;
    },
    makeDisable: (state) => {
      state.isDisable = true;
    },
    makeVisible: (state) => {
      state.isDisable = false;
    },
    updateStatus: (state, value) => {
      state.isActive = value;
    },
    addErrorMessage: (state, value) => {
      state.errors.push(value);
    },

    addEditingErrorMessage: (state, value) => {
      state.editingErrors.push(value);
    },
    updateChangeRoute: (state, value) => {
      state.changeRoute = value;
    },
    clearErrors: (state) => {
      state.errors = [];
    },
    clearEditingErrors: (state) => {
      state.editingErrors = [];
    },
    updateEditedStatus: (state, value) => {
      state.editedStatus = value;
    },
    updateEditedImage: (state, value) => {
      state.newEditedImage = value;
    },
    saveAllJokes: (state, value) => {
      state.jokes = [];
      value.data.forEach((joke) => {
        const data = {
          id: joke.id,
          setup: joke.setup,
          status: joke.status,
          punchline: joke.punchline,
          images: joke.images,
        };
        state.jokes.push(data);
      });
    },

    saveEditingJoke: (state, value) => {
      state.setUp = value.setup;
      state.punchLine = value.punchline;
      state.editedStatus = value.status;
    },

    updateSelectedStatus: (state, value) => {
      state.selectedStatus = value;
    },

    savePaginatedLink: (state, value) => {
      state.paginatedLinks = value.links;
    },
    updateCurrentPage: (state, value) => {
      state.currentPage = value.page;
      state.page[value.status] = value.page;
    },
    updateLastPage: (state, value) => {
      state.lastPage = value;
    },
  },
  actions: {
    async addJoke(context) {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/jokes/random"
        );
      } catch (error) {
        alert("Failed to fetch Random joke.");
      }
    },
    editJoke: (context, id) => {
      context.commit("editJoke", id);
    },
    async saveEditedJoke(context, payload) {
      try {
        const form = new FormData();
        form.append("setup", payload.setup);
        form.append("punchline", payload.punchline);
        form.append("is_active", payload.isActive);
        if (payload.images) {
          form.append("images", payload.images);
        }
        form.append("_method", "PUT");
        await axios.post("http://127.0.0.1:8000/api/jokes/" + payload.id, form);
      } catch (error) {
        if (error.response) {
          for (const x in error.response.data.errors) {
            context.commit(
              "addEditingErrorMessage",
              error.response.data.errors[x]
            );
          }
        }
      }
    },
    cancel: (context) => {
      context.commit("cancel");
    },
    addNewJoke: (context) => {
      context.commit("addNewJoke");
    },
    async saveJoke(context, payload) {
      try {
        const form = new FormData();
        form.append("setup", payload.setup);
        form.append("punchline", payload.punchline);
        form.append("is_active", payload.isActive);
        if (payload.images) {
          form.append("images", payload.images);
        }
        await axios.post(
          "http://127.0.0.1:8000/api/jokes",
          form
        );
        this.$store.commit("updateImage", null);
      } catch (error) {
        if (error.response) {
          for (const x in error.response.data.errors) {
            context.commit("addErrorMessage", error.response.data.errors[x]);
          }
        }
      }
    },

    async getAllJokes(context, payload) {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/jokes", {
          params: {
            status: payload.status,
            page: payload.page,
          },
        });
        await context.commit("saveAllJokes", response.data);
        await context.commit("savePaginatedLink", response.data);
        payload.page = response.data.meta.current_page;
        await context.commit("updateCurrentPage", payload);
        await context.commit("updateLastPage", response.data.meta.last_page);
      } catch (error) {
        if (error.response) {
          for (const x in error.response.data.errors) {
            context.commit("addErrorMessage", error.response.data.errors[x]);
          }
        }
      }
    },
    async getEditingJoke(context, id) {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/jokes/" + id
        );
        context.commit("saveEditingJoke", response.data.data);
      } catch (error) {
        if (error.response) {
          for (const x in error.response.data.errors) {
            context.commit("addErrorMessage", error.response.data.errors[x]);
          }
        }
      }
    },
    newFunction: (context, value) => {
      context.commit("newFunction", value);
    },
    async deleteJoke(context, id) {
      try {
        await axios.delete("http://127.0.0.1:8000/api/jokes/" + id);
      } catch (error) {
        console.log(error);
      }
    },
    makeDisable: (context) => {
      context.commit("makeDisable");
    },

    updateSelectedStatus: (context, value) => {
      context.commit("updateSelectedStatus", value);
    },
  },
});

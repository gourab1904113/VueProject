<template>
  <div id="app">
    <router-view> </router-view>
  </div>
</template>

<script>
import Joke from "./components/Joke.vue";
import addNewJoke from "./components/addNewJoke.vue";
import axios from "axios";

export default {
  name: "App",
  components: {
    joke: Joke,
    "add-new-joke": addNewJoke,
  },

  computed: {

    
    selectedStatus: {
      get() {

        console.log("SELECTED STATUS");
        return this.$store.state.selectedStatus;
      }
    },
  },
  data() {
    return {
      message: "hello",
    };
  },
  updated() {
    console.log("IT IS CALLED app vue updated");
  },
};
</script>

<style scoped></style>

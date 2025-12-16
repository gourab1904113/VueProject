<template>
  <div id="app">
    <router-view>
    </router-view>
  </div>
</template>

<script>
import Joke from "./components/Joke.vue";
import addNewJoke from "./components/addNewJoke.vue";

export default {
  name: "App",
  components: {
    joke: Joke,
    "add-new-joke": addNewJoke,
  },
  data() {
    return {
      message: "hello",
    };
  },
};
</script>

<style scoped></style>

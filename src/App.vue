<template>
  <div id="app">
    <router-view>
    </router-view>

    <!-- <product-one></product-one>
    <product-two></product-two> -->
  </div>
</template>

<script>
import Joke from "./components/Joke.vue";
import addNewJoke from "./components/addNewJoke.vue";
import productOne from "./components/productOne.vue";
import productTwo from "./components/productTwo.vue";

export default {
  name: "App",
  components: {
    joke: Joke,
    "add-new-joke": addNewJoke,
    "product-one": productOne,
    "product-two": productTwo,
  },
  data() {
    return {
      message: "hello",
    };
  },
  mounted() {
    console.log("storemmm:", this.$store);
  },
};
</script>

<style scoped></style>

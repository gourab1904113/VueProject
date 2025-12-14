<template>
  <div id="app">
    <joke></joke>
    <!-- <product-one></product-one>
    <product-two></product-two> -->
  </div>
</template>

<script>
import Joke from './components/Joke.vue'
import productOne from './components/productOne.vue'
import productTwo from './components/productTwo.vue'

export default {
  name: 'App',
  components: {
    'joke': Joke,
    'product-one': productOne,
    'product-two': productTwo,

  },
  data() {
    return {
      message: 'hello'
    }
  },
  mounted() {
  console.log('storemmm:', this.$store)
}
}
</script>

<style scoped>
</style>
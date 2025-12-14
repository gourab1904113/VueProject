<template>
  <div>
    <h1>pe2</h1>

    <ul>
      <li v-for="prod in products">{{ prod.name }} {{ prod.price }}</li>
    </ul>

     <ul>
      <li v-for="prod in saleProducts">{{ prod.name }} {{ prod.price }}</li>
    </ul>

    <button v-on:click="reducePrice(4)">Reduce Price</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  computed: {
    products() {
      return this.$store.state.products;
    },
    saleProducts(){
      return this.$store.getters.saleProducts;
    }
  },
  data() {
    return {
      newPunchLine: "",
    };
  },
  methods: {

    reducePrice(amount){
       this.$store.dispatch('reducePrice',amount);
    }
  },

};
</script>

<style scoped></style>

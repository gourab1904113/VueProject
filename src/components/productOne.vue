<template>
  <div>
          <h1> peo1</h1>

          <ul>
             <li v-for="prod in products">{{ prod.name }} {{ prod.price }}</li>
          </ul>

  </div>
</template>

<script>
import axios from "axios";

export default {
  computed:{
     products(){
        return this.$store.state.products;  
     }
  },
  data() {
    return {
     
      newPunchLine: "",
    };
  },
  methods: {
  },
  mounted() {
  console.log('store:', this.$store)
}
};
</script>

<style scoped>

</style>

<template>
  <input class="inputText" type="text" :value='data' @input="updateData($event.target.value)"></input>
</template>

<script>
export default {
  props: ["data"],
  data() {
    return {};
  },
  methods:{
       updateData(text){
           this.$emit('input', text);
       }
  }
};
</script>

<style scoped>
.inputText {
  width: 500px;
  height: 20px;
  display: block;
  font-size: 15px;
  margin: 10px;
}
</style>

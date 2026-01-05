<template>
  <button
    id="largeButton"
    class="largeButton"
    @click="
      $emit('click');
      disableButton();
    "
  >
    {{ content }}
  </button>
</template>

<script>

  import {bus} from "../main";
export default {
  computed: {
  },
  props: {
      content: String
  },
  data() {
    return {};
  },
  methods:{
     disableButton(){
       if(this.content ==="Add Joke"){
           console.log("Button Disabled");
           document.getElementById("largeButton").disabled = true;
       }
       else{

       }
     
     }
  },
  mounted(){
    bus.$on('enableButton',()=>{
      console.log("Button enabled");
      document.getElementById("largeButton").disabled = false;
    })
  }
};
</script>

<style scoped>
.largeButton {
  background: rgb(248, 171, 135);
  color: rgb(0, 0, 0);
  border: 1px solid rgb(254, 249, 249);
  width: 200px;
  height: 30px;
  cursor: pointer;
  margin: 10px;
  padding: 5px;
  border-radius: 30px;
  font-weight: bold;
  font-size: 15px;
  margin-bottom: 20px;
}
</style>

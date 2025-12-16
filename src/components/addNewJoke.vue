<template>
  <div>
    <router-link to="/">Home</router-link>
    <form>
      <div>
        <label>input setup:</label>

        <custom-input class="inputText" type="text" v-model="newSetUp" />

        <label>input punchline:</label>
        <custom-input class="inputText" type="text" v-model="newPunchLine" />
      </div>

      <router-link to="/">
        <small-button class="smallButton" @click="saveJoke" content="Submit"></small-button>
      </router-link>
    </form>
  </div>
</template>

<script>
import smallButton from "./smallButton.vue";
import input from  "./input.vue";
export default {
  computed: {
    newSetUp: {
      get() {
        return this.$store.state.newSetUp;
      },
      set(value) {
        this.$store.commit("updateSetUp", value);
      },
    },
    newPunchLine: {
      get() {
        return this.$store.state.newPunchLine;
      },
      set(value) {
        this.$store.commit("updateNewPunchLine", value);
      },
    }
  },
  data() {
    return {};
  },
  components: {
    "small-button": smallButton,
    "custom-input": input,
  },
  methods: {
    saveJoke() {
      this.$store.dispatch("saveJoke");
    },
  },
};
</script>

<style scoped>
.addButton {
  background: tomato;
  color: white;
  border: 1px solid black;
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

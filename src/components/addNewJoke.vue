<template>
  <div>
    <button class="addButton" v-on:click="addNewJoke">Add new joke</button>
     <router-link to="/" v-on:click="saveData">Home</router-link>
    <form v-if="adding">
      <div>
        <label>input setup:</label>

        <input class="inputText" type="text" v-model="newSetUp" />

        <label>input punchline:</label>
        <input class="inputText" type="text" v-model="newPunchLine" />
      </div>

      <button class="smallButton" v-on:click="saveJoke">Submit</button>
    </form>
  </div>
</template>

<script>
export default {
  computed: {
    adding() {
      return this.$store.state.adding;
    },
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
    },
  },
  data() {
    return {};
  },
  methods: {
    saveJoke() {
      this.$store.dispatch("saveJoke");
    },
     addNewJoke() {
      this.$store.dispatch("addNewJoke");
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

.smallButton {
  background: green;
  color: white;
  border: 1px solid black;
  width: 70px;
  height: 25px;
  cursor: pointer;
  margin: 10px;
  padding: 2px;
  border-radius: 5px;
  font-weight: bold;
  font-size: 12px;
  margin-bottom: 20px;
}

.inputText {
  width: 500px;
  height: 20px;
  display: block;
  font-size: 15px;
  margin: 10px;
}
</style>

<template>
  <div>
    <button class="smallButton" v-on:click="editJoke">Edit Joke</button>
     <router-link to="/" v-on:click="saveData">Home</router-link>
    <form v-if="editing">
      <label>input setup:</label>

      <div>
        <input
          class="inputText"
          type="text"
          v-on:input="newFunction"
          v-bind:value="setUp"
        />
      </div>

      <label>input punchline:</label>
      <input
        class="inputText"
        type="text"
        v-model="punchLine"
        value="punchLine"
      />
      <button class="smallButton" v-on:click="saveData">save</button>
      <button class="smallButton" v-on:click="cancel">cancel</button>
    </form>
  </div>
</template>

<script>
export default {
  computed: {
    editing() {
      return this.$store.state.editing;
    },
    setUp() {
      return this.$store.state.setUp;
    },
    punchLine: {
      get() {
        return this.$store.state.punchLine;
      },
      set(value) {
        this.$store.commit("updatePunchLine", value);
      },
    },
  },
  data() {
    return {
      id: this.$route.params.id,
    };
  },
  methods: {
    editJoke() {
      this.$store.dispatch("editJoke", this.id);
    },
    newFunction(event) {
      this.$store.dispatch("newFunction", event.target.value);
    },
    saveData() {
      this.$store.dispatch("saveData");
    },
    cancel() {
      this.$store.dispatch("cancel");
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

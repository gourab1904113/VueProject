<template>
  <div>
    <h1>Jokes</h1>

    <button class="addButton" v-on:click="addJoke">Add Joke</button>
    <table style="width: 100%">
      <thead>
        <tr>
          <th>Set up</th>

          <th>Punch Line</th>

          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(joke, index) in jokes">
          <td>
            <p>{{ joke.setup }}</p>
          </td>

          <td>
            <p>{{ joke.punchline }}</p>
          </td>

          <td>
            <button class="smallButton" v-on:click="editJoke(index)">
              Edit
            </button>
            <button class="smallButton" v-on:click="deleteJoke(index)">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div>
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

        <button class="smallButton" v-on:click="saveData">Save</button>
        <button class="smallButton" v-on:click="cancel">Cancel</button>
      </form>

      <button class="addButton" v-on:click="addNewJoke">Add new joke</button>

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
  </div>
</template>

<script>
export default {
  computed: {
    jokes() {
      return this.$store.state.jokes;
    },
    editing() {
      return this.$store.state.editing;
    },
    editingIndex() {
      return this.$store.state.editingIndex;
    },
    setUp() {
      return this.$store.state.setUp;
    },
    punchLine() {
      return this.$store.state.punchLine;
    },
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
        this.$store.commit("updatePunchLine", value);
      },
    },
  },
  data() {
    return {};
  },
  methods: {
    addJoke() {
      this.$store.dispatch("addJoke");
    },
    editJoke(index) {
      this.$store.dispatch("editJoke", index);
    },
    saveData() {
      this.$store.dispatch("saveData");
    },
    cancel() {
      this.$store.dispatch("cancel");
    },
    addNewJoke() {
      this.$store.dispatch("addNewJoke");
    },
    saveJoke() {
      this.$store.dispatch("saveJoke");
    },
    deleteJoke(index) {
      this.$store.dispatch("deleteJoke", index);
    },
    newFunction(event) {
      this.$store.dispatch("newFunction", event.target.value);
    },
  },
};
</script>

<style scoped>
table,
th,
td {
  border: 1px solid black;
}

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

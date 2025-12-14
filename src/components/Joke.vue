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
            <router-link v-bind:to= "'/edit/'+index" >Edit</router-link>
            <button class="smallButton" v-on:click="deleteJoke(index)">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <router-link to="/add">Add new joke</router-link>
  </div>
</template>

<script>
export default {
  computed: {
    jokes() {
      return this.$store.state.jokes;
    },
    editingIndex() {
      return this.$store.state.editingIndex;
    },
  },
  data() {
    return {};
  },
  methods: {
    addJoke() {
      this.$store.dispatch("addJoke");
    },
    deleteJoke(index) {
      this.$store.dispatch("deleteJoke", index);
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

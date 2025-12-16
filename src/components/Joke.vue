<template>
  <div>
    <h1>Jokes</h1>

    <large-button
      class="addButton"
      @click="addJoke"
      :content="addjoke"
    ></large-button>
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
            <router-link :to="'/edit/' + index">
              <small-button
                class="smallButton"
                @click="editJoke(index)"
                content="Edit Joke"
              >
              </small-button>
            </router-link>
            <small-button @click="deleteJoke(index)" content="Delete">
            </small-button>
          </td>
        </tr>
      </tbody>
    </table>

    <router-link to="/add">
      <large-button @click="addNewJoke" content="Add new joke"></large-button>
    </router-link>
  </div>
</template>

<script>
import smallButton from "./smallButton.vue";
import largeButton from "./largeButton.vue";
import {bus} from "../main";

export default {
  computed: {
    jokes() {
      return this.$store.state.jokes;
    },
    editingIndex() {
      return this.$store.state.editingIndex;
    },
    addJokeDisable() {
      return this.$store.state.addJokeDisable;
    },
  },
  data() {
    return {
      addjoke: "Add Joke",
    };
  },
  components: {
    "small-button": smallButton,
    "large-button": largeButton,
  },
  methods: {
    addJoke() {
      console.log("add joke");
      this.$store.dispatch("addJoke");
    },
    deleteJoke(index) {
      this.$swal
        .fire({
          title: "Are you sure?",
          text: "You can't revert your action",
          type: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes Delete it!",
          cancelButtonText: "No, Keep it!",
          showCloseButton: true,
          showLoaderOnConfirm: true,
        })
        .then((result) => {
          if (result.value) {
            this.$store.dispatch("deleteJoke", index);
            this.$swal.fire(
              "Deleted",
              "You successfully deleted this Joke",
              "success"
            );
          } else {
            this.$swal.fire("Cancelled", "Your joke is not deleted", "info");
          }
        });
    },
    addNewJoke() {
      const addButton = document.getElementById("addButton");
      this.$store.dispatch("addNewJoke");
    },
    editJoke(index) {
      this.$store.dispatch("editJoke", index);
    },
  },
  updated(){
    bus.$emit('enableButton');
  }
};
</script>

<style scoped>
table,
th,
td {
  border: 1px solid black;
}

body {
  font-family: "Open Sans", -apple-system, BlinkMacSystemFont, "Segoe UI",
    Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", Helvetica, Arial,
    sans-serif;
}
</style>

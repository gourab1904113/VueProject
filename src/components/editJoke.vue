<template>
  <div>
    <router-link to="/">Home</router-link>
    <form>
      <label>input setup:</label>

      <div>
        <custom-input
          class="inputText"
          type="text"
          v-model="setUp"
        />
      </div>

      <label>input punchline:</label>
      <custom-input
        class="inputText"
        type="text"
        v-model="punchLine"
      />

      <router-link to="/">
        <small-button
          class="smallButton"
          v-on:click="saveData"
          content="save"
        ></small-button>
      </router-link>

      <router-link to="/">
        <small-button
          class="smallButton"
          v-on:click="cancel"
          content="cancel"
        ></small-button>
      </router-link>
    </form>
  </div>
</template>

<script>
import smallButton from "./smallButton.vue";
import input from "./input.vue";
export default {
  computed: {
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
  components: {
    "small-button": smallButton,
    "custom-input": input,
  },
  methods: {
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

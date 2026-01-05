<template>
  <div>
    <router-link to="/">Home</router-link>
    <form>
      <label>input setup:</label>

      <div>
        <custom-input class="inputText" type="text" v-model="setUp" />
      </div>

      <label>input punchline:</label>
      <custom-input class="inputText" type="text" v-model="punchLine" />

      <input
        type="file"
        id="profile_pic"
        name="profile_pic"
        accept=".jpg, .jpeg, .png"
        @change="addNewEditedImage"
      />

      <span>Status:</span>
      <input type="checkbox" v-model="editedStatus" />

      <small-button
        class="smallButton"
        v-on:click="saveEditedJoke"
        content="save"
        type="button"
      ></small-button>
      <small-button
        class="smallButton"
        v-on:click="cancel"
        content="cancel"
        type="button"
      ></small-button>
    </form>

    <ul v-for="error in editingErrors">
      <li>{{ error }}</li>
    </ul>
  </div>
</template>

<script>
import smallButton from "./smallButton.vue";
import input from "./input.vue";
export default {
  computed: {
    page(){
       return this.$store.state.page;
    },
    jokes() {
      console.log(this.$store.state.jokes);
      return this.$store.state.jokes;
    },
    setUp: {
      get() {
        return this.$store.state.setUp;
      },
      set(value) {
        this.$store.commit("updateEditedSetUp", value);
      },
    },
    punchLine: {
      get() {
        return this.$store.state.punchLine;
      },
      set(value) {
        this.$store.commit("updateEditedPunchLine", value);
      },
    },
    editedStatus: {
      get() {
        return this.$store.state.editedStatus;
      },
      set(value) {
        this.$store.commit("updateEditedStatus", value);
      },
    },
    newEditedImage: {
      get() {
        return this.$store.state.newEditedImage;
      },
      set(value) {
        this.$store.commit("updateEditedImage", value);
      },
    },
    editingJokeId: {
      get() {
        return this.$store.state.editingJokeId;
      },
    },
    editingErrors: {
      get() {
        return this.$store.state.editingErrors;
      },
    },
    selectedStatus: {
      get() {
        return this.$store.state.selectedStatus;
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
    async saveEditedJoke() {
      const payload = {
        punchline: this.punchLine,
        setup: this.setUp,
        isActive: this.editedStatus ? "true" : "false",
        id: this.$route.params.id,
        images: this.newEditedImage,
      };

      await this.$store.commit("clearEditingErrors");
      await this.$store.dispatch("saveEditedJoke", payload);
      if (this.editingErrors.length == 0) {
        this.$router.push("/"+this.$route.params.page+"/"+this.$route.params.status);
        this.$store.commit("clearEditingErrors");
        this.$store.commit("updateEditedImage", null);
        const payload={
          "status":this.$route.params.status,
          "page":this.$route.params.page
        }
        await this.$store.dispatch("getAllJokes", payload);
      }
    },
    cancel() {
      this.$store.dispatch("cancel");
      this.$store.commit("updateEditedImage", null);
       this.$router.push("/"+this.$route.params.page+"/"+this.$route.params.status);
    },

    addNewEditedImage(e) {
      const file = e.target.files[0];
      this.newEditedImage = file;

      console.log("new edited image", this.newEditedImage);
    },
  },
  async mounted() {
     const payload={
          "status":this.$route.params.status,
          "page":this.$route.params.page
        }
        await this.$store.dispatch("getAllJokes", payload);
    await this.$store.dispatch("getEditingJoke", this.$route.params.id);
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

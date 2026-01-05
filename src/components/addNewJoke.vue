<template>
  <div>
    <button @click="goToHome">Home</button>
    <form @submit="">
      <div>
        <label>input setup:</label>

        <custom-input class="inputText" type="text" v-model="newSetUp" />

        <label>input punchline:</label>
        <custom-input class="inputText" type="text" v-model="newPunchLine" />

        <input
          type="file"
          id="profile_pic"
          name="profile_pic"
          accept=".jpg, .jpeg, .png"
          @change="addNewImage"
        />

        <span>Status:</span>
        <input type="checkbox" v-model="isActive" />
      </div>

      <small-button
        class="smallButton"
        content="Submit"
        type="button"
        @click="saveJoke"
      ></small-button>
    </form>

    <ul v-for="error in errors">
      <li>{{ error }}</li>
    </ul>
  </div>
</template>

<script>
import smallButton from "./smallButton.vue";
import input from "./input.vue";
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
    newImage: {
      get() {
        return this.$store.state.newImage;
      },
      set(value) {
        this.$store.commit("updateImage", value);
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
    isActive: {
      get() {
        return this.$store.state.isActive;
      },
      set(value) {
        this.$store.commit("updateStatus", value);
      },
    },
    errors() {
      return this.$store.state.errors;
    },
    page() {
      return this.$store.state.page;
    },
    changeRoute: {
      get() {
        return this.$store.state.changeRoute;
      },
    },
    selectedStatus: {
      get() {
        return this.$store.state.selectedStatus;
      },
    },
  },
  data() {
    return {};
  },
  components: {
    "small-button": smallButton,
    "custom-input": input,
  },
  methods: {

    goToHome(){
      this.$router.push("/"+this.$route.params.page+"/"+this.$route.params.status);
    },
    async saveJoke() {
      // if(this.newSetUp===""){
      //     alert("Setup can't become empty");
      //     return;
      // }
      // if(this.newPunchLine.length>100){
      //     alert("Setup can't be more than 100 character");
      //     return;
      // }

      // if(this.newPunchLine===""){
      //     alert("Punchline can't become empty");
      //     return;
      // }
      // if(this.newPunchLine.length>100){
      //     alert("Punchline can't be more than 100 character");
      //     return;
      // }
      const payload = {
        punchline: this.newPunchLine,
        setup: this.newSetUp,
        isActive: this.isActive ? "true" : "false",
        images: this.newImage,
      };

      console.log("PAYLOAD", payload);

      await this.$store.commit("clearErrors");

      await this.$store.dispatch("saveJoke", payload);

      if (this.errors.length == 0) {
        this.$router.push("/"+this.$route.params.page+"/"+this.$route.params.status);
        this.$store.commit("clearErrors");
        const payload={
          "status":this.$route.params.status,
          "page":this.$route.params.page
        }
        await this.$store.dispatch("getAllJokes", payload);
      }
    },

    addNewImage(e) {
      const file = e.target.files[0];
      this.newImage = file;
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

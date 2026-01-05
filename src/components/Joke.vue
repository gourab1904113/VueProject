<template>
  <div>
    <h1>Jokes</h1>

    <large-button
      class="addButton"
      @click="addJoke"
      content="add Random joke"
    ></large-button>

    <div class="filter">
      <input class="radioButton" type="radio" id="active" value="active" v-model="selectedStatus" />
      <label for="active">Active</label>
      <br />
      <input
        type="radio"
        id="inactive"
        value="inactive"
        v-model="selectedStatus"
        class="radioButton" 
      />
      <label for="inactive">Inactive</label>

      <input class="radioButton" type="radio" id="all" value="all" v-model="selectedStatus" />
      <label for="all">All</label>
    </div>
    <br />

    <table style="width: 100%">
      <thead>
        <tr>
          <th>Set up</th>

          <th>Punch Line</th>

          <th>Status</th>

          <th>Actions</th>

          <th>Images</th>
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
            <p>{{ joke.status ? "Active" : "Inactive" }}</p>
          </td>
          <td>
              <small-button
                class="smallButton"
                @click="editJoke(joke.id)"
                content="Edit Joke"
              >
              </small-button>
            
            <small-button @click="deleteJoke(joke.id)" content="Delete">
            </small-button>
          </td>

           <td>
            <img :src="joke.images" alt="Joke image"></img>
             <!-- <img :src="val" alt="Jokes Images"> -->
           </td>
        </tr>
      </tbody>
    </table>
    
    <p>Last Page: {{ lastPage }}</p>
       <!-- <div  v-for="(page,index) in paginatedLinks">
              <button class="paginationButton" @click="getPaginatedJokes(page)">{{ index }}</button>
       </div> -->

       <pagination></pagination>
  
      <large-button @click="addNewJoke" content="Add new joke"></large-button>
  </div>
</template>

<script>
import smallButton from "./smallButton.vue";
import largeButton from "./largeButton.vue";
import pagination from "./pagination.vue";
import { bus } from "../main";

export default {
  computed: {
    lastPage(){
       return this.$store.state.lastPage;
    },
    page(){
       return this.$store.state.page;
    },
    jokes() {
      return this.$store.state.jokes;
    },
     paginatedLinks() {
      return this.$store.state.paginatedLinks;
    },
    editingIndex() {
      return this.$store.state.editingIndex;
    },
    addJokeDisable() {
      return this.$store.state.addJokeDisable;
    },
    selectedStatus: {
      get() {
        return this.$store.state.selectedStatus;
      },
      async set(value) {
        await this.$store.dispatch("updateSelectedStatus", value);
       const payload={
          "status":value,
          "page":this.$route.params.page
        }
        await this.$router.push("/"+1+"/"+value);
        await this.$store.dispatch("getAllJokes", payload);
      },
    },
  },
  data() {
    return {
      addjoke: "Add Joke",
      value:["gourab", "chandra"],
    };
  },
  components: {
    "small-button": smallButton,
    "large-button": largeButton,
    pagination,
  },
  methods: {
    addJoke() {
      console.log("add joke");
      this.$store.dispatch("addJoke");
    },
    async deleteJoke(id) {
      try {
        const result = await this.$swal.fire({
          title: "Are you sure?",
          text: "You can't revert your action",
          type: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes Delete it!",
          cancelButtonText: "No, Keep it!",
          showCloseButton: true,
          showLoaderOnConfirm: true,
        });
        if (result.value) {
          await this.$store.dispatch("deleteJoke", id);

        const getAllJokesPayload={
          "status":this.$route.params.status,
          "page":this.$route.params.page
        }
        await this.$store.dispatch("getAllJokes", getAllJokesPayload);
          await this.$swal.fire(
            "Deleted",
            "You successfully deleted this Joke",
            "success"
          );
        } else {
          await this.$swal.fire(
            "Cancelled",
            "Your joke is not deleted",
            "info"
          );
        }
      } catch (error) {
        console.log(error);
      }
    },
    addNewJoke() {
      this.$router.push("/"+this.$route.params.page+"/"+this.$route.params.status+"/add");
      const addButton = document.getElementById("addButton");
      this.$store.dispatch("addNewJoke");
    },
    editJoke(id) {
      this.$router.push("/"+this.$route.params.page+"/"+this.$route.params.status+"/edit/"+id);
      this.$store.dispatch("getEditingJoke", id);
    },
  },
  updated() {
    bus.$emit("enableButton");
    console.log("UPDATED called on joke.vue");
  },
  async mounted() {
      const payload={
          "status":this.$route.params.status,
          "page":this.$route.params.page
        }
      await this.$store.dispatch("getAllJokes", payload);
      await this.$store.dispatch("updateSelectedStatus",this.$route.params.status);
  },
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

img{
  width: 300px;
  height:200px;
}

.filter{
   display: flex;
   flex-direction: row;
   align-items: center;
   gap:10px;
   font-size: 20px;
}
.paginationButton{
   font-size: 20px;
   border: 1px solid black;
   background-color: aqua;
   cursor: pointer;
   color: black;
   border-radius: 20px;
   width: 80px;
   height: 30px;
} 

.radioButton{
  height: 20px;
  width: 20px;
  cursor: pointer;
}

</style>

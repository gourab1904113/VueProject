<template>
  <div class="container">
    <div  class="pagination">
      <div class="insidePagination" v-if="checkButton(index)" v-for="index in lastPage">
        <div v-if="dotFunctionUp(index)"class="dotsUp">.....</div>
        <button  v-bind:class="{active: (index == currentPage) }" class="paginationButton" @click="getPaginatedJokes(index)">
          {{ index }} 
        </button>

        <div v-if="dotFunctionDown(index)"class="dots">.....</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    lastPage() {
      return this.$store.state.lastPage;
    },
    currentPage(){
      return this.$route.params.page;
    }
  },
  data() {
    return {};
  },
  methods: {
    async getPaginatedJokes(page) {
      const payload = {
        status: this.$route.params.status,
        page: page,
      };
      await this.$router.push("/" + page + "/" + this.$route.params.status);
      await this.$store.dispatch("getAllJokes", payload);
    },
    checkButton(index){
        console.log("Chack Button called", typeof index, index-2);
        const page=Number(this.$route.params.page);
        console.log("Current page", page, typeof page);

        if(page <= 5){
           if(index >this.lastPage-2) return true;
           if(index > page+2) return false;
           return true;
        }
        else if(page > this.lastPage-5){

            if(index <=2) return true;
            if(index >= page-2){
                 return true;
            }
            return false;
        } 
        else{

            if(index <= 2|| index > this.lastPage-2) return true;
            if(index < page-2 || index > page+2 )return false;
            return true;
        }
       
    },
    dotFunctionDown(index){
        const page=Number(this.currentPage);
         if(index == 2 &&  page>=6){
             return true;
         }
    },
    dotFunctionUp(index){
        const page=Number(this.currentPage);
         if(index == this.lastPage-1 &&  page<=this.lastPage-5){
             return true;
         }
         return false;
    }
  },
};
</script>

<style scoped>
.pagination {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin: 50px;
  width: 200px;
  gap: 20px;
}

.container{
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
}


.paginationButton {
  font-size: 20px;
  border: 1px solid black;
  
  cursor: pointer;
  color: black;
  border-radius: 20px;
  width: 80px;
  height: 30px;
}

.insidePagination{

    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
}
.dots{
    margin-left:15px;
}
.dotsUp{
    margin-right:15px;
}

.active{
 background-color: aqua;
}
</style>

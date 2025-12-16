<template>
  <button class="smallButton" @click="$emit('click')">
    {{ content }}
  </button>
</template>

<script>
export default {
  props: ["content"],

  data() {
    return {};
  },
};
</script>

<style scoped>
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
</style>

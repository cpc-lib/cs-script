<template>
    <div class="app">
        <Person ref="human" />
        <button @click="test">测试</button>
    </div>
</template>

<script Lang="ts" setup name="App">
import Person from "./components/Person/index.vue";
import { ref } from "vue";
let human = ref();
function test() {
    console.log(human.value.name);
    console.log(human.value.age);
}
</script>

<style scoped>
.app {
    background-color: #ddd;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
</style>

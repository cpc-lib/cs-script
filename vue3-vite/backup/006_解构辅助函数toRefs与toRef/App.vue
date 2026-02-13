<template>
    <div class="app">
        <h2>姓名：{{ person.name }}-{{ name }}</h2>
        <h2>年龄: {{ person.age }}-{{ age }}</h2>
        <button @click="changeName">修改用户名</button>
        <button @click="changeAge">修改年龄</button>
    </div>
</template>

<script lang="ts" setup name="App">
import _ from "lodash";
import { reactive, toRefs } from "vue";
let person = reactive({ name: "zhangsan", age: 18 });

// 方法
let { name, age } = toRefs(person);

function changeName() {
    name.value = "wangwu";
}

function changeAge() {
    age.value += 1;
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

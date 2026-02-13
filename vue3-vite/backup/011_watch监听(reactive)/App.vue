<template>
    <div class="app">
        <h1>
            情况三：监视【reative】定义的【对象】数据
            监视`reactive`定义的【对象类型】数据，且默认开启了深度监视。
        </h1>
        <h2>姓名：{{ person.name }}</h2>
        <h2>年龄: {{ person.age }}</h2>
        <button @click="changeName">修改用户名</button>
        <button @click="changeAge">修改年龄</button>
        <button @click="changePerson">修改用户</button>
    </div>
</template>

<script lang="ts" setup name="App">
import _ from "lodash";
import { reactive, watch, toRefs } from "vue";
let person = reactive({ name: "zhangsan", age: 18 });

// 方法
function changeName() {
    person.name += "~";
}
function changeAge() {
    person.age += 1;
}
function changePerson() {
    Object.assign(person, { name: "李四", age: 90 });
}

watch(
    person,
    (newVal, oldVal) => {
        console.log("new:", newVal);
        console.log("old", oldVal);
        console.log(_.isEqual(newVal, oldVal));
        console.log(
            `person发生变化了 ${JSON.stringify(oldVal)}->${JSON.stringify(
                newVal
            )}`
        );
    },
    { immediate: true }
);
</script>

<style scoped>
.app {
    background-color: #ddd;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
</style>

<template>
    <div class="app">
        姓：<input type="text" v-model="firstName" /> <br />
        名：<input type="text" v-model="lastName" /> <br />
        全名：<span>{{ fullName }}</span> <br />
        <button @click="changeFullName">全名改为：li-si</button>
    </div>
</template>

<script lang="ts" setup name="App">
import { ref, computed } from "vue";

let firstName = ref("zhang");
let lastName = ref("san");

//计算属性——只读取，不修改
//let fullName = computed(() => {
//     return firstName.value + "-" + lastName.value;
// });

//计算属性——读取和修改
let fullName = computed({
    get() {
        return firstName.value + "-" + lastName.value;
    },
    set(val) {
        firstName.value = val.split("-")[0];
        lastName.value = val.split("-")[1];
    },
});

function changeFullName() {
    fullName.value = "li-si";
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

<template></template>

<script Lang="ts" setup name="Pesrson">
import { ref, defineExpose } from "vue";
let name = ref("zhangsan");
let age = ref(18);
defineExpose({ name, age });
</script>

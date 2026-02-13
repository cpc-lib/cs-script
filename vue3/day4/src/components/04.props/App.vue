<template>
  <div>
    <h1>这是 App.vue 根组件</h1>
    <hr/>
    <my-article :title="info.title" :author="'post by ' + info.author" :publish-time="info.publishTime"></my-article>
  </div>
</template>

<script setup lang="ts">
import MyArticle from './Article.vue'
import {ref} from 'vue'
const info = ref(
    {
      title: '从你的全世界路过',
      author: '张嘉佳',
      publishTime: '2016-06-16 09:00:00'
    }
)
</script>

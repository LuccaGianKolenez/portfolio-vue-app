<template>
  <div class="container">
    <h1>Todos</h1>
    <p>Dados de <a href="https://jsonplaceholder.typicode.com/" target="_blank">JSONPlaceholder</a></p>
    <TodosList />
  </div>
</template>
<script setup lang="ts">
import TodosList from "../features/todos/TodosList.vue";
</script>

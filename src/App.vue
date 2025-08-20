<template>
  <nav class="nav">
    <RouterLink to="/" exact>Home</RouterLink>
    <RouterLink to="/todos">Todos</RouterLink>
    <RouterLink to="/about">Sobre</RouterLink>
    <a href="https://jsonplaceholder.typicode.com/" target="_blank">API Externa</a>
  </nav>
  <RouterView />
</template>
<script setup lang="ts"></script>

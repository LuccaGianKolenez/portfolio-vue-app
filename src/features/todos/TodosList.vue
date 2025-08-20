<script setup lang="ts">
import { useQuery } from "@tanstack/vue-query";
import { fetchTodos } from "./api";

const { data, isLoading, isError, refetch } = useQuery({
  queryKey: ["todos"],
  queryFn: fetchTodos
});
</script>

<template>
  <div class="card">
    <h2>Todos (API externa)</h2>
    <div v-if="isLoading">Carregando...</div>
    <div v-else-if="isError">
      Erro ao carregar.
      <button class="btn" @click="refetch()">Tentar novamente</button>
    </div>
    <div v-else class="list">
      <div v-for="t in data" :key="t.id" class="card" :style="{ borderColor: t.completed ? '#16a34a' : '#334155' }">
        <strong>#{{ t.id }}</strong> — {{ t.title }} {{ t.completed ? "✅" : "⏳" }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from "./useCounterStore";
const c = useCounterStore();
</script>

<template>
  <div class="card">
    <h2>Pinia Counter</h2>
    <p>Valor: <strong>{{ c.value }}</strong></p>
    <div style="display:flex;gap:.5rem">
      <button class="btn" @click="c.dec()">-</button>
      <button class="btn" @click="c.inc()">+</button>
      <button class="btn" @click="c.addBy(5)">+5</button>
    </div>
  </div>
</template>

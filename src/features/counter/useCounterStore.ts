import { defineStore } from "pinia";

export const useCounterStore = defineStore("counter", {
  state: () => ({ value: 0 }),
  actions: {
    inc() { this.value += 1; },
    dec() { this.value -= 1; },
    addBy(n: number) { this.value += n; }
  }
});

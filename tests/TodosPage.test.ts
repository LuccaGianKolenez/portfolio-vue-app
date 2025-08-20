import { render, screen } from "@testing-library/vue";
import { createTestingPinia } from "@pinia/testing";
import { createRouter, createWebHistory } from "vue-router";
import { VueQueryPlugin, QueryClient } from "@tanstack/vue-query";
import TodosPage from "../src/pages/TodosPage.vue";

function renderWithProviders() {
  const pinia = createTestingPinia({ createSpy: vi.fn });
  const router = createRouter({
    history: createWebHistory(),
    routes: [{ path: "/", component: TodosPage }],
  });
  const queryClient = new QueryClient();

  return render(TodosPage, {
    global: {
      plugins: [pinia, router, [VueQueryPlugin, { queryClient }]],
    },
  });
}

describe("TodosPage", () => {
  it("renderiza itens da API (mock)", async () => {
    renderWithProviders();

    expect(
      screen.getByRole("heading", { name: /^Todos$/, level: 1 })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /Todos \(API externa\)/i, level: 2 })
    ).toBeInTheDocument();

    expect(await screen.findByText(/Comprar café/i)).toBeInTheDocument();
    expect(await screen.findByText(/Estudar Vue/i)).toBeInTheDocument();
  });
});

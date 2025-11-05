
test("agrega una tarea y actualiza métricas", () => {
  const { addTaskComplex, state } = window.__app__;
  addTaskComplex("Estudiar CodeClimate");
  expect(state.tasks.length).toBe(1);
  expect(document.querySelector("#m-total").textContent).toBe("1");
});

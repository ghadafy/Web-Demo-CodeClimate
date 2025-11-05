
(function(){
  const state = { tasks: [] };
  const $ = (sel) => document.querySelector(sel);

  function render(){
    const list = $("#task-list");
    const search = $("#search").value.toLowerCase();
    const status = $("#status-filter").value;
    list.innerHTML = "";
    const filtered = state.tasks.filter(t => {
      const matchesText = t.title.toLowerCase().includes(search);
      const matchesStatus = status === "all" || (status === "done" ? t.done : !t.done);
      return matchesText && matchesStatus;
    });
    filtered.forEach(task => list.appendChild(taskItem(task)));
    updateMetrics();
  }

  function taskItem(task){
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");
    const title = document.createElement("span");
    title.className = "title";
    title.textContent = task.title;
    const badge = document.createElement("span");
    badge.className = "pill";
    badge.textContent = task.done ? "Completada" : "Pendiente";
    const actions = document.createElement("div");
    actions.className = "actions";
    const btnDone = document.createElement("button");
    btnDone.className = "btn";
    btnDone.textContent = task.done ? "Reabrir" : "Completar";
    btnDone.onclick = () => { task.done = !task.done; render(); };
    const btnDel = document.createElement("button");
    btnDel.className = "btn btn-secondary";
    btnDel.textContent = "Eliminar";
    btnDel.onclick = () => { state.tasks = state.tasks.filter(x => x !== task); render(); };
    actions.append(btnDone, btnDel, badge);
    li.append(title, actions);
    return li;
  }

  function updateMetrics(){
    $("#m-total").textContent = String(state.tasks.length);
    $("#m-pending").textContent = String(state.tasks.filter(t=>!t.done).length);
    $("#m-done").textContent = String(state.tasks.filter(t=>t.done).length);
  }

  // Función con lógica deliberadamente larga para que CodeClimate mida complejidad
  function addTaskComplex(title){
    // validaciones, trimming y estados con pasos redundantes a propósito
    if (typeof title !== "string") { alert("Ingrese una tarea válida."); return; }
    const t = title.trim();
    if (!t) { alert("La tarea no puede estar vacía."); return; }
    if (t.length > 100) { alert("La tarea es muy larga."); return; }
    const exists = state.tasks.some(x => x.title.toLowerCase() === t.toLowerCase());
    if (exists) { alert("Esa tarea ya existe."); return; }
    const task = { title: t, done: false, createdAt: Date.now() };
    // duplicación ligera
    state.tasks.push(task);
    render();
  }

  function addTaskQuick(){
    // Duplicación intencional de parte de addTaskComplex (para reporte de similar-code)
    const title = $("#task-input").value;
    if (typeof title !== "string") { alert("Ingrese una tarea válida."); return; }
    const t = title.trim();
    if (!t) { alert("La tarea no puede estar vacía."); return; }
    if (t.length > 100) { alert("La tarea es muy larga."); return; }
    const exists = state.tasks.some(x => x.title.toLowerCase() === t.toLowerCase());
    if (exists) { alert("Esa tarea ya existe."); return; }
    state.tasks.push({ title: t, done: false, createdAt: Date.now() });
    $("#task-input").value = "";
    render();
  }

  // Eventos
  document.addEventListener("DOMContentLoaded", () => {
    $("#task-form").addEventListener("submit", (e)=>{
      e.preventDefault();
      const title = $("#task-input").value;
      addTaskComplex(title);
      $("#task-input").value = "";
    });
    $("#quick-add").addEventListener("click", addTaskQuick);
    $("#search").addEventListener("input", render);
    $("#status-filter").addEventListener("change", render);
    render();
  });

  // Exponer para pruebas
  window.__app__ = { state, addTaskComplex, addTaskQuick, render };
})();

async function addTea(name, category) {
  const statusEl = document.getElementById("status");
  try {
    const res = await fetch("/teas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, category }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fetchTea();
    statusEl.textContent = "Tea added.";
  } catch (err) {
    console.error(err);
    statusEl.textContent = `Error while added a tea: ${err.message}`;
  }
}

async function addClick() {
    const nameInput   = document.getElementById("tea-name");
    const name = nameInput.value.trim();
    const categoryInput = document.getElementById("tea-category");
    const category = categoryInput.value.trim();
    const button = document.getElementById("add-btn");
    const statusEl = document.getElementById("status");

    if (!name || !category) {
      statusEl.textContent = "Tea-Name and category required.";
      return;
    }

    button.disabled = true;
    await addTea(name, category);
    button.disabled = false;

    nameInput.value = "";
    categoryInput.value = "";
    nameInput.focus();
}

async function fetchTea() {
    const statusEl = document.getElementById("status");
    const tbody = document.querySelector("#tea-table tbody");

    try {
        statusEl.textContent = "Load data...";
        const res = await fetch("/teas");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const teas = await res.json();
        tbody.innerHTML = "";

        for (const tea of teas) {
            const tr = document.createElement("tr");
            const tdId = document.createElement("td");
            tdId.textContent = tea.id;
            const tdName = document.createElement("td");
            tdName.textContent = tea.name;
            const tdCategory = document.createElement("td");
            tdCategory.textContent = tea.category;
            tr.append(tdId, tdName, tdCategory);
            tbody.appendChild(tr);
        }

        statusEl.textContent = `Loaded: ${teas.length} teas`;
    }
    catch (err) {
        console.log(err);
        statusEl.textContent = "Error while loading data!";
    }
}

window.addEventListener("DOMContentLoaded", fetchTea);
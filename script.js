const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDateInput = document.getElementById("task-date");
const taskList = document.getElementById("task-list");
const doneList = document.getElementById("done-list");
const setDate = document.getElementById("set-date");
const setTime = document.getElementById("set-time");
const deleteAll = document.getElementById("delete-all");

function timeNow() {
  const now = new Date();
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "full",
  }).format(now);
  setDate.textContent = formattedDate;

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  setTime.textContent = `${hours}:${minutes}:${seconds}`;
}

const storage = "daftar_tugas";

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const daftarToDo = JSON.parse(localStorage.getItem(storage)) || [];

  const toDoBaru = {
    id: new Date().getTime(),
    tugas: taskInput.value,
    tanggal: taskDateInput.value,
    prioritas: taskForm.querySelector('input[name="priority"]:checked').value,
    selesai: false,
    waktuSubmit: new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
  };

  daftarToDo.push(toDoBaru);

  localStorage.setItem(storage, JSON.stringify(daftarToDo));

  renderDaftarToDo();
  taskForm.reset();
  taskForm.querySelector(
    'input[name="priority"][value="Medium"]'
  ).checked = true;
});

const renderDaftarToDo = () => {
  const daftarToDo = JSON.parse(localStorage.getItem(storage)) || [];

  taskList.innerHTML = "";
  doneList.innerHTML = "";

  daftarToDo.forEach((item) => {
    const elemenTugas = document.createElement("div");
    elemenTugas.className = `bg-white p-4 rounded-lg shadow flex items-start justify-between transition duration-300 transform hover:scale-105
    }`;

    const priorityColors = {
      Tinggi: "bg-red-500",
      Medium: "bg-yellow-500",
      Rendah: "bg-green-500",
    };
    const priorityColorClass = priorityColors[item.prioritas] || "bg-gray-400";

    const dateObj = new Date(item.tanggal + "T00:00:00");
    const formatTaskDate = new Intl.DateTimeFormat("id-ID", {
      dateStyle: "long",
    }).format(dateObj);

    elemenTugas.innerHTML = `
  <div class="flex flex-col flex-grow space-y-2">
    <div class="flex items-center space-x-2 text-sm text-gray-600">
      <span class="w-3 h-3 rounded-full ${priorityColorClass}" title="Prioritas: ${
      item.prioritas
    }"></span>
      <span class="text-xs bg-gray-100 px-2 py-1 rounded">Dibuat: ${
        item.waktuSubmit
      }</span>
    </div>

    <div class="font-medium ${
      item.selesai ? "line-through text-gray-500 opacity-75" : "text-gray-800"
    }">${item.tugas}
    </div>

    <div class="pt-1">
      <input type="checkbox" onchange="toggleDone(${item.id})" 
      class="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 custom-checkbox cursor-pointer mt-1" 
      ${item.selesai ? "checked" : ""}>
      <span class="text-sm text--500 border-b border-gray-400 mt-1 pl-2">Deadline: ${formatTaskDate}</span>
    </div>
  </div>
  <div>
  
  <button 
    onclick="deleteTask(${item.id})" 
    class="ml-4 text-gray-400 hover:text-red-600 transition-colors duration-200 focus:outline-none"
    title="Hapus tugas"
  >
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M10 11v6m4-6v6" />
    </svg>
  </button>
    </div>
`;
    if (item.selesai) {
      doneList.appendChild(elemenTugas);
    } else {
      taskList.appendChild(elemenTugas);
    }
  });
};

window.toggleDone = (id) => {
  const daftarToDo = JSON.parse(localStorage.getItem(storage)) || [];
  const updatedList = daftarToDo.map((item) => {
    if (item.id === id) {
      return { ...item, selesai: !item.selesai };
    }
    return item;
  });
  localStorage.setItem(storage, JSON.stringify(updatedList));
  renderDaftarToDo();
};

renderDaftarToDo();

window.deleteTask = (id) => {
  const daftarToDo = JSON.parse(localStorage.getItem(storage)) || [];
  const filteredList = daftarToDo.filter((item) => item.id !== id);
  localStorage.setItem(storage, JSON.stringify(filteredList));
  renderDaftarToDo();
};

deleteAll.addEventListener("click", () => {
  daftarToDo = [];
  localStorage.setItem(storage, JSON.stringify(daftarToDo));
  renderDaftarToDo();
});

setInterval(timeNow, 1000);

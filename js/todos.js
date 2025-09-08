
import { form, input, todoList, wrapper, itemsLeft, clearCompleted, filterBtns } from "./dom.js";
import { clickSound, click1Sound, successSound, deleteSound } from "./sounds.js";
import { getThemeState } from "./theme.js";

let currentFilter = "all";


function updateItemsLeft() {
  const activeCount = [...todoList.querySelectorAll("li input")]
    .filter(input => !input.checked).length;
  itemsLeft.textContent = `${activeCount} items left`;
}


function handleFormSubmit(e) {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  const li = document.createElement("li");
  li.className = `
    flex justify-between items-center px-4 py-5 border-b last:border-b-0
    ${getThemeState() ? "border-gray-700" : "border-gray-300"}
  `;

  li.innerHTML = `
    <label class="flex items-center space-x-4 cursor-pointer w-full relative">
      <input type="checkbox" class="hidden peer">
      <span class="w-5 h-5 border border-gray-400 rounded-full flex items-center justify-center
        peer-checked:bg-blue-500 peer-checked:border-blue-500 relative">
        <svg class="hidden w-3 h-3 text-white" fill="none" stroke="currentColor" stroke-width="2"
          viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
      </span>
      <span class="peer-checked:line-through peer-checked:text-gray-500">${value}</span>
    </label>
    <button class="text-gray-400">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none"
        viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  `;


  li.querySelector("button").addEventListener("click", () => {
    deleteSound.play();
    li.remove();
    updateItemsLeft();
    if (!todoList.children.length) wrapper.classList.add("hidden");
  });

  
  li.querySelector("input").addEventListener("change", e => {
    clickSound.play();
    updateItemsLeft();
    const svg = li.querySelector("span svg");
    e.target.checked ? svg.classList.remove("hidden") : svg.classList.add("hidden");
  });

  todoList.appendChild(li);
  input.value = "";
  wrapper.classList.remove("hidden");
  successSound.play();
  updateItemsLeft();
}


function handleClearCompleted() {
  document.querySelectorAll("#todoList li input:checked").forEach(ch => {
    ch.closest("li").remove();
  });
  updateItemsLeft();
  if (!todoList.children.length) wrapper.classList.add("hidden");
}


function handleFilter() {
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      [...todoList.children].forEach(li => {
        const checked = li.querySelector("input").checked;
        li.style.display =
          filter === "active" && checked ? "none" :
          filter === "completed" && !checked ? "none" : "flex";
      });

      filterBtns.forEach(b => b.classList.remove("text-blue-500", "font-bold"));
      btn.classList.add("text-blue-500", "font-bold");
      currentFilter = filter;
      click1Sound.play();
    });
  });
}


export function initTodos() {
  form.addEventListener("submit", handleFormSubmit);
  clearCompleted.addEventListener("click", handleClearCompleted);
  handleFilter();
}

import { loadTodos, saveTodos } from "./helpers/storage.js";
import { createElement } from "./helpers/dom.js";

const input = document.querySelector("[data-text-field]");
const addTodoBtn = document.querySelector("[data-add-todo-btn]");
const container = document.querySelector("[data-todo-container]");

const todoList = loadTodos();

const addTodo = () => {
    const value = input.value.trim();

    if (!value) return;

    todoList.push(value);
    input.value = "";

    saveTodos(todoList);
    render();
};

const removeTodo = (index) => {
    todoList.splice(index, 1);

    saveTodos(todoList);
    render();
};

const render = () => {
    container.innerHTML = "";

    todoList.forEach((todo, index) => {
        const todoElement = createElement("div", todo);
        const removeBtn = createElement("button", "❌");

        todoElement.classList.add("todo-item");

        removeBtn.type = "button";
        removeBtn.setAttribute("aria-label", "Delete todo");

        removeBtn.addEventListener("click", () => {
            removeTodo(index);
        });

        todoElement.append(removeBtn);
        container.append(todoElement);
    });
};

addTodoBtn.addEventListener("click", addTodo);

render();

export const saveTodos = (todos, key = "todos") => {
    localStorage.setItem(key, JSON.stringify(todos));
};

export const loadTodos = (key = "todos") => {
    return JSON.parse(localStorage.getItem(key)) || [];
};

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("todoForm");
    const input = document.getElementById("todoInput");
    const list = document.getElementById("todoList");

    // --- Load existing tasks from localStorage ---
    let todos = JSON.parse(localStorage.getItem("todosData")) || [];

    const updateStorage = () => {
        localStorage.setItem("todosData", JSON.stringify(todos));
    };

    // --- Render To-Dos on screen ---
    const renderTodos = () => {
        list.innerHTML = "";

        if (todos.length === 0) {
            list.innerHTML = `<p class="empty">🎯 Nothing to do yet — start by adding a task!</p>`;
            return;
        }

        todos.forEach(item => {
            const li = document.createElement("li");
            li.className = `todo-item ${item.done ? "done" : ""}`;
            li.dataset.id = item.id;

            li.innerHTML = `
                <span class="todo-text">${item.text}</span>
                <div class="btn-group">
                    <button class="done-btn" title="Mark complete"><i class="fas fa-check"></i></button>
                    <button class="edit-btn" title="Edit task"><i class="fas fa-pen"></i></button>
                    <button class="remove-btn" title="Delete task"><i class="fas fa-trash"></i></button>
                </div>
            `;
            list.appendChild(li);
        });
    };

    // --- Add a new task ---
    form.addEventListener("submit", e => {
        e.preventDefault();
        const text = input.value.trim();

        if (text === "") return;

        const newItem = {
            id: Date.now(),
            text,
            done: false
        };

        todos.push(newItem);
        updateStorage();
        renderTodos();

        input.value = "";
        input.focus();
    });

    // --- Handle actions (Edit / Complete / Delete) ---
    list.addEventListener("click", e => {
        const li = e.target.closest(".todo-item");
        if (!li) return;
        const id = Number(li.dataset.id);
        const current = todos.find(t => t.id === id);

        // Delete task
        if (e.target.closest(".remove-btn")) {
            todos = todos.filter(t => t.id !== id);
            updateStorage();
            renderTodos();
        }

        // Toggle completion
        if (e.target.closest(".done-btn")) {
            current.done = !current.done;
            updateStorage();
            renderTodos();
        }

        // Edit task
        if (e.target.closest(".edit-btn")) {
            const newText = prompt("Edit task:", current.text);
            if (newText && newText.trim() !== "") {
                current.text = newText.trim();
                updateStorage();
                renderTodos();
            }
        }
    });

    // --- Initial load ---
    renderTodos();
});

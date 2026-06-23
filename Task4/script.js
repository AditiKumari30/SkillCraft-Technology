function addTask() {
    const input = document.getElementById('taskInput');
    const dateInput = document.getElementById('dateInput');
    const list = document.getElementById('taskList');

    if (input.value === '') return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span onclick="this.parentElement.classList.toggle('completed')">
            ${input.value} (${dateInput.value})
        </span>
        <button onclick="this.parentElement.remove()">Delete</button>
    `;
    list.appendChild(li);
    input.value = '';
    dateInput.value = '';
}
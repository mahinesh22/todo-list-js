let todoItems = [];
let completedTodoItems = [];

let add = () => {
    let inputFieldValue = document.getElementById('todo_input').value;
    todoItems.push(inputFieldValue);
    generatePendingList();
    clearInput();
}

let generatePendingList = () => {
    let htmlContent = ``;
    if (todoItems.length) {
        for (let index = 0; index < todoItems.length; index++) {
            htmlContent += `<div class="flex p-5 todo-items">
                <input type="checkbox" id="todo_item_` + index + `" onclick="markAsComplete(` + index + `)">
                <label for="todo_item_` + index + `">` + todoItems[index] + `</label>
            </div>`;
        }
    } else {
        htmlContent = `<div>No Data found</div>`;
    }
    let pendingItems = document.getElementById('pending_todo_list');
    pendingItems.innerHTML = htmlContent;
}

let generateCompletedList = () => {
    let htmlContent = ``;
    if (completedTodoItems.length) {
        for (let index = 0; index < completedTodoItems.length; index++) {
            htmlContent += `<div class="flex p-5 todo-items">
               <li><del>` + completedTodoItems[index] + `</del></li>
            </div>`;
        }
    } else {
        htmlContent = `<div>No Data found</div>`;
    }
    let pendingItems = document.getElementById('completed_todo_list');
    pendingItems.innerHTML = htmlContent;
}

let clearInput = () => {
    document.getElementById('todo_input').value = '';
    document.getElementById('add_edit_button').disabled = true;
}

let markAsComplete = (id) => {
    completedTodoItems.push(todoItems[id]);
    todoItems.splice(id, 1);
    console.log(todoItems, completedTodoItems);
    generatePendingList();
    generateCompletedList();
}

let validateInput = () => {
    let value = document.getElementById('todo_input').value;
    let button = document.getElementById('add_edit_button');
    button.disabled = value.trim() === '';
}

let submitButton = document.getElementById('add_edit_button');
submitButton.addEventListener('click', (event) => {
    add();
})

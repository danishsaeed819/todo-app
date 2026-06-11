const form = document.getElementById('form');
const input = document.getElementById('input');
const todosUL = document.getElementById('todos');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    addTodo(input.value);
    input.value = '';
});

function addTodo(todo) {
    if (!todo.trim()) return;
    const li = document.createElement('li');
    li.style.display = 'flex';
    li.style.alignItems = 'center';
    li.style.justifyContent = 'space-between';
    const textSpan = document.createElement('span');
    textSpan.innerText = todo;
    textSpan.style.flex = '1';
    textSpan.style.cursor = 'mouse';
    textSpan.style.textAlign = 'left';
    textSpan.addEventListener('click', () => {
        textSpan.classList.toggle('completed');
    });
    const btnContainer = document.createElement('div');
    btnContainer.style.display = 'flex';
    btnContainer.style.gap = '10px';
    const editBtn = document.createElement('button');
    editBtn.innerHTML = '<i class="fas fa-edit" style="margin-right:6px;"></i>';
    editBtn.setAttribute('data-mode', 'edit');
    editBtn.style.border = 'none';
    editBtn.style.borderRadius = '2px';
    editBtn.style.padding = '0.3rem 0.7rem';
    editBtn.style.cursor = 'mouse';
    editBtn.style.fontSize = '1rem';
    editBtn.style.gap = '5px';
    editBtn .style .background = 'green';
    editBtn .style .color = 'black';
    editBtn.addEventListener('click', function () {
        const currentEditing = document.querySelector('button[data-mode="save"]');
        if (currentEditing && currentEditing !== editBtn) {
            currentEditing.click();
        }
        if (editBtn.getAttribute('data-mode') === 'edit') {
            const editInput = document.createElement('input');
            editInput.type = 'text';
            editInput.value = textSpan.textContent;
            editInput.style.fontSize = '1rem';
            editInput.style.flex = '1';
            editInput.style.marginRight = '20px';
            li.replaceChild(editInput, textSpan);
            editInput.focus();
            editBtn.innerHTML = '<i class="fas fa-save" style="margin-right:6px;"></i>';
            editBtn.setAttribute('data-mode', 'save');
            function saveEdit() {
                textSpan.textContent = editInput.value;
                li.replaceChild(textSpan, editInput);
                editBtn.innerHTML = '<i class="fas fa-edit" style="margin-right:6px;"></i>';
                editBtn.setAttribute('data-mode', 'edit');
                showEditAlert('You have successfully updated the todo.');
            }

            editInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    saveEdit();
                }
            });
            editBtn.addEventListener('click', function saveHandler() {
                if (editBtn.getAttribute('data-mode') === 'save') {
                    saveEdit();
                    editBtn.removeEventListener('click', saveHandler);
                }
            });
        }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.style.border = 'none';
    deleteBtn.style.borderRadius = '4px';
    deleteBtn.style.padding = '0.3rem 0.7rem';
    deleteBtn.style.cursor = 'pointer';
    deleteBtn.style.fontSize = '1rem';
    deleteBtn.style.background = ' red';
    deleteBtn .style.color ='black';
    deleteBtn.addEventListener('click', function () {
        const confirmed = confirm('Are you sure you want to delete this todo?');
        if (confirmed) {
            li.remove();
            showDeleteAlert('Todo successfully deleted!');
        }
    });

    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);
    li.appendChild(textSpan);
    li.appendChild(btnContainer);
    todosUL.insertBefore(li, todosUL.firstChild);
    showCreateAlert('You have successfully created the todo.');
}
alertDiv.textContent = message;
alertDiv.style.display = 'block';
setTimeout(() => {
    alertDiv.style.display = 'none';
}, 2000);


function showEditAlert(message) {
    let alertDiv = document.getElementById('you successfuly update the todo');
    if (!alertDiv) {
        alertDiv = document.createElement('div');
        alertDiv.id =
            alertDiv.style.position = 'fixed';
        alertDiv.style.bottom = '50';
        alertDiv.style.left = '50';
        alertDiv.style.width = '20%';
        alertDiv.style.background = '#43a047';
        alertDiv.style.color = '#fff';
        alertDiv.style.textAlign = 'center';
        alertDiv.style.padding = '20px';
        alertDiv.style.fontSize = '1rem';
        alertDiv.style.zIndex = '1000';
        alertDiv.style.display = 'none';
        alertDiv.style.borderRadius = '5px';
        document.body.appendChild(alertDiv);
    }
    alertDiv.textContent = message;
    alertDiv.style.display = 'block';
    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 2000);
}


function showDeleteAlert(message) {
    let alertDiv = document.getElementById('delete-alert');
    if (!alertDiv) {
        alertDiv = document.createElement('div');
        alertDiv.id = 'delete-alert';
        alertDiv.style.position = 'fixed';
        alertDiv.style.top = '30px';
        alertDiv.style.left = '80%';
        alertDiv.style.transform = 'translateX(-50%)';
        alertDiv.style.width = 'auto';
        alertDiv.style.minWidth = '200px';
        alertDiv.style.background = '#e53935';
        alertDiv.style.color = '#fff';
        alertDiv.style.textAlign = 'center';
        alertDiv.style.padding = '1rem 2rem';
        alertDiv.style.fontSize = '1.2rem';
        alertDiv.style.zIndex = '1000';
        alertDiv.style.display = 'none';
        alertDiv.style.borderRadius = '8px';
        alertDiv.style.boxShadow = '0 2px 12px rgba(0,0,0,0.15)';
        document.body.appendChild(alertDiv);
    }
    alertDiv.textContent = message;
    alertDiv.style.display = 'block';
    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 2000);
}

function showCreateAlert(message) {
    let alertDiv = document.getElementById('create-alert');
    if (!alertDiv) {
        alertDiv = document.createElement('div');
        alertDiv.id = 'create-alert';
        alertDiv.style.position = 'fixed';
        alertDiv.style.top = '30px';
        alertDiv.style.left = '80%';
        alertDiv.style.transform = 'translateX(-50%)';
        alertDiv.style.width = 'auto';
        alertDiv.style.minWidth = '200px';
        alertDiv.style.background = '#43a047';
        alertDiv.style.color = '#fff';
        alertDiv.style.textAlign = 'center';
        alertDiv.style.padding = '1rem 2rem';
        alertDiv.style.fontSize = '1.2rem';
        alertDiv.style.zIndex = '1000';
        alertDiv.style.display = 'none';
        alertDiv.style.borderRadius = '8px';
        alertDiv.style.boxShadow = '0 2px 12px rgba(0,0,0,0.15)';
        document.body.appendChild(alertDiv);
    }
    alertDiv.textContent = message;
    alertDiv.style.display = 'block';
    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 2000);
}

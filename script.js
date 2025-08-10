// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let message = document.getElementById('message').value.trim();
    let formError = document.getElementById('formError');
    let formSuccess = document.getElementById('formSuccess');

    formError.textContent = '';
    formSuccess.textContent = '';

    if (name === '' || email === '' || message === '') {
        formError.textContent = 'Please fill in all fields.';
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        formError.textContent = 'Please enter a valid email address.';
        return;
    }

    formSuccess.textContent = 'Form submitted successfully!';
    document.getElementById('contactForm').reset();
});

// To-Do List
let addTaskBtn = document.getElementById('addTaskBtn');
let taskInput = document.getElementById('taskInput');
let taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', function() {
    let taskText = taskInput.value.trim();
    if (taskText === '') return;

    let li = document.createElement('li');
    li.textContent = taskText;

    let removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.style.background = 'red';
    removeBtn.style.color = 'white';
    removeBtn.style.border = 'none';
    removeBtn.style.cursor = 'pointer';
    removeBtn.addEventListener('click', function() {
        li.remove();
    });

    li.appendChild(removeBtn);
    taskList.appendChild(li);
    taskInput.value = '';
});

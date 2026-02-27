// Array that stores all todo items
let ToDo = []

// Function runs when "Add" button is clicked
function AddToList() {

    // Get input values using IDs
    const input = document.getElementById('TDL')
    const date = document.getElementById('Date')

    // Prevent empty tasks
    if (input.value === '' || date.value === '') {
        alert('Please fill both fields')
        return
    }

    // Push a new object into the ToDo array
    ToDo.push({
        task: input.value,
        dueDate: date.value
    })

    // Re-render the list
    RenderList()

    // Clear inputs after adding
    input.value = ''
    date.value = ''
}

// Function deletes a task based on index
function DeleteButo(index) {
    ToDo.splice(index, 1)
    RenderList()
}

// Function renders the entire list
function RenderList() {

    // Get the container
    const workDiv = document.getElementById('work')

    // Empty HTML before re-rendering
    let html = ''

    // Loop through all todos
    for (let i = 0; i < ToDo.length; i++) {
        html += `
            <p>→ ${ToDo[i].task} (due ${ToDo[i].dueDate})</p>
            <button onclick="DeleteButo(${i})">DELETE</button>
        `
    }

    // Insert generated HTML
    workDiv.innerHTML = html

    // Debug log
    console.log(ToDo)
}

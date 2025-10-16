const projectDiv = document.querySelector("#project-div");
const wrapper = document.createElement("div");
wrapper.classList.add("task-wrapper");
projectDiv.appendChild(wrapper);

export function showTask(task) {
    const taskContainer = document.createElement("div");
    const taskInfo = document.createElement("div");
    const taskTitle = document.createElement("div");
    const taskDueDate = document.createElement("div");
    const taskPriority = document.createElement("div");
    const taskDescription = document.createElement("div");
    const taskNotes = document.createElement("div");

    taskContainer.classList.add("task-container");
    taskInfo.classList.add("task-info");
    taskTitle.classList.add("task-name");
    taskDueDate.classList.add("task-date");
    taskPriority.classList.add("task-priority");
    taskDescription.classList.add("task-description");
    taskNotes.classList.add("task-notes");

    taskContainer.setAttribute("data-id", task.id); // Sets data id in HTML to be task's id

    taskTitle.textContent = task.title;
    taskDueDate.textContent = task.dueDate;
    taskPriority.textContent = task.priority;
    taskDescription.textContent = task.description;
    taskNotes.textContent = task.notes;

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("todo-delete-button");
    deleteButton.setAttribute("data-id", task.id);

    stylePriority(taskPriority, taskContainer);

    wrapper.appendChild(taskContainer);
    taskContainer.appendChild(taskInfo);
    taskInfo.append(taskTitle, taskDueDate, taskPriority, taskDescription, taskNotes);
    taskContainer.appendChild(deleteButton);
}

export function showProject(project) {
    wrapper.innerHTML = ""; // Clears wrapper so projects don't stack

    const projectName = document.createElement("div"); // Render project name
    projectName.classList.add("project-name");
    projectName.textContent = project.name;
    wrapper.appendChild(projectName);


    project.items.forEach((task) => showTask(task)); 
}

function stylePriority(taskPriority, taskEl) {
    if (taskEl) {
        switch (taskPriority.textContent) {
            case("Low"):
                taskPriority.classList.add("low");
                break;
            case("Medium"):
                taskPriority.classList.add("medium");
                break;
            case("High"):
                taskPriority.classList.add("high");
                break;
        }
    }
}
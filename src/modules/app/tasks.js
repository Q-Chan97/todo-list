import { findProject, projectArray } from "./projects";

export const taskArray = JSON.parse(localStorage.getItem("tasks")) || []; // If tasks don't exist, it's an empty array

class Tasks {
    constructor(title, description, dueDate, priority, projectId) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.id = createTaskID();
        this.projectId = projectId;
    }
}

function createTaskID() { // Creates unique ID for tasks
    const existingIds = taskArray.map(task => task.id);
  
    // Check for duplicate IDs
    let newId;
    do {
      newId = Math.floor(Math.random() * 10000); // Generates new number
    } while (existingIds.includes(newId));
  
    return newId; 
  };

export function createTasks(title, description, dueDate, priority, projectId) {
    let task = new Tasks(title, description, dueDate, priority, projectId);

    findProject(projectId, task);

    taskArray.push(task);

    localStorage.setItem("tasks", JSON.stringify(taskArray))
    return task;
}

export function deleteTask(item) {
    const taskUI = item.closest(".task-container");
    const taskID = taskUI.dataset.id;
    const taskIndex = taskArray.findIndex(task => task.id.toString() === taskID.toString()); // Finds task ID
    const taskObj = taskArray[taskIndex];

    removeProjectTask(taskObj, taskID); // Removes task from project
    taskArray.splice(taskIndex, 1); // Removes task from task array

    removeTaskUI(taskID); // Removes task from screen
    localStorage.setItem("tasks", JSON.stringify(taskArray));
}

function removeTaskUI(taskID) { // Removes task UI from screen
    const taskUI = document.querySelector(`.task-container[data-id="${taskID}"]`); // Finds matching taskUI by data-id
    if (taskUI) {
        taskUI.remove();
    }
}

function removeProjectTask(taskObj, taskID) {
    const projectIndex = projectArray.findIndex(proj => proj.id.toString() === taskObj.projectId.toString()); // Finds project index using IDs
    if (projectIndex !== -1) {
        const project = projectArray[projectIndex]; // Finds whole project item in array
        const projectTaskIndex = project.items.findIndex(task => task.id === taskID); // Finds matching task index inside the project using IDs
        project.items.splice(projectTaskIndex, 1); // Splices item from project array
    }
    localStorage.setItem("tasks", JSON.stringify(taskArray)); // Update local storages
    localStorage.setItem("projects", JSON.stringify(projectArray));
}
const tasks = [];

function addTask(title) {
  tasks.push({ id: tasks.length + 1, title, done: false });
  return tasks;
}

module.exports = { addTask, tasks };

const tasks = [];

function addTask(title) {
  if (typeof title !== 'string' || !title.trim()) {
    return tasks;
  }
  tasks.push({ id: tasks.length + 1, title: title.trim(), done: false });
  return tasks;
}

module.exports = { addTask, tasks };

const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

const PORT = 3000;

// Cached Data
let users = [];
let workspaces = [];
let tasks = [];

// ========== Users ==========
// add user
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: "Name and email required" });

  // ensure that the email is not repeated
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: "Email already exists" });
  }

  const id = users.length + 1;
  const user = { id, name, email };
  users.push(user);
  res.json(user);
});

// View the users
app.get('/users', (req, res) => res.json(users));


// ========== Workspaces ==========
// create workspace
app.post('/workspaces', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Name required" });

  const id = workspaces.length + 1;
  const workspace = { id, name, users: [] };
  workspaces.push(workspace);
  res.json(workspace);
});

// view the workspaces
app.get('/workspaces', (req, res) => res.json(workspaces));

// add users in the workspace
app.post('/workspaces/:id/users', (req, res) => {
  const workspaceId = parseInt(req.params.id);
  const { userId } = req.body;

  const workspace = workspaces.find(w => w.id === workspaceId);
  const user = users.find(u => u.id === userId);
  if (!workspace || !user) return res.status(404).json({ error: "Workspace or user not found" });

  // prevent adding the same user twice
  if (workspace.users.some(u => u.id === userId)) {
    return res.status(400).json({ error: "User already in workspace" });
  }

  workspace.users.push(user);
  res.json(workspace);
});

// ========== Tasks ==========
// add tasks
app.post('/tasks', (req, res) => {
  const { title, workspaceId } = req.body;
  if (!title || !workspaceId) return res.status(400).json({ error: "Title and workspaceId required" });

  // Find the workspace where the task will be added
  const workspace = workspaces.find(w => w.id === workspaceId);
  if (!workspace) return res.status(404).json({ error: "Workspace not found" });

  const id = tasks.length + 1;
  const task = { id, title, workspaceId, completed: false };
  tasks.push(task);
  res.json(task);
});

// Get tasks for a specific workspace using a query parameter
app.get('/tasks', (req, res) => {
  const workspaceId = parseInt(req.query.workspaceId);
  if (!workspaceId) return res.status(400).json({ error: "workspaceId query param required" });

  const workspaceTasks = tasks.filter(t => t.workspaceId === workspaceId);
  res.json(workspaceTasks);
});

// Update the task's status
app.patch('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);
  if (!task) return res.status(404).json({ error: "Task not found" });

  if (req.body.completed !== undefined) task.completed = req.body.completed;
  res.json(task);
});

// ========== Summary ==========
app.get('/summary', (req, res) => {
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.length - completedTasks;
  res.json({
    usersCount: users.length,
    workspacesCount: workspaces.length,
    tasksCount: tasks.length,
    completedTasks,
    pendingTasks
  });
});

// Run the server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
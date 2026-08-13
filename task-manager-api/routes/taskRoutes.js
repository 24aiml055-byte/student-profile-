const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

/**
 * Task Routes
 * These routes are mounted relative to '/tasks' in server.js
 */

// Route to get all tasks & create a new task
router.route('/')
  .get(taskController.getAllTasks)
  .post(taskController.createTask);

// Route to get, update, or delete a single task by ID
router.route('/:id')
  .get(taskController.getTaskById)
  .put(taskController.updateTask)
  .delete(taskController.deleteTask);

module.exports = router;

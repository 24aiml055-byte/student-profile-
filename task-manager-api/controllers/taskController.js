const mongoose = require('mongoose');
const Task = require('../models/Task');

/**
 * GET /tasks
 * Retrieves all tasks from the database.
 * Status Code: 200
 */
const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /tasks/:id
 * Retrieves a single task by its MongoDB ObjectId.
 * Returns HTTP 404 if the task is not found or if the ID is invalid.
 */
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate that the ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "Task not found" });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /tasks
 * Creates a new task in the database.
 * Performs schema validation and returns 201 on success.
 */
const createTask = async (req, res, next) => {
  try {
    const { title, description, completed, priority } = req.body;

    const newTask = await Task.create({
      title,
      description,
      completed,
      priority
    });

    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /tasks/:id
 * Updates an existing task by ID.
 * Returns HTTP 404 if the task does not exist or if the ID is invalid.
 * Status Code: 200
 */
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate that the ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "Task not found" });
    }

    const { title, description, completed, priority } = req.body;

    // findByIdAndUpdate with runValidators: true to ensure updates respect the schema
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, description, completed, priority },
      { returnDocument: 'after', runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json(updatedTask);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /tasks/:id
 * Deletes a task by ID.
 * Returns success message if deleted, or HTTP 404 if not found or if the ID is invalid.
 */
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate that the ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "Task not found" });
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};


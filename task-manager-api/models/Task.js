const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    validate: {
      validator: function(val) {
        return typeof val === 'string' && val.trim().length > 0;
      },
      message: 'Title is required'
    }
  },
  description: {
    type: String,
    default: ''
  },
  completed: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: {
      values: ['low', 'medium', 'high'],
      message: "Priority must be 'low', 'medium', or 'high'"
    },
    default: 'medium'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save hook to trim whitespace from the title field
taskSchema.pre('save', function() {
  if (this.title) {
    this.title = this.title.trim();
  }
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;

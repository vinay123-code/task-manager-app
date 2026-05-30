const Project = require("../models/Project");
const Task = require("../models/Task");

const findUserProject = (projectId, userId) =>
  Project.findOne({ _id: projectId, userId });

const getTasks = async (req, res) => {
  try {
    const { projectId } = req.query;

    if (!projectId) {
      return res.status(400).json({ message: "projectId is required" });
    }

    const project = await findUserProject(projectId, req.user.userId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const tasks = await Task.find({ projectId: project._id }).sort({
      createdAt: -1,
    });

    return res.json(tasks);
  } catch (error) {
    console.error("Get tasks error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, projectId, dueDate } = req.body;

    if (!title || !projectId) {
      return res
        .status(400)
        .json({ message: "Title and projectId are required" });
    }

    const project = await findUserProject(projectId, req.user.userId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const task = await Task.create({
      title,
      projectId: project._id,
      dueDate,
    });

    return res.status(201).json(task);
  } catch (error) {
    console.error("Create task error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const project = await findUserProject(task.projectId, req.user.userId);

    if (!project) {
      return res.status(404).json({ message: "Task not found" });
    }

    const { status, title, dueDate } = req.body;

    if (status !== undefined) {
      task.status = status;
    }

    if (title !== undefined) {
      task.title = title;
    }

    if (dueDate !== undefined) {
      task.dueDate = dueDate;
    }

    await task.save();

    return res.json(task);
  } catch (error) {
    console.error("Update task error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const project = await findUserProject(task.projectId, req.user.userId);

    if (!project) {
      return res.status(404).json({ message: "Task not found" });
    }

    await task.deleteOne();

    return res.json({ message: "Task deleted" });
  } catch (error) {
    console.error("Delete task error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};

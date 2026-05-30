const Project = require("../models/Project");
const Task = require("../models/Task");

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.userId }).sort({
      createdAt: -1,
    });

    return res.json(projects);
  } catch (error) {
    console.error("Get projects error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const project = await Project.create({
      title,
      description,
      userId: req.user.userId,
    });

    return res.status(201).json(project);
  } catch (error) {
    console.error("Create project error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    await Task.deleteMany({ projectId: project._id });
    await project.deleteOne();

    return res.json({ message: "Project deleted" });
  } catch (error) {
    console.error("Delete project error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getProjects,
  createProject,
  deleteProject,
};


const prisma = require("../prisma");

// GET semua task
exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany();

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET task berdasarkan ID
exports.getTaskById = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const task = await prisma.task.findUnique({
            where: { id }
        });

        if (!task) {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST membuat task baru
exports.createTask = async (req, res) => {
    try {
        const { title, description, completed } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Title wajib diisi"
            });
        }

        const task = await prisma.task.create({
            data: {
                title,
                description,
                completed: completed ?? false
            }
        });

        res.status(201).json({
            message: "Task berhasil dibuat",
            data: task
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUT update task
exports.updateTask = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { title, description, completed } = req.body;

        const task = await prisma.task.update({
            where: { id },
            data: {
                ...(title !== undefined && { title }),
                ...(description !== undefined && { description }),
                ...(completed !== undefined && { completed })
            }
        });

        res.json({
            message: "Task berhasil diupdate",
            data: task
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE task
exports.deleteTask = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const task = await prisma.task.delete({
            where: { id }
        });

        res.json({
            message: "Task berhasil dihapus",
            data: task
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


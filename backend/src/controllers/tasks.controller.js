import prisma from "../db/db.js";

export const listTasks = async (req, res) => {
  const tasks = await prisma.task.findMany({ where: { userId: req.user.id } });
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const { nombre, descripcion } = req.body;
  const task = await prisma.task.create({
    data: { nombre, descripcion, userId: req.user.id }
  });
  res.json(task);
};

export const completeTask = async (req, res) => {
  const { id } = req.params;
  const task = await prisma.task.update({
    where: { id: parseInt(id) },
    data: { estaCompleta: true }
  });
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;
  await prisma.task.delete({ where: { id: parseInt(id) } });
  res.json({ message: "Tarea eliminada" });
};
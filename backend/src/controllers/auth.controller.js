import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../db/db.js";
import { config } from "../config/config.js";

export const register = async (req, res) => {
  try {
    const { email, password, nombre, apellido } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashed, nombre, apellido }
    });
    res.json({ message: "Usuario registrado", user: { id: user.id, email: user.email } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: "Credenciales inválidas" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Credenciales inválidas" });

    const token = jwt.sign({ id: user.id }, config.jwtSecret, { expiresIn: "1h" });
    res.cookie("token", token, { httpOnly: true });
    res.json({ message: "Login exitoso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logout exitoso" });
};

export const me = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    res.json({ id: user.id, email: user.email, nombre: user.nombre, apellido: user.apellido });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
import express from "express";
import bcrypt from "bcrypt";
import { createUser, getUserByUsername } from "#db/queries/users";
import { createToken } from "#utils/jwt";
import requireBody from "./middleware/requireBody.js";

const router = express.Router();

router.post(
  "/register",
  requireBody(["username", "password"]), async (req, res) => {const { username, password } = req.body;
    const existing = await getUserByUsername(username);
    if (existing) return res.status(400).send("Username already taken.");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await createUser(username, hashedPassword);

    const token = createToken(user.id);
    res.status(201).send({ token });
  }
);

router.post("/login",requireBody(["username", "password"]), async (req, res) => {
    const { username, password } = req.body;
    const user = await getUserByUsername(username);
    if (!user) return res.status(401).send("Invalid credentials.");
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).send("Invalid credentials.");

    const token = createToken(user.id);
    res.send({ token });
  }
);

export default router;

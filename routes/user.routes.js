import { getUser, getUsers } from "../controllers/user.controller.js";
import { Router } from "express";
import authorize  from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.get('/', getUsers);
userRouter.get('/:id',authorize, getUser);
userRouter.post('/', (req, res) => res.send({title: 'POST user'}));
userRouter.put('/:id', (req, res) => res.send({title: 'PUT user by id'}));
userRouter.delete('/:id', (req, res) => res.send({title: 'DELETE user by id'}));

export default userRouter;

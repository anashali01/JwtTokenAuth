import { Router } from "express";
import userCtl from "../controller/userCtl.js";
import verifyToken from "../middleware/userAuth.js";
import roleCheck from "../middleware/roleCheck.js";

const userRouter = Router();

userRouter.post('/login' , userCtl.login);
userRouter.post('/create' , verifyToken , roleCheck , userCtl.createUser);
userRouter.get('/' , verifyToken ,  userCtl.getAllUsers);
userRouter.get('/:id' , userCtl.getUser);
userRouter.delete('/:id' , verifyToken , roleCheck ,userCtl.deleteUser);
userRouter.patch('/:id',verifyToken , roleCheck ,userCtl.updateUser);
export default userRouter;

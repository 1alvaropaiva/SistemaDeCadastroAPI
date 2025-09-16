import express from 'express';
import UserController from '../controller/userController'

const userRoute = express.Router();

userRoute.get('/', UserController.getAll);
userRoute.put('/:id', UserController.update);
userRoute.get('/:id', UserController.getByID);
userRoute.post('/', UserController.create);
userRoute.delete('/:id', UserController.destroy);

export { userRoute };
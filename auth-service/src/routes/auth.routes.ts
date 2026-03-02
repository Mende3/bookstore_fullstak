import { Router } from "express";
import { register, login, getInfoUser, getUserById } from './../controllers/auth.controlers';
import { validateJWT } from "../middlewares/validateJWT";

const router = Router ();

router.post('/register', register);
router.post('/login', login);

//protected endpoints
router.get ('/me', validateJWT, getInfoUser);
router.get ('/users/:id', validateJWT, getUserById);

export default router;


import express from 'express';


import {getUsers,getUser , createUser, deleteUser, updateUser} from "../controllers/users.js";



const router = express.Router();



router.get("/",getUsers);

router.post("/",createUser);

router.delete("/:id",deleteUser);

router.patch("/:id",updateUser);

router.get("/:id",getUser);

export default router;

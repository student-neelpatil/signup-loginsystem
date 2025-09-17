import usercontroller from "../controllers/user.controllers.js"
import cardcontroller from "../controllers/card.controller.js"
import express from "express"

const router=express.Router();

router.post('/register',usercontroller.register);
router.post('/login',usercontroller.login);
router.post('/create',cardcontroller.createcard);
router.get('/cards',cardcontroller.getAllCards);

export default router;
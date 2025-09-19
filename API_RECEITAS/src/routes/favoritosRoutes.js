import { Router } from "express"
import { cadastrarFavorita } from "../controllers/favoritosController.js"

const router = Router()

router.post("/", cadastrarFavorita)

export default router
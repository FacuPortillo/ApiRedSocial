const express= require("express")

const router= express.Router()
const usuariosController= require("../controllers/Usuarios")
const middlewareAuth= require("../middlewares/authorization")

router.post("/register",usuariosController.register)
router.post("/login",usuariosController.loguin)
router.get("/profile",[middlewareAuth],usuariosController.getProfile)
router.put("/update",[middlewareAuth],usuariosController.updateUser)
router.delete("/delete",[middlewareAuth],usuariosController.deleteUser)

module.exports= router
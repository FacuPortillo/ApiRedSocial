
const express= require("express")

const router= express.Router()

const PublicationLikeController= require("../controllers/PublicationLike")
const middlewareAuth= require("../middlewares/authorization")

router.post("/publication/:idPubli",[middlewareAuth], PublicationLikeController.PublicationLike)

module.exports= router



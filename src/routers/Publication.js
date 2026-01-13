const path= require("path")
const express= require("express")
const middlewareAuth=require("../middlewares/authorization")
const multer= require("multer")

const router= express.Router()
const publicationController= require("../controllers/Publication")
const { dir } = require("console")


const storage=multer.diskStorage({

    filename:(req,file,cb)=>{
        cb(null,`avatar-${Date.now()}-${file.originalname}`)
    },
    
    destination:(req,file,cb)=>{
        cb(null,path.join(__dirname,"..","avatars","image"))
    }
    

})

const uploads=  multer({storage})


router.post("/upload",[middlewareAuth,uploads.single("file0")], publicationController.publication)
router.delete("/delete/:id",[middlewareAuth],publicationController.deletePublication)
router.put("/update/:id",[middlewareAuth,uploads.single("file0")],publicationController.updatePublication)
router.get("/feed",[middlewareAuth],publicationController.feedPublication)

module.exports= router
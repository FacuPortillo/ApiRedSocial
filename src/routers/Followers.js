const express= require("express")
const auth=require("../middlewares/authorization")

const router= express.Router()
const followersControler= require("../controllers/Followers")

router.post("/follow/:id",[auth],followersControler.follow)
router.delete("/unfollow/:id",[auth],followersControler.unFollow)


module.exports= router
const db= require("../models/index")

const follow=async(req,res )=>{
    try {
        
        const userFollower= req.userIdentity.UserId
        
        const userFollowed= req.params.id

        if(userFollowed==userFollower){
            return res.status(500).send({
                message:"Usuario invalido de seguir"
            })
        }

        if(!userFollower || !userFollowed){
            return res.status(400).send({
                message:"Faltan parametros"
            })
        }

        const userFollowerGet= await db.Usuarios.findByPk(userFollower)
        const userFollowedGet= await db.Usuarios.findByPk(userFollowed)

        if(!userFollowerGet || !userFollowedGet){
            return res.status(400).send({
                message:"Usuario no encontrado"
            })
        }

        await userFollowerGet.addFollowAs(userFollowedGet)

        return res.status(200).send({
            message:`Empezaste a seguir al usuario ${userFollowedGet.nickname}`,
        })
    } catch (error) {
        return res.status(500).send({
            message: `${error.message}`
        })
    }
}

const unFollow=async(req,res )=>{
    try {
        
        const userFollower= req.userIdentity.UserId
        
        const userFollowed= req.params.id

        if(!userFollower || !userFollowed){
            return res.status(400).send({
                message:"Faltan parametros"
            })
        }

        const userFollowerGet= await db.Usuarios.findByPk(userFollower)
        const userFollowedGet= await db.Usuarios.findByPk(userFollowed)

        if(!userFollowerGet || !userFollowedGet){
            return res.status(400).send({
                message:"Usuario no encontrado"
            })
        }

        await userFollowerGet.removeFollowAs(userFollowedGet)

        return res.status(200).send({
            message:`Dejaste de seguir al usuario ${userFollowedGet.nickname}`,
        })
    } catch (error) {
        return res.status(500).send({
            message: `${error.message}`
        })
    }
}

module.exports={
    follow,
    unFollow
}
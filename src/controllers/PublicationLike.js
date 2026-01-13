const db= require("../models/index")

const PublicationLike=async(req,res)=>{
    try {
        
        const {idPubli}= req.params

        const userId= req.userIdentity.UserId

        const user= await db.Usuarios.findByPk(userId)

        const createLike= await user.addPublicationLikedAs(idPubli)


        return res.status(200).send({
            message:"Enviado desde controlador PublicationLike",
            createLike
            
        })
    } catch (error) {
        
        return res.status(404).send({
            message:`${error.message}`
        })
    }
}

module.exports={
    PublicationLike
}
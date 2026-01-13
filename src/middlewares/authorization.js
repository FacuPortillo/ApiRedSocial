const jwt= require("jsonwebtoken")
const {passwordSecret}= require("../service/tokenGenereator")

const auth=(req, res,next)=>{
    try {

        let tokenHeader= req.headers.authorization

        if(!tokenHeader){
            return res.status(401).send({
                message:"Falta token de autorizacion"
            })
        }

        const regex= /["\"]/gim

        let token= tokenHeader.replace(regex,"")

        const payload= jwt.verify(token,passwordSecret)

        req.userIdentity= payload
        next()
        
    } catch (error) {    
    
        return res.status(500).send({
            message:`Ocurrio un error inesperado ${error.message}`            
        })
    }

}

module.exports=auth
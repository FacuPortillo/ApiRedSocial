const bcrypt= require("bcrypt")
const {tokenGenerator}= require("../service/tokenGenereator")
const db= require("../models/index")
const { where, Model } = require("sequelize")
const {validatorRegister, validatorUpdate}= require("../service/validator")

const register= async(req,res)=>{
    try {
        const {nombre, apellido, edad, nickname, email, password}= req.body
        
        if(!nombre || !apellido || !edad || !nickname || !email || !password){
            return res.status(400).send({
                message:"Faltan campos por enviar"
            })
        }

        if(!validatorRegister(req.body)){
            return res.status(400).send({
                message:"Validacion Incorrecta"
            })  
        }


        const filterEmail= await db.Usuarios.findOne({where:{email}})
        
        if(filterEmail){
           return res.status(400).send({
                message:"Usuario ya existe"
            })
        }
        

        let passwordHash= await bcrypt.hash(password,10)

        const usuarioNuevo={
            nombre,
            apellido,
            edad,
            nickname,
            email,
            password:passwordHash
        }
        
        const crearUsuario= await db.Usuarios.create(usuarioNuevo)
        
        if(!crearUsuario){
            return res.status(500).send({
                message:"No se pudo crear el Usuario"
            })
        }
        
        
        res.status(200).send({
            message:"Usuario creado",
            user: crearUsuario
        })

    } catch (error) {

        return res.status(500).send({
            message:`Ocurrio un error inesperado ${error.message}`
        })
        
    }



}

const loguin= async(req, res)=>{
    try {

    const {email, password}= req.body

    if(!email || !password){
        return res.status(400).send({
            message:"Faltan datos por enviar"
        })
    }

    const userIdentity= await db.Usuarios.findOne({
        where:{email}
    })

    if(!userIdentity){
        return res.status(404).send({
            message: "Usuario invalido"
        })
    }
    const passwordValidator= await bcrypt.compare(password, userIdentity.password)

    if(!passwordValidator){
        return res.status(404).send({
        message:"Contraseña Incorrecta"
        }) 
    }

    const token= tokenGenerator(userIdentity)

    return res.status(200).send({
        message:"Te indentificaste correctamente",
        token
    })
        
    } catch (error) {

        return res.status(500).send({
            message:`Ocurrio un error inesperado ${error.message}`
        })
        
    }
}

const getProfile=async(req, res)=>{
    try {
        
    const userIdentity= req.userIdentity

    const searchUser= await db.Usuarios.findOne({
        where:{UserId:userIdentity.UserId}
    })

    if(!searchUser){
        return res.status(404).send({
            message:"No se encontro el perfil del usuario"
        })
    }

    const getpublications= await db.Usuarios.findOne({
        where:{UserId:userIdentity.UserId},
        include:{
            model: db.Publication,
            as:"publications"
        },
        order:[[{model: db.Publication, as:"publications"},"createdAt","DESC"]]
    })


    return res.status(200).send({
        message: "success",
        user: userIdentity,
        publications: getpublications.publications
    })


    } catch (error) {
        return res.status(500).send({
            message:`Ocurrio un error inesperado ${error.message}`            
        })
        
    }

}

const updateUser=async(req, res)=>{
    try {

        if(!req.body){
            return res.status(400).send({
                message:"Faltan los parametros a modificar"
            })
        }

        
        const {nombre,apellido,edad,nickname}=req.body
        
        if(!validatorUpdate(req.body)){
           return res.status(400).send({
               message:"Validacion Incorrecta"
           })  
       }
    
        const userIdentity= req.userIdentity
    
        const newUser={
            nombre,
            apellido,
            edad,
            nickname
        }
    
        const updateQuantity=await db.Usuarios.update(newUser,{
            where:{UserId:userIdentity.UserId}
        })

        if(updateQuantity[0]==0){
            return res.status(304).send({
                message:"No se modificaron datos del usuario",
                updateQuantity:updateQuantity[0]
            })
        }
        return res.status(200).send({
            message:"Usuario actualizado",
            updateQuantity:updateQuantity[0]
        })
        
    } catch (error) {
        
        return res.status(500).send({
            message:"No se pudo actualizar el usuario"
        })
    }

}

const deleteUser=async (req,res)=>{

    try {

        if(!req.userIdentity){
            return res.status(401).send({
                message:"Usuario identificado invalido o vacio"
            })
        }
        const userIdentity=req.userIdentity
        
        const deleteUserResult= await db.Usuarios.destroy({
            where:{UserId:userIdentity.UserId}
        })
        
        if(deleteUserResult==0){
            return res.status(200).send({
                message:"No se elimino el usuario",
                deleteQuantity: deleteUserResult

            })
        }
    
        return res.status(200).send({
            message:"Usuario eliminado",
            deleteQuantity: deleteUserResult
        })
        
    } catch (error) {
        return res.status(500).send({
            
            message:`Ocurrio un error inesperado ${error.message}`
        })
        
    }


}







module.exports={
    register,
    loguin, 
    getProfile,
    updateUser,
    deleteUser
}
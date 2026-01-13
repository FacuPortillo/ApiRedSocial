const { where, Sequelize, Op } = require("sequelize")
const db= require("../models/index")
const driverFiles= require("../service/driverFiles")

const publication= async(req,res)=>{
    try {

    const {contenido}= req.body

    if(!contenido){
        return res.status(400).send({
            message:"Introduzca un texto como contenido"
        })
    }

    if(req.file){
        await db.Publication.create({
            contenido,
            image: req.file.filename,
            UserId: req.userIdentity.UserId
        })

        res.status(200).send({
        message:"success",
        file: req.file,
        contenido
        })
        
    }else{
        await db.Publication.create({
            contenido,
            UserId: req.userIdentity.UserId
        })

        res.status(200).send({
        message:"success",
        contenido
        })
    }
        
    } catch (error) {
        return res.status(500).send({
            message: `${error.message}`,
        })
        
    }
   

    
}

const deletePublication=async (req, res)=>{
    try {
        const {id}= req.params
        
        const findPublication= await db.Publication.findByPk(id)

        if(!findPublication){
            return res.status(404).send({
                message:"Publication not exist"
            })
        }

        const deleteFetch= await db.Publication.destroy({
            where:{PublicationId:id}
        })

        if(deleteFetch==0){
            return res.status(200).send({
                message:"No se borro ninguna publicacion",
                deleteCount: deleteFetch
            })
        }else{
            return res.status(200).send({
                message:"success",
                deleteCount: deleteFetch
            })
        }
        
    } catch (error) {
        return res.status(500).send({
            message: error.message
        })
        
    }

}

const updatePublication=async(req,res)=>{
    try {
        
        const {id}= req.params
        const {contenido}= req.body
    
        if(!req.file){
            const newPublication= await db.Publication.update(
                {contenido},
                {where:{PublicationId:id}}
            )
    
            if(newPublication[0]>=1){
                return res.status(200).send({
                    message:"updated post",
                    publicationUpdate: newPublication[0]
                })
            }
            
        }else{

            const driver= await driverFiles(req.file.filename)
            
            if(driver.message!=="successDelete"){

                const newPublication= await db.Publication.update(
                {
                contenido,
                image: req.file.filename
                },

                {where:{PublicationId:id}}

                )
    
                if(newPublication[0]>=1){
                    return res.status(200).send({
                        message:"updated post",
                        publicationUpdate: newPublication[0],
            
                    })
                }
            }
        
            return res.status(400).send({
                message:"file not allowed"
            })
            

        }
    } catch (error) {
        return res.status(500).send({
            message:error.message,
            driver
        })
    }
}

const feedPublication=async(req,res)=>{
    try {

        const userIdentity= req.userIdentity.UserId

        const getUserIdentity= await db.Usuarios.findByPk(userIdentity)
        
        const getFollowers= await getUserIdentity.getFollowAs()

        const  idFollowers= getFollowers.map(element =>element.UserId);

        const page = parseInt(req.query.page) || 1;

        const limit = parseInt(req.query.limit) || 3;

        const offset = (page - 1) * limit;

        const getPublicationsFollowers= await db.Publication.findAndCountAll({

            page,
            limit,
            offset,

            where:{
                UserId:{[Op.in]:idFollowers}
            },

            attributes:["contenido","image"],

            include:[
                {  
                   model: db.Usuarios,
                   as:"usuario",
                   where:{
                        UserId:{[Op.in]:idFollowers}
                    },

                    attributes:["nombre","apellido","nickname"]

                }
            ]
        })
        
        if(getPublicationsFollowers.rows.length==0){
            return res.status(200).send({
                message:"No hay publicaciones para mostrar"
            })
        }
        
        return res.status(200).send({
            message:"success",
            page,
            pages: Math.ceil( getPublicationsFollowers.count/limit),
            totalPublications: getPublicationsFollowers.count,
            publications: getPublicationsFollowers.rows
        })
    } catch (error) {
        return res.status(500).send({
            message:`Error: ${error.message}`
        })
    }

}

module.exports={
    publication,
    feedPublication,
    deletePublication,
    updatePublication
}
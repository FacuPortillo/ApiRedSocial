const jwt= require("jsonwebtoken")

const passwordSecret= "abcdefH14589AAABB!!"

const tokenGenerator=(user)=>{

    const payload={
        UserId:user.UserId,
        nombre: user.nombre,
        apellido: user.apellido,
        edad: user.edad,
        nickname: user.nickname,
    }

    return jwt.sign(payload,passwordSecret,{expiresIn:"1h"})

}

module.exports={
 tokenGenerator,
 passwordSecret
} 
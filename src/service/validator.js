const validator = require('validator');


const validatorRegister =(params)=>{

    const email= validator.isEmail(params.email)
    const nombre= !validator.isEmpty(params.nombre) && validator.isAlpha(params.nombre) && validator.isLength(params.nombre,{min:3, max:30})
    const apellido= !validator.isEmpty(params.apellido) && validator.isAlpha(params.apellido) && validator.isLength(params.apellido,{min:3, max:30})
    const edad= !validator.isEmpty(params.edad) && validator.isDecimal(params.edad)
    const nickname= !validator.isEmpty(params.nickname) && validator.isAlpha(params.nickname) && validator.isLength(params.nickname,{min:3,max:30})
    const password= !validator.isEmpty(params.password) && validator.isLength(params.password,{min:3,max:30})

    if(email && nombre && apellido && edad && nickname && password){
        return true
    }else{
        return false
    }
        
}

const validatorUpdate =(params)=>{

    const nombre= !validator.isEmpty(params.nombre) && validator.isAlpha(params.nombre) && validator.isLength(params.nombre,{min:3, max:30})
    const apellido= !validator.isEmpty(params.apellido) && validator.isAlpha(params.apellido) && validator.isLength(params.apellido,{min:3, max:30})
    const edad= !validator.isEmpty(params.edad) && validator.isDecimal(params.edad)
    const nickname= !validator.isEmpty(params.nickname) && validator.isAlpha(params.nickname) && validator.isLength(params.nickname,{min:3,max:30})

    if(nombre && apellido && edad && nickname){
        return true
    }else{
        return false
    }
        
}

module.exports={
    validatorRegister,
    validatorUpdate
}
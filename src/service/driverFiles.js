const fs= require("fs").promises
const path= require("path")

const driverFiles=async(archivo)=>{

   const extension = archivo.split(".")[1]

    if(extension!=="png" && extension!=="jpg" && extension!=="jpeg" ){
        
        try {
            await fs.unlink(path.join(__dirname,"..","avatars","image",archivo))

            return {
                message:"successDelete"
            }
            
        } catch (error) {
            return {
                message: `${error.message}`
            }
        }
    }else{
        return {
            message:"fileSuccess"
        }
    }
}

module.exports= driverFiles
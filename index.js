const express= require("express")
const db= require("./src/models/index")

const app= express()

const cors= require("cors")
const PUERTO=3600

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

const routerUsuarios= require("./src/routers/Usuarios")
const routerPublication= require("./src/routers/Publication")
const routerFollow= require("./src/routers/Followers")
const routerLike= require("./src/routers/PublicationLike")


app.use("/api/users",routerUsuarios)
app.use("/api/publication",routerPublication)
app.use("/api/followers", routerFollow)
app.use("/api/like", routerLike)




const conection=async()=>{
    try {
        await db.sequelize.authenticate()

        await db.sequelize.sync()

        app.listen(PUERTO,()=>{
            console.log("Api funcionando");
            
        })

    } catch (error) {
        console.log(`Error de conexion con la api ${error}`);
        
    }
}

conection()
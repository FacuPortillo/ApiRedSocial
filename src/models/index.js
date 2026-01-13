const {Sequelize,DataTypes}= require("sequelize")

const sequelize= new Sequelize("proyecto1","root","Boca1995",{
    host:"localhost",
    port:3306,
    dialect:"mysql"
})

let db={}


db.Publication=require("./Publication")(sequelize,DataTypes)
db.Usuarios= require("./Usuarios")(sequelize,DataTypes)


Object.keys(db).forEach(model=>{
    if(db[model].associate){
        db[model].associate(db)
    }
})

db.sequelize=sequelize
db.DataTypes=DataTypes
db.Sequelize=Sequelize

module.exports=db


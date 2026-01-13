module.exports=(sequelize,DataTypes)=>{
    const Publication=sequelize.define("Publication",{
        PublicationId:{
            primaryKey:true,
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            unique:true

        },
        contenido:{
            type:DataTypes.STRING,
            allowNull:false
        },
        image:{
            type:DataTypes.STRING
        } 
    },
    {
        timestamps:true
    }
)
    Publication.associate=(models)=>{
       Publication.belongsTo(models.Usuarios,{
        as:"usuario",
        foreignKey:"UserId",
        onDelete:"CASCADE",
        onUpdate:"CASCADE"
    })

    Publication.belongsToMany(models.Usuarios,{

        through:"PublicationLike",
        as:"UsuariosLikedAs",
        foreignKey:"PublicationId",
        otherKey:"UserId",
        onDelete:"CASCADE"
    })

    }


    return Publication

}
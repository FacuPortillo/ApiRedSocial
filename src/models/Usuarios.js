module.exports=(sequelize,DataTypes)=>{
    const Usuarios=sequelize.define("Usuarios",{
        UserId:{
            type: DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false,
            unique:true

        },
        nombre:{
            type:DataTypes.STRING,
            allowNull:false
        },
        apellido:{
            type:DataTypes.STRING,
            allowNull:false
        },
        edad:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        nickname:{
            type:DataTypes.STRING,
            allowNull:false
        },
        email:{
            type:DataTypes.STRING,
            unique:true
        },
        password:{
            type: DataTypes.STRING,
            allowNull:false
        }
    },
    {
        timestamps:true
    }
)
    Usuarios.associate=(models)=>{

        Usuarios.hasMany(models.Publication,{foreignKey:"UserId",as:"publications"})

        Usuarios.belongsToMany(models.Usuarios, {
        through: "Followers",
        as: "FollowAs",      // A quién sigo yo
        foreignKey: "followerId",
        otherKey: "followedId",
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
        });

        Usuarios.belongsToMany(models.Usuarios, {
        through: "Followers",
        as: "FollowersAs",      // Quiénes me siguen a mí
        foreignKey: "followedId",
        otherKey: "followerId",
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
        });

        Usuarios.belongsToMany(models.Publication,{

        through:"PublicationLike",
        as:"PublicationLikedAs",
        foreignKey:"UserId",
        otherKey:"PublicationId",
        onDelete:"CASCADE"
        })

    }

    return Usuarios

}



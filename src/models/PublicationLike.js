module.exports=(sequelize,DataTypes)=>{

    const publicationlike= sequelize.define("publicationlike",{
 
    tableName: "publicationlike",
    timestamps: false,

    indexes: [
    {
        unique: true,
        fields: ["UserId", "PublicationId"]
    }
    ]
    
})

   return publicationlike
    

}
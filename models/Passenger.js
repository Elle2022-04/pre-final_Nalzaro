module.exports =(sequelize, DataTypes) => {
    const Passenger = sequelize.define("Passenger", {
        full_name: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,

        },
    });

    Passenger.associate= (models) => {
        Passenger.belongsTo(models.Booking);
        Passenger.hasMany(models.Booking);
       
    };
    return Passenger;
};
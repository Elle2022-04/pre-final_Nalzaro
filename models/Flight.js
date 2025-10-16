module.exports =(sequelize, DataTypes) => {
    const Passenger = sequelize.define("Passenger", {
        flight_number: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        departure: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        arrival: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        available_seats: {
            type: DataTypes.INT,
            allowNull: false,
        },
        price: {
            type: DataTypes.DECIMAL,
            allowNull: false,
        },
    
    });

    Flight.associate= (models) => {
    Flight.belongsTo(models.Booking);
    Flight.hasMany(models.Booking);
    };
    return Flight;
};
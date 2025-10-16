module.exports =(sequelize, DataTypes) => {
    const Booking = sequelize.define("Booking", {
        booking_date: {
            type: DataTypes.DATE,
            allowNull: false,

        },
        seat_number: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        status: {
            type: DataTypes.STRING,
            allowNull: false,

        },
    });

    Booking.associate= (models) => {
        Booking.belongsTo(models.Passenger);
    };
    return Booking;
};
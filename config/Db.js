const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect('mongodb+srv://HarshVekariya:HarshVekariya@cluster0.e3uqskg.mongodb.net/TicketBookingBacked', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
}
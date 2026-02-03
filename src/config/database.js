const mongoose = require("mongoose")

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://bindund22_db_user:GI6LMlCQqIhEyCzb@tinderdev.95pkymh.mongodb.net/devTinder")
}

module.exports = connectDB
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connectDB = async () => {


  try {
    // MongoDB connection URI - replace with your actual MongoDB URI
      const connection = await mongoose.connect('mongodb://localhost:27017/ojis', {
         useNewUrlParser: true,
         useUnifiedTopology: true,
     });
    // const connection = await mongoose.connect(process.env.MONGO_URI);



    console.log(`MongoDB Connected: ${connection.connection.host}`);

    const connectionState = mongoose.connection.readyState;
    if (connectionState === 1) {
      console.log('Database connection is successful!');
      const indexes = await mongoose.connection.db.collection('users').indexes();

      const usernameIndex = indexes.find(index => index.name === 'username');
      if (usernameIndex) {
        // await mongoose.connection.db.collection('users').dropIndex('username');
        // console.log('Dropped index: username');
      } else {
        // console.log('Index username_1 not found. Nothing to drop.');
      }

    } else {
      console.log('Database connection is not established yet.');
    }
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

export default connectDB;

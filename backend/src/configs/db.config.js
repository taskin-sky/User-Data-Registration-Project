import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      `mongodb+srv://taskinmubassir_db_user:scfZ0tmx1PWsw9bq@cluster0.qdu76dt.mongodb.net/?appName=Cluster0`
    );
    console.log(`✅ DB Connected - Name: ${conn.connection.name}`);
  } catch (error) {
    console.log('DB connection error', error);
  }
};

export default connectDB;

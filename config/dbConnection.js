import mongoose from "mongoose";

const dbConnection = async()=>{
    try{
      const connection =  await mongoose.connect('mongodb://127.0.0.1:27017/authentication');
       if(connection){
        console.log('database connected')
       }

    }catch(err){
        console.log(`db connection error ${err}`);
    }
}

export default dbConnection;
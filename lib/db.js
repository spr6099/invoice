import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  throw new Error(" Please define the MONGODB_URI ");
}

let cached = global.mongoose || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: "sales",
      })
      .then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

// import mongoose from "mongoose";

// export async function connectDB() {
//   const MONGODB_URI = process.env.MONGODB_URI;
//   console.log(MONGODB_URI);
//   if (!MONGODB_URI) {
//     throw new Error(" Please define the MONGODB_URI ");
//   }

//   try {
//     await mongoose.connect(MONGODB_URI);
//     console.log("db connected succesfully");
//   } catch (error) {
//     console.error(error);
//   }
// }

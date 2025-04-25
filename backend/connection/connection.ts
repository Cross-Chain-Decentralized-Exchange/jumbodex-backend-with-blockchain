// import mongoose from "mongoose";
// import { configDotenv } from "dotenv";

// configDotenv();

// const { MONGODB_URI, MONGO_INITDB_ROOT_PASSWORD } = process.env;

// const connectionWithMongo = (): void => {

//     try {

//         let mongo_url: string = MONGODB_URI?.replace("<Password>", MONGO_INITDB_ROOT_PASSWORD!) as string;

//         mongoose.connect(mongo_url)
//         .then(() => console.log("Database Connected Successfully"))
//         .catch((e) => console.log("Some Error Occurred While Connecting With Database", e))


//     } catch (error) {

//         console.log(error);

//     }

// }

// export default connectionWithMongo;


import { configDotenv } from "dotenv";
import {Pool} from "pg";


configDotenv();


const pool = new Pool({

    connectionString: process?.env?.POSTGRESS_CONNECTION_URL

})


pool?.on("connect", () => {

    console.log("Database Connected Successfully");

})

export default pool;


import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv();

const { MONGODB_URI, MONGO_INITDB_ROOT_PASSWORD } = process.env;

const connectionWithMongo = (): void => {

    try {

        let mongo_url: string = MONGODB_URI?.replace("<Password>", MONGO_INITDB_ROOT_PASSWORD!) as string;

        mongoose.connect(mongo_url)
        .then(() => console.log("Database Connected Successfully"))
        .catch((e) => console.log("Some Error Occurred While Connecting With Database", e))


    } catch (error) {

        console.log(error);

    }

}

export default connectionWithMongo;





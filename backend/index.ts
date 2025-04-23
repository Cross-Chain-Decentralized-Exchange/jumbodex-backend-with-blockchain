import app from "./src/app";
import { configDotenv } from "dotenv";
import startListenersForAllChains  from "./src/utils/listeners/event.listener";
import connectionWithMongo from "./connection/connection";

configDotenv();

const PORT: number = Number(process.env.PORT) || 8000;

connectionWithMongo();

app.listen(PORT, () => {
  console.log(`🚀 API server listening on http://localhost:${PORT}`);
});


setInterval(() => startListenersForAllChains(), 10000);
  




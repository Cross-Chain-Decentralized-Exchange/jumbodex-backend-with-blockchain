import app from "./src/app";
import { configDotenv } from "dotenv";
import startListenersForAllChains  from "./src/utils/listeners/event.listener";


configDotenv();

const PORT: number = Number(process.env.PORT) || 8000;

app.listen(PORT, () => {
  console.log(`🚀 API server listening on http://localhost:${PORT}`);
});


// setInterval(() => listenToTokenLocked("flow"), 30000);


startListenersForAllChains();
  




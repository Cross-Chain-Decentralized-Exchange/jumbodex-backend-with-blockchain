import {Router} from "express";
const router = Router();


import {burnWrappedToken, getBridgeStatus, mintWrappedToken} from "../../controllers/bridge.controllers";

router.post("/mint", mintWrappedToken);

router.post("/burn", burnWrappedToken);

router.get("/status/:nonce", getBridgeStatus);

export default router;


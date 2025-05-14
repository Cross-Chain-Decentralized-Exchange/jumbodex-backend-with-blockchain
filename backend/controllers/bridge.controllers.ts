import {Request, Response} from "express";

import {mintWrappedTokenService, burnWrappedTokenService, getBridgeStatusService} from "../services/bridge.service";

export const mintWrappedToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { originalToken, recipient, amount, sourceChainId, nonce } = req.body;

    const txHash = await mintWrappedTokenService({
      originalToken,
      recipient,
      amount,
      sourceChainId,
      nonce
    });

    res.status(200).json({ success: true, txHash });
  } catch (err) {
    console.error("Error in mintWrappedToken:", err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};


export const burnWrappedToken = async (req: Request, res: Response) => {
  try {
    const { wrappedToken, amount, destination, targetChainId } = req.body;

    console.log(wrappedToken , amount , destination, targetChainId , "from bridge.controller.ts line 29");

    const txHash = await burnWrappedTokenService({
      wrappedToken,
      amount,
      destination,
      targetChainId
    });

    res.status(200).json({ success: true, txHash });
  } 

  catch (err: any) {
  console.error("❌ Full burnWrappedToken error:", {
    message: err.message,
    reason: err.reason,
    code: err.code,
    stack: err.stack
  });
  res.status(500).json({ success: false, error: err.message, reason: err.reason });
}}

export const getBridgeStatus = async (req: Request, res: Response) => {
  try {
    const nonce = req.params.nonce;
    const status = await getBridgeStatusService(Number(nonce));
    res.status(200).json({ success: true, status });
  } catch (err) {
    console.error("Error in getBridgeStatus:", err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};


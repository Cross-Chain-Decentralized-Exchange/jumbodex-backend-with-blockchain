import jwt from "jsonwebtoken";
import { Request } from "express";
import {Document} from "mongoose";

export interface ChainConfig {
    rpc: string;
    contracts?: Record<string, string>;
    chainId?: number;
}


export interface AuthenticatedUser extends Request{

  user?: string | jwt.JwtPayload;

}


export interface UserBridgeStats extends Document{

    userAddress: String,
    totalBridged: String,
    lastToken: String,
    sourceChainId: number,
    destinationChainId: number,
    lastNonce: number,
    lastTxHash: String,
    lastUpdated: Date,
    lastProcessedNonce: number

}


export interface EventDetails{

  token: `0x${string}`,
  sender: `0x${string}`,
  recipient: `0x${string}`,
  amount: bigint,
  nonce: number,
  timestamp: string,
  sourceChainId: number,
  destinationChainId: number

}






import jwt from "jsonwebtoken";
import { Request } from "express";

export interface ChainConfig {
    rpc: string;
    contracts?: Record<string, string>;
}


export interface AuthenticatedUser extends Request{

  user?: string | jwt.JwtPayload;

}


export interface UserBridgeStats{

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




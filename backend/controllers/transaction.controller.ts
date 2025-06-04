import { PrismaClient, TransactionStatus } from "@prisma/client";
import {Request, Response} from "express";

const prisma = new PrismaClient();


export const addNewTransaction = async(req: Request, res: Response): Promise<void> => {

    try {
        
        const {transactionHash, nonce, amount} = req.body;

        if(!transactionHash || !nonce || !amount){

            res?.status(400)?.json({

                status: "failed",
                success: false,
                message: "Please Provide All Data"

            })

            return;

        }

        const newTransaction = await prisma.transactionTracker?.create({

            data: {

                amount: amount,
                transactionHash,
                nonce,
                status: TransactionStatus?.submitted

            }
        })

        if(!newTransaction){

            res?.status(404)?.json({

                status: "failed",
                success: false,
                message: "Failed To Create Transaction"

            })

            return;

        }

        res?.status(201)?.json({

            status: "success",
            success: true,
            data: {

                newTransaction

            }

        })  

    } catch (error) {

        console.log(error);

        res?.status(500)?.json({

            status: "failed",
            success: false,
            message: "Internal Server Error"

        })
        
    }

}


export const getTransactionStatus = async(req: Request, res: Response): Promise<void> => {

    try {

        const {transactionHash} = req.query;

        if(!transactionHash){

            res?.status(400)?.json({

                status: "failed",
                success: false,
                message: "Please Provide Transaction Hash",

            })
            
            return;

        }

        const transaction = await prisma?.transactionTracker?.findFirst({

            where: {

                transactionHash: transactionHash?.toString(),

            }

        })

        if(!transaction){

            res?.status(404)?.json({

                status: "failed",
                success: false,
                message: "There is no transaction with this hash",

            })

            return;

        }

        res?.status(200)?.json({

            status: "success",
            success: true,
            data: {

                transactionStatus: transaction?.status,

            }

        })

        
    } catch (error) {

        console.log(error);

        res?.status(500)?.json({

            status: "failed",
            success: false,
            message: "Internal Server Error"

        })
        
    }

}

export const updateTransactionHash = async(req: Request, res: Response): Promise<void> => {

    try {

        const {transactionHash , status}: {transactionHash: string , status: TransactionStatus} = req.body;

        if(!transactionHash){

            res?.status(400)?.json({

                status: "failed",
                success: false,
                message: "Please Provide Transaction Error"

            })

            return;

        }

        if(!["submitted" , "pending" , "success"]?.includes(status)){

            res?.status(400)?.json({

                status: "failed",
                success: false,
                message: "Status Must Be Submitted Or Pending Or Success"

            });

            return;
        }
        
        const isStatusUpdated = await prisma?.transactionTracker?.update({

                where: {

                    transactionHash: transactionHash?.toString(),

                },
                data: {

                    status: status,

                }

        })

        if(!isStatusUpdated){

            res?.status(404)?.json({

                status: "failed",
                success: false,
                message: "Failed To Update The Status",

            })

            return;

        }

        res?.status(200)?.json({

            status: "sucess",
            success: true,
            message: "status updated successfully",
            data: {

                isStatusUpdated,

            }

        })

    } catch (error) {

        console.log(error);

        res?.status(500)?.json({

            status: "failed",
            success: false,
            message: "Internal Server Error",

        })
        
    }

}
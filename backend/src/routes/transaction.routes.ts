import { Router } from "express";
import { addNewTransaction, getTransactionStatus, updateTransactionHash } from "../../controllers/transaction.controller";

const router = Router();

router.route("/transactions").get(getTransactionStatus)
router.route("/transactions").post(addNewTransaction)
router.route("/transactions/update").put(updateTransactionHash)


export default router;
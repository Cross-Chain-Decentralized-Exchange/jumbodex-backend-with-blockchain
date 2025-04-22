import {ethers} from "ethers";
import { configDotenv } from "dotenv";
import chains from "../../../src/config/chains.json";

configDotenv();

const getContractInstance = async(contractAddress: `${string}`, abi: {}): Promise<ethers.Contract | void> => {

    try {

        const provider = new ethers.JsonRpcProvider(chains.jumbochain.rpc);

        const signer = new ethers.Wallet(process.env.JUMBO_RELAYER_PK!, provider);

        return new ethers.Contract(contractAddress, abi as [], signer);
        
    } catch (error) {

        console.log(error)
        
    }

}

export default getContractInstance; 
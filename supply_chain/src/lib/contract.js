import { ethers } from 'ethers'
import abi from './SupplyChain2.json' // ABI from compile
const CONTRACT_ADDRESS = '0xYourContractAddress'

const provider = typeof window !== 'undefined' ? new ethers.BrowserProvider(window.ethereum) : null
const signer = provider ? provider.getSigner() : null
export const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer || provider)

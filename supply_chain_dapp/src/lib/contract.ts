import { ethers } from 'ethers'
import abi from './SupplyChain2.json' // ABI from compile
const CONTRACT_ADDRESS = '0x6f6c6a70d2f6f0f1bbd20ac041a9d19531d9c4f1'

const provider = typeof window !== 'undefined' ? new ethers.BrowserProvider(window.ethereum) : null
const signer: any | null = provider ? provider.getSigner() : null
export const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer)

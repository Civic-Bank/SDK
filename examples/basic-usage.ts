/**
 * Civic Bank SDK - Basic Usage Example
 * 
 * This example demonstrates basic SDK usage including
 * wallet connection, balance checking, and sending SOL.
 * 
 * Website: https://civicfi.online
 * Docs: https://docs.civicfi.online
 * Twitter: https://x.com/civicfi_
 */

import { CivicBank, CivicBankError, WalletNotConnectedError } from 'civic-bank-sdk';

async function main() {
  // Initialize the SDK
  const civicBank = new CivicBank({
    rpcUrl: 'https://api.mainnet-beta.solana.com',
    network: 'mainnet-beta',
    debug: true
  });

  // In a browser environment with Phantom wallet:
  // const wallet = window.solana;
  // await civicBank.connect(wallet);

  console.log('Civic Bank SDK initialized');
  console.log('Network: mainnet-beta');

  // Example: Check if wallet is connected
  if (civicBank.isConnected()) {
    // Get SOL balance
    const balance = await civicBank.getBalance();
    console.log(`Wallet balance: ${balance} SOL`);

    // Check savings balance
    const savingsBalance = await civicBank.savings.getBalance();
    console.log(`Savings balance: ${savingsBalance.total} SOL`);
    console.log(`Savings APY: ${savingsBalance.apy}%`);

    // Check staking info
    const stakingInfo = await civicBank.staking.getStakingInfo();
    console.log(`Staked amount: ${stakingInfo.stakedAmount} SOL`);
    console.log(`Staking APY: ${stakingInfo.apy}%`);
  } else {
    console.log('Wallet not connected. Please connect your wallet first.');
  }
}

main().catch(console.error);

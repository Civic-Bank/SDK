/**
 * Civic Bank SDK - Staking Pool Example
 * 
 * This example demonstrates how to interact with
 * the Staking Pool feature (8% APY).
 * 
 * Website: https://civicfi.online
 * Docs: https://docs.civicfi.online
 * Twitter: https://x.com/civicfi_
 */

import { CivicBank } from 'civic-bank-sdk';

async function stakingExample(civicBank: CivicBank) {
  console.log('=== Staking Pool Example ===\n');

  // Get current staking APY
  const apy = await civicBank.staking.getAPY();
  console.log(`Current Staking APY: ${apy}%`);

  // Get staking info
  const stakingInfo = await civicBank.staking.getStakingInfo();
  console.log(`\nYour Staking Info:`);
  console.log(`  Staked Amount: ${stakingInfo.stakedAmount} SOL`);
  console.log(`  Pending Rewards: ${stakingInfo.pendingRewards} SOL`);
  console.log(`  APY: ${stakingInfo.apy}%`);

  // Stake SOL
  const stakeAmount = 2.0;
  console.log(`\nStaking ${stakeAmount} SOL...`);
  const stakeTx = await civicBank.staking.stake(stakeAmount);
  console.log(`Staking successful! TX: ${stakeTx}`);

  // Check pending rewards
  const rewards = await civicBank.staking.getPendingRewards();
  console.log(`\nPending rewards: ${rewards} SOL`);

  // Claim rewards
  if (rewards > 0) {
    console.log('Claiming rewards...');
    const claimTx = await civicBank.staking.claimRewards();
    console.log(`Rewards claimed! TX: ${claimTx}`);
  }

  // Unstake SOL
  const unstakeAmount = 1.0;
  console.log(`\nUnstaking ${unstakeAmount} SOL...`);
  const unstakeTx = await civicBank.staking.unstake(unstakeAmount);
  console.log(`Unstaking successful! TX: ${unstakeTx}`);
}

// Usage with connected wallet:
// await stakingExample(civicBank);

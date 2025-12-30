/**
 * Civic Bank SDK - Savings Vault Example
 * 
 * This example demonstrates how to interact with
 * the Savings Vault feature (5% APY).
 * 
 * Website: https://civicfi.online
 * Docs: https://docs.civicfi.online
 * Twitter: https://x.com/civicfi_
 */

import { CivicBank, InsufficientFundsError } from 'civic-bank-sdk';

async function savingsExample(civicBank: CivicBank) {
  console.log('=== Savings Vault Example ===\n');

  // Get current APY
  const apy = await civicBank.savings.getAPY();
  console.log(`Current Savings APY: ${apy}%`);

  // Get savings balance
  const balance = await civicBank.savings.getBalance();
  console.log(`\nYour Savings Balance:`);
  console.log(`  Principal: ${balance.principal} SOL`);
  console.log(`  Interest Earned: ${balance.interest} SOL`);
  console.log(`  Total: ${balance.total} SOL`);

  // Deposit to savings
  try {
    const depositAmount = 1.0;
    console.log(`\nDepositing ${depositAmount} SOL to savings...`);
    const depositTx = await civicBank.savings.deposit(depositAmount);
    console.log(`Deposit successful! TX: ${depositTx}`);
  } catch (error) {
    if (error instanceof InsufficientFundsError) {
      console.log('Not enough SOL in wallet to deposit');
    }
  }

  // Withdraw from savings
  try {
    const withdrawAmount = 0.5;
    console.log(`\nWithdrawing ${withdrawAmount} SOL from savings...`);
    const withdrawTx = await civicBank.savings.withdraw(withdrawAmount);
    console.log(`Withdrawal successful! TX: ${withdrawTx}`);
  } catch (error) {
    if (error instanceof InsufficientFundsError) {
      console.log('Not enough balance in savings to withdraw');
    }
  }

  // Withdraw all (including interest)
  console.log('\nWithdrawing all funds from savings...');
  const withdrawAllTx = await civicBank.savings.withdrawAll();
  console.log(`Withdraw all successful! TX: ${withdrawAllTx}`);
}

// Usage with connected wallet:
// await savingsExample(civicBank);

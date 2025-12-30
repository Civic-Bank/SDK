/**
 * Civic Bank SDK - P2P Lending Example
 * 
 * This example demonstrates how to interact with
 * the P2P Lending feature.
 * 
 * Website: https://civicfi.online
 * Docs: https://docs.civicfi.online
 * Twitter: https://x.com/civicfi_
 */

import { CivicBank } from 'civic-bank-sdk';

async function lendingExample(civicBank: CivicBank) {
  console.log('=== P2P Lending Example ===\n');

  // Get available loan offers
  const offers = await civicBank.lending.getOffers();
  console.log(`Available loan offers: ${offers.length}`);

  if (offers.length > 0) {
    console.log('\nLoan Offers:');
    offers.forEach((offer, i) => {
      console.log(`  ${i + 1}. Amount: ${offer.amount} SOL`);
      console.log(`     Interest Rate: ${offer.interestRate}%`);
      console.log(`     Duration: ${offer.duration} days`);
      console.log(`     Collateral Required: ${offer.collateralRequired} SOL`);
      console.log('');
    });
  }

  // Create a loan offer (as a lender)
  console.log('Creating a new loan offer...');
  const offerId = await civicBank.lending.createOffer({
    amount: 10,
    interestRate: 5,
    duration: 30
  });
  console.log(`Loan offer created! ID: ${offerId}`);

  // Accept a loan offer (as a borrower)
  // const acceptTx = await civicBank.lending.acceptOffer('offer_id');

  // Get your active loans
  const activeLoans = await civicBank.lending.getActiveLoans();
  console.log(`\nYour active loans: ${activeLoans.length}`);

  if (activeLoans.length > 0) {
    console.log('\nActive Loans:');
    activeLoans.forEach((loan, i) => {
      console.log(`  ${i + 1}. Amount: ${loan.amount} SOL`);
      console.log(`     Interest Rate: ${loan.interestRate}%`);
      console.log(`     Repaid: ${loan.repaidAmount} SOL`);
      console.log(`     Status: ${loan.status}`);
      console.log('');
    });

    // Repay a loan
    // const repayTx = await civicBank.lending.repay('loan_id', 1.0);
  }

  // Get loan history
  const loanHistory = await civicBank.lending.getLoanHistory();
  console.log(`Loan history: ${loanHistory.length} loans`);
}

// Usage with connected wallet:
// await lendingExample(civicBank);

# Civic Bank SDK

Official JavaScript/TypeScript SDK for integrating with Civic Bank - a decentralized neo-banking platform on Solana.

[![npm version](https://badge.fury.io/js/civic-bank-sdk.svg)](https://www.npmjs.com/package/civic-bank-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

Civic Bank SDK provides easy-to-use methods for interacting with Civic Bank's decentralized financial services on Solana blockchain:

- **Savings Vault** - Earn 5% APY on deposits
- **Staking Pool** - Earn 8% APY through staking
- **P2P Lending** - Peer-to-peer lending and borrowing
- **Send/Remittance** - Instant global transfers
- **DAO Governance** - Participate in protocol decisions

## Installation

```bash
npm install civic-bank-sdk
```

or

```bash
yarn add civic-bank-sdk
```

## Quick Start

```typescript
import { CivicBank } from 'civic-bank-sdk';
import { Connection, PublicKey } from '@solana/web3.js';

// Initialize the SDK
const civicBank = new CivicBank({
  rpcUrl: 'https://api.mainnet-beta.solana.com',
  network: 'mainnet-beta'
});

// Connect wallet
await civicBank.connect(walletAdapter);

// Check savings balance
const balance = await civicBank.savings.getBalance();
console.log(`Savings balance: ${balance} SOL`);

// Deposit to savings
await civicBank.savings.deposit(1.5); // Deposit 1.5 SOL

// Withdraw from savings
await civicBank.savings.withdraw(0.5); // Withdraw 0.5 SOL
```

## Features

### Savings Vault

```typescript
// Get current APY
const apy = await civicBank.savings.getAPY();

// Get your balance
const balance = await civicBank.savings.getBalance();

// Get earned interest
const interest = await civicBank.savings.getEarnedInterest();

// Deposit SOL
await civicBank.savings.deposit(amount);

// Withdraw SOL
await civicBank.savings.withdraw(amount);

// Withdraw all (including interest)
await civicBank.savings.withdrawAll();
```

### Staking Pool

```typescript
// Get staking APY
const stakingApy = await civicBank.staking.getAPY();

// Get staked amount
const staked = await civicBank.staking.getStakedAmount();

// Get pending rewards
const rewards = await civicBank.staking.getPendingRewards();

// Stake SOL
await civicBank.staking.stake(amount);

// Unstake SOL
await civicBank.staking.unstake(amount);

// Claim rewards
await civicBank.staking.claimRewards();
```

### P2P Lending

```typescript
// Create a loan offer
await civicBank.lending.createOffer({
  amount: 10,
  interestRate: 5,
  duration: 30 // days
});

// Get available loan offers
const offers = await civicBank.lending.getOffers();

// Accept a loan offer
await civicBank.lending.acceptOffer(offerId);

// Repay loan
await civicBank.lending.repay(loanId, amount);

// Get your active loans
const loans = await civicBank.lending.getActiveLoans();
```

### Send/Remittance

```typescript
// Send SOL to address
await civicBank.send({
  to: 'recipient_wallet_address',
  amount: 1.0,
  memo: 'Payment for services'
});

// Get transaction history
const history = await civicBank.getTransactionHistory();
```

### DAO Governance

```typescript
// Get active proposals
const proposals = await civicBank.dao.getProposals();

// Get proposal details
const proposal = await civicBank.dao.getProposal(proposalId);

// Vote on proposal
await civicBank.dao.vote(proposalId, 'yes');

// Create proposal (requires minimum token holdings)
await civicBank.dao.createProposal({
  title: 'Increase savings APY',
  description: 'Proposal to increase savings vault APY from 5% to 6%',
  options: ['Approve', 'Reject']
});
```

## Configuration

```typescript
const civicBank = new CivicBank({
  // Solana RPC URL (required)
  rpcUrl: 'https://api.mainnet-beta.solana.com',
  
  // Network: 'mainnet-beta' | 'devnet' | 'testnet'
  network: 'mainnet-beta',
  
  // Custom commitment level
  commitment: 'confirmed',
  
  // Enable debug logging
  debug: false
});
```

## Wallet Integration

### Phantom Wallet

```typescript
import { CivicBank } from 'civic-bank-sdk';

const civicBank = new CivicBank({ rpcUrl: '...' });

// Connect to Phantom
if (window.solana?.isPhantom) {
  const response = await window.solana.connect();
  await civicBank.connect(window.solana);
}
```

### Solana Wallet Adapter

```typescript
import { useWallet } from '@solana/wallet-adapter-react';
import { CivicBank } from 'civic-bank-sdk';

function App() {
  const wallet = useWallet();
  const civicBank = new CivicBank({ rpcUrl: '...' });

  useEffect(() => {
    if (wallet.connected) {
      civicBank.connect(wallet);
    }
  }, [wallet.connected]);
}
```

## Error Handling

```typescript
import { CivicBankError, InsufficientFundsError } from 'civic-bank-sdk';

try {
  await civicBank.savings.withdraw(100);
} catch (error) {
  if (error instanceof InsufficientFundsError) {
    console.log('Not enough balance to withdraw');
  } else if (error instanceof CivicBankError) {
    console.log('Civic Bank error:', error.message);
  }
}
```

## Types

```typescript
interface SavingsBalance {
  principal: number;
  interest: number;
  total: number;
  apy: number;
}

interface StakingInfo {
  stakedAmount: number;
  pendingRewards: number;
  apy: number;
  lockEndTime?: Date;
}

interface LoanOffer {
  id: string;
  lender: string;
  amount: number;
  interestRate: number;
  duration: number;
  collateralRequired: number;
}

interface Proposal {
  id: string;
  title: string;
  description: string;
  creator: string;
  startTime: Date;
  endTime: Date;
  yesVotes: number;
  noVotes: number;
  status: 'active' | 'passed' | 'rejected' | 'executed';
}
```

## Examples

Check out the [examples](./examples) directory for complete working examples:

- [Basic Usage](./examples/basic-usage.ts)
- [Savings Operations](./examples/savings.ts)
- [Staking Operations](./examples/staking.ts)
- [P2P Lending](./examples/lending.ts)
- [React Integration](./examples/react-app/)

## API Reference

Full API documentation available at [docs.civicfi.online](https://docs.civicfi.online)

## Security

- All transactions require wallet signature
- Non-custodial: private keys never leave your wallet
- Smart contracts audited by reputable firms
- Open source for transparency

## Requirements

- Node.js 16+
- Solana Web3.js 1.x
- Compatible wallet (Phantom, Solflare, etc.)

## Community & Support

- **Website**: [civicfi.online](https://civicfi.online)
- **Documentation**: [docs.civicfi.online](https://docs.civicfi.online)
- **X (Twitter)**: [@civicfi_](https://x.com/civicfi_)
- **GitHub**: [github.com/civic-bank](https://github.com/civic-bank)
- **Telegram**: [t.me/civicbank_](https://t.me/civicbank_)

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.

## License

MIT License - see [LICENSE](LICENSE) for details.

---

**Disclaimer**: Civic Bank is a decentralized application. Use at your own risk. Cryptocurrency investments are subject to market risks.

Built with ❤️ by the Civic Bank Team

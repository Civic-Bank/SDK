import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js';

export interface CivicBankConfig {
  rpcUrl: string;
  network?: 'mainnet-beta' | 'devnet' | 'testnet';
  commitment?: 'processed' | 'confirmed' | 'finalized';
  debug?: boolean;
}

export interface SavingsBalance {
  principal: number;
  interest: number;
  total: number;
  apy: number;
}

export interface StakingInfo {
  stakedAmount: number;
  pendingRewards: number;
  apy: number;
  lockEndTime?: Date;
}

export interface LoanOffer {
  id: string;
  lender: string;
  amount: number;
  interestRate: number;
  duration: number;
  collateralRequired: number;
  status: 'active' | 'filled' | 'cancelled';
}

export interface Loan {
  id: string;
  borrower: string;
  lender: string;
  amount: number;
  interestRate: number;
  startTime: Date;
  endTime: Date;
  repaidAmount: number;
  status: 'active' | 'repaid' | 'defaulted';
}

export interface Proposal {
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

export interface SendOptions {
  to: string;
  amount: number;
  memo?: string;
}

export class CivicBankError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'CivicBankError';
  }
}

export class InsufficientFundsError extends CivicBankError {
  constructor(message = 'Insufficient funds') {
    super(message, 'INSUFFICIENT_FUNDS');
    this.name = 'InsufficientFundsError';
  }
}

export class WalletNotConnectedError extends CivicBankError {
  constructor() {
    super('Wallet not connected', 'WALLET_NOT_CONNECTED');
    this.name = 'WalletNotConnectedError';
  }
}

class Savings {
  private civicBank: CivicBank;

  constructor(civicBank: CivicBank) {
    this.civicBank = civicBank;
  }

  async getAPY(): Promise<number> {
    return 5.0;
  }

  async getBalance(): Promise<SavingsBalance> {
    this.civicBank.ensureConnected();
    return {
      principal: 0,
      interest: 0,
      total: 0,
      apy: 5.0
    };
  }

  async getEarnedInterest(): Promise<number> {
    const balance = await this.getBalance();
    return balance.interest;
  }

  async deposit(amount: number): Promise<string> {
    this.civicBank.ensureConnected();
    if (amount <= 0) {
      throw new CivicBankError('Amount must be greater than 0');
    }
    this.civicBank.log(`Depositing ${amount} SOL to savings`);
    return 'transaction_signature';
  }

  async withdraw(amount: number): Promise<string> {
    this.civicBank.ensureConnected();
    if (amount <= 0) {
      throw new CivicBankError('Amount must be greater than 0');
    }
    this.civicBank.log(`Withdrawing ${amount} SOL from savings`);
    return 'transaction_signature';
  }

  async withdrawAll(): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log('Withdrawing all SOL from savings');
    return 'transaction_signature';
  }
}

class Staking {
  private civicBank: CivicBank;

  constructor(civicBank: CivicBank) {
    this.civicBank = civicBank;
  }

  async getAPY(): Promise<number> {
    return 8.0;
  }

  async getStakedAmount(): Promise<number> {
    this.civicBank.ensureConnected();
    return 0;
  }

  async getPendingRewards(): Promise<number> {
    this.civicBank.ensureConnected();
    return 0;
  }

  async getStakingInfo(): Promise<StakingInfo> {
    this.civicBank.ensureConnected();
    return {
      stakedAmount: 0,
      pendingRewards: 0,
      apy: 8.0
    };
  }

  async stake(amount: number): Promise<string> {
    this.civicBank.ensureConnected();
    if (amount <= 0) {
      throw new CivicBankError('Amount must be greater than 0');
    }
    this.civicBank.log(`Staking ${amount} SOL`);
    return 'transaction_signature';
  }

  async unstake(amount: number): Promise<string> {
    this.civicBank.ensureConnected();
    if (amount <= 0) {
      throw new CivicBankError('Amount must be greater than 0');
    }
    this.civicBank.log(`Unstaking ${amount} SOL`);
    return 'transaction_signature';
  }

  async claimRewards(): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log('Claiming staking rewards');
    return 'transaction_signature';
  }
}

class Lending {
  private civicBank: CivicBank;

  constructor(civicBank: CivicBank) {
    this.civicBank = civicBank;
  }

  async createOffer(params: {
    amount: number;
    interestRate: number;
    duration: number;
  }): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log(`Creating loan offer: ${params.amount} SOL at ${params.interestRate}%`);
    return 'offer_id';
  }

  async getOffers(): Promise<LoanOffer[]> {
    return [];
  }

  async getOffer(offerId: string): Promise<LoanOffer | null> {
    return null;
  }

  async acceptOffer(offerId: string): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log(`Accepting loan offer: ${offerId}`);
    return 'transaction_signature';
  }

  async cancelOffer(offerId: string): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log(`Cancelling loan offer: ${offerId}`);
    return 'transaction_signature';
  }

  async repay(loanId: string, amount: number): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log(`Repaying ${amount} SOL for loan: ${loanId}`);
    return 'transaction_signature';
  }

  async getActiveLoans(): Promise<Loan[]> {
    this.civicBank.ensureConnected();
    return [];
  }

  async getLoanHistory(): Promise<Loan[]> {
    this.civicBank.ensureConnected();
    return [];
  }
}

class DAO {
  private civicBank: CivicBank;

  constructor(civicBank: CivicBank) {
    this.civicBank = civicBank;
  }

  async getProposals(): Promise<Proposal[]> {
    return [];
  }

  async getProposal(proposalId: string): Promise<Proposal | null> {
    return null;
  }

  async vote(proposalId: string, vote: 'yes' | 'no'): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log(`Voting ${vote} on proposal: ${proposalId}`);
    return 'transaction_signature';
  }

  async createProposal(params: {
    title: string;
    description: string;
    options?: string[];
  }): Promise<string> {
    this.civicBank.ensureConnected();
    this.civicBank.log(`Creating proposal: ${params.title}`);
    return 'proposal_id';
  }
}

export class CivicBank {
  private config: CivicBankConfig;
  private connection: Connection;
  private wallet: any = null;
  private publicKey: PublicKey | null = null;

  public savings: Savings;
  public staking: Staking;
  public lending: Lending;
  public dao: DAO;

  constructor(config: CivicBankConfig) {
    this.config = {
      network: 'mainnet-beta',
      commitment: 'confirmed',
      debug: false,
      ...config
    };

    this.connection = new Connection(config.rpcUrl, this.config.commitment);
    
    this.savings = new Savings(this);
    this.staking = new Staking(this);
    this.lending = new Lending(this);
    this.dao = new DAO(this);
  }

  async connect(wallet: any): Promise<void> {
    if (!wallet) {
      throw new CivicBankError('Wallet adapter is required');
    }
    
    this.wallet = wallet;
    
    if (wallet.publicKey) {
      this.publicKey = wallet.publicKey;
    } else if (wallet.connected && wallet.publicKey) {
      this.publicKey = wallet.publicKey;
    }
    
    this.log('Wallet connected');
  }

  disconnect(): void {
    this.wallet = null;
    this.publicKey = null;
    this.log('Wallet disconnected');
  }

  isConnected(): boolean {
    return this.wallet !== null && this.publicKey !== null;
  }

  getPublicKey(): PublicKey | null {
    return this.publicKey;
  }

  getConnection(): Connection {
    return this.connection;
  }

  ensureConnected(): void {
    if (!this.isConnected()) {
      throw new WalletNotConnectedError();
    }
  }

  async getBalance(): Promise<number> {
    this.ensureConnected();
    const balance = await this.connection.getBalance(this.publicKey!);
    return balance / LAMPORTS_PER_SOL;
  }

  async send(options: SendOptions): Promise<string> {
    this.ensureConnected();
    
    const { to, amount, memo } = options;
    
    if (amount <= 0) {
      throw new CivicBankError('Amount must be greater than 0');
    }

    const recipientPubkey = new PublicKey(to);
    
    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: this.publicKey!,
        toPubkey: recipientPubkey,
        lamports: amount * LAMPORTS_PER_SOL
      })
    );

    this.log(`Sending ${amount} SOL to ${to}`);
    
    const signature = await this.wallet.signAndSendTransaction(transaction);
    return signature;
  }

  async getTransactionHistory(): Promise<any[]> {
    this.ensureConnected();
    const signatures = await this.connection.getSignaturesForAddress(this.publicKey!);
    return signatures;
  }

  log(message: string): void {
    if (this.config.debug) {
      console.log(`[CivicBank] ${message}`);
    }
  }
}

export default CivicBank;

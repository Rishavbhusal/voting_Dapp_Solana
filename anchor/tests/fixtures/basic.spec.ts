import * as anchor from '@coral-xyz/anchor';
import { Program } from '@coral-xyz/anchor';
import { VotingDapp } from "../../target/types/voting_dapp";
import { PublicKey, SystemProgram } from '@solana/web3.js';
import {BankrunProvider, startAnchor} from "anchor-bankrun";
import { expect } from 'chai';
const IDL = require('../../target/idl/voting_dapp.json');


// const IDL = require ('../target/idl/voting_dapp.json');

const votingAddress = new PublicKey("4vfSGHPb8zLrSmXJsEc9DM6sjSo2dZpfUncJjzRfuvpC");


describe("voting",()=>{
let context;
let provider;
anchor.setProvider(anchor.AnchorProvider.env());
let votingProgram = anchor.workspace.VotingDapp as Program<VotingDapp> ;

    before(async()=>{
  // context =await startAnchor("",[{name:"voting_dapp", programId:votingAddress}], []);
  //  provider = new BankrunProvider(context);

  //  votingProgram = new Program<VotingDapp>(
  //   IDL,
  //   provider,
  // );
})

  it("Initialize Poll", async()=>{
await votingProgram.methods.poll(
  new anchor.BN(1),
  "Who is your favourite Prime minister?",
  new anchor.BN(0),
  new anchor.BN(1763971188),
).rpc();
const [pollAddress] = PublicKey.findProgramAddressSync(
  [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
  votingAddress,
)

const poll = await votingProgram.account.pollAccount.fetch(pollAddress);
console.log(poll);

expect(poll.pollId.toNumber()).equal(1);
expect(poll.description).equal("Who is your favourite Prime minister?" );
expect(poll.pollStart.toNumber()).lessThan(poll.pollEnd.toNumber());
});
it("initialize candidate", async()=>{
await votingProgram.methods.initializeCandidate(
  "Kpbaa",
  new anchor.BN(1),
).rpc();
await votingProgram.methods.initializeCandidate(
  "Prachanda",
  new anchor.BN(1),

).rpc();

const [prachandaAddress] = PublicKey.findProgramAddressSync(
  [new anchor.BN(1).toArrayLike(Buffer,"le", 8),Buffer.from("Prachanda")],
  votingAddress,
);
const prachandaCandidate = await votingProgram.account.candidate.fetch(prachandaAddress);
console.log(prachandaCandidate);

expect(prachandaCandidate.candidateVotes.toNumber()).equal(0);

const [kpAddress] = PublicKey.findProgramAddressSync(
  [new anchor.BN(1).toArrayLike(Buffer,"le",8),Buffer.from("Kpbaa")],
  votingAddress,
);

const kpbaaCandidate = await votingProgram.account.candidate.fetch(kpAddress);
console.log(kpbaaCandidate);

expect(kpbaaCandidate.candidateVotes.toNumber()).equal(0);
});

it('vote',async()=>{
  await votingProgram.methods.vote(
    "Kpbaa",
    new anchor.BN(1)
  ).rpc();
const [kpbaaAdress] = PublicKey.findProgramAddressSync(
  [new anchor.BN(1).toArrayLike(Buffer, "le",8),Buffer.from("Kpbaa")],
  votingAddress,
);
const Kpbaacandidte = await votingProgram.account.candidate.fetch(kpbaaAdress);
console.log(Kpbaacandidte);
expect(Kpbaacandidte.candidateVotes.toNumber()).equal(1);
})

});
 




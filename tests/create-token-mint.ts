import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { CreateTokenMint } from "../target/types/create_token_mint";
import { Keypair } from "@solana/web3.js";

describe("create-token-mint", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.createTokenMint as Program<CreateTokenMint>;
  const payer = provider.wallet as anchor.Wallet;

  const metadata = {
    name: 'Solana Gold',
    symbol: 'GOLDSOL',
    uri: 'https://raw.githubusercontent.com/solana-developers/program-examples/new-examples/tokens/tokens/.assets/spl-token.json',
  };

  it("Creates a token mint !", async () => {
    const mintKeypair = new Keypair();


    const tx = await program.methods
    .createTokenMint(0, metadata.name, metadata.symbol, metadata.uri).accounts({
      payer: payer.publicKey,
      mintAccount: mintKeypair.publicKey
    })
    .signers([mintKeypair])
    .rpc();

    console.log("Creating mint was successful !");
    console.log("Mint address -> ", mintKeypair.publicKey)
    console.log("Your transaction signature -> ", tx);
  });

  it("Creates a NFT !", async () => {
    const mintKeypair = new Keypair();


    const tx = await program.methods
    .createTokenMint(9, metadata.name, metadata.symbol, metadata.uri).accounts({
      payer: payer.publicKey,
      mintAccount: mintKeypair.publicKey
    })
    .signers([mintKeypair])
    .rpc();

    console.log("Creating NFT was successful !");
    console.log("NFT address -> ", mintKeypair.publicKey)
    console.log("Your transaction signature -> ", tx);
  });
});

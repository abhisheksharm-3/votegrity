# Votegrity

A prototype voting app where accounts and voter details live in Appwrite and votes go to a Solidity contract through MetaMask.

**Never use this for a real election.** It was never finished or audited, votes are not anonymous, and one person can vote from many wallets.

[votegrity.vercel.app](https://votegrity.vercel.app) still shows the landing, about and how-to-vote pages. Sign-up, login, elections and voting are closed there, and the site collects nothing.

![Landing page, December 2026](docs/home.png)

## Why it exists

I built this to learn Solidity, starting in June 2024. An election needs accounts, approvals, deadlines and a count, so it gave me a reason to connect a contract to a normal web app.

## The interesting part

`src/app/user/create-proposal/page.tsx` creates each election twice: first in the contract, then in the database. `src/hooks/useVoting.ts` does the same for each vote. Neither has a way to undo the first write if the second one fails, and most of what broke here broke in that gap.

The contract is not in this repo, only its compiled output in `src/lib/Contracts/VotingPlatform.json`. The source is in [voting-contract](https://github.com/abhisheksharm-3/voting-contract). An earlier ballot contract, from the same week I started this app, is in [voting-smart-contract](https://github.com/abhisheksharm-3/voting-smart-contract).

## What doesn't work

**Voting fails, because the contract and the database disagree on who the candidates are.**

1. `src/app/user/create-proposal/page.tsx` gives each candidate an ID in the browser and sends those IDs to the contract.
2. `createElection` in `src/actions/election-actions.ts` ignores them, makes new IDs, and saves those in the database.
3. The voting page reads candidates from the database, so `src/hooks/useVoting.ts` sends the contract an ID it has never seen.
4. The contract's `castVote` rejects it with "Invalid candidate".

The 2024 version passed the browser's IDs through to the database, so they matched. I broke it in December 2025, when I refactored the server code. Each half looks correct on its own. An ID shared by two systems should be made once and passed along, and I've left the bug in because it shows why.

Other things that never worked:

- **The deployed site had no contract to talk to.** It used `0x5FbDB2315678afecb367f032d93F642f64180aa3`, the address Hardhat gives the first contract deployed on your own machine. It was also missing the settings for elections, candidates and votes.
- **A vote could reach the contract and still show as failed.** `src/lib/store/useVotingStore.ts` calls `.toNumber()` on contract results. That is from ethers v5, and this app uses v6, so the code stops before the vote is saved to the database.
- **The contract doesn't know about approvals.** The election owner approves voters in Appwrite, but anyone can call the contract directly.
- **Next.js 14 has known security holes that were only fixed in later major versions.** Don't host this with a real backend.

Until December 2026, the server functions that read voter details and approved voters didn't check who was asking. They now take the user from the session, and only an election's owner can see or approve its voters. `src/actions/voter-actions.test.ts` covers that.

## Run it

```
npm install
npm run dev
```

It needs Node 24. Without a `.env` file you get the public site with the demo closed. `npm test` runs the access test, and `npm run build` makes the production build.

To open the rest of the app, copy `.env.example` to `.env` and fill in every value. You need:

- your own Appwrite project, with collections whose fields match `src/types/appwrite-documents.types.ts`
- the contract from voting-contract, deployed to a local Hardhat node
- MetaMask connected to that node

I checked that the app starts with a `.env` file, but not the full setup with a working Appwrite project and contract.

## History

- **23 June 2024:** first commit and landing page.
- **August 2024:** MetaMask and Appwrite accounts.
- **October and November 2024:** voter registration, elections, join codes and voting. The tag `original-2024` is the last commit from that year.
- **January 2025:** last version that deployed.
- **December 2025:** server code rewritten. The build failed on Vercel over two folders whose names differed only by case, so it never went live.
- **December 2026:** public demo closed, access checks added, invented claims removed from the site.

## Parked

I started this in June 2024 to learn Solidity, and it was a good way to get into Web3. What finally made it click was learning how contracts are deployed, that they can't be changed once they're on the chain, and how gas fees work. I found that fascinating. It stops here because it was a prototype for learning, and a voting app people could trust would be a different project. The public pages still run, the rest is closed, and the candidate ID bug is still there to read.

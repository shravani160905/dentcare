// lib/reviewsConfig.ts
import { BranchName } from "./appointmentsStore";

export interface BranchReviewConfig {
  id: string;
  branchName: BranchName;
  shortLabel: string;
  address: string;
  googleReviewUrl: string;
}

export const BRANCH_REVIEW_CONFIGS: Record<BranchName, BranchReviewConfig> = {
  "Shreeji Avenue": {
    id: "shreeji",
    branchName: "Shreeji Avenue",
    shortLabel: "Branch 1 • Shreeji Avenue (Mahatma Phule Rd)",
    address: "Shop no. 6, Shreeji Avenue-1, Mahatma Phule Road, Mulund (E)",
    googleReviewUrl: "https://share.google/VxjlnJOYIRrjzZeua",
  },
  "Sajjan Wadi": {
    id: "sajjan",
    branchName: "Sajjan Wadi",
    shortLabel: "Branch 2 • Sajjan Wadi (ITI Gate)",
    address:
      "Shop no. 1, Shopper's Paradise, Chaphekar Bandhu Marg, Mulund (E)",
    googleReviewUrl: "https://share.google/ZBC82Psl6QTGZVoLt",
  },
};
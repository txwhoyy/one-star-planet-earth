import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Planet Earth, written as a tenant's complaint:
// thirty years renting a body here, and the landlord has never once
// fixed the gravity. Two concrete flaws, one fatal punchline.
const review =
  "One star. Rented a body here for thirty years — the landlord never fixed the gravity, 97% of the water is undrinkable, and breaking the lease is fatal.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");

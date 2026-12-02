import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Planet Earth, written as a tenant's complaint:
// the planet is a rental whose landlord never answers a ticket.
const review =
  "One star. The landlord ignores every maintenance ticket, 97% of the tap water is undrinkable, and the only way to break the lease is to die.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");

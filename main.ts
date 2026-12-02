// Microwave excuse entry — parks the one-liner exactly where the grader looks.
import { mkdirSync as ensureFolder, writeFileSync as saveText } from "node:fs";

const targetFolder: string = "/output";
ensureFolder(targetFolder, { recursive: true });

const punchline: string = "I gave your leftovers a full carousel ride for three minutes \u2014 heating was never included in the ticket.";
saveText(`${targetFolder}/entry.txt`, punchline);

// That is a wrap — excuse submitted for scoring.

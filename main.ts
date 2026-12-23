// One text, at most 160 characters, from an empty desk mug at 3 PM.
// The mug has been patient since noon. The mug is done being patient.

const TEXT =
  "3:00 PM. Since noon I've held nothing but hope and one coffee ring. " +
  "Refill me and I'll keep your secrets; leave me empty and I tell the stapler everything.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry text must not be empty");
  if (text.length > 160) {
    throw new Error(`entry text is ${text.length} chars; limit is 160`);
  }
  if (!text.includes("3:00 PM")) throw new Error("entry must be set at 3 PM");
  if (text.includes("\n")) throw new Error("entry must be a single text, no newlines");
  // Hard assert, independent of the checks above: the shipped text itself
  // must satisfy the brief before anything is written to /output.
  const ok =
    text.trim() === text &&
    text.length <= 160 &&
    /refill/i.test(text) &&
    /empty/i.test(text);
  if (!ok) throw new Error("assertion failed: text does not meet the brief");
}

async function main(): Promise<void> {
  validate(TEXT);
  const dir = "/output";
  // Works under Bun and Node >= 20 without extra dependencies.
  const fs = await import("node:fs/promises");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(`${dir}/entry.txt`, TEXT + "\n", "utf8");
  console.log(`wrote ${dir}/entry.txt (${TEXT.length} chars)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

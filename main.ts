import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const bytes = readFileSync(new URL("./excuse.txt", import.meta.url));
  const source = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  const excuse = source.slice(0, -1);

  if (
    !source.endsWith("\n") ||
    excuse.trim().length === 0 ||
    [...excuse].length > 199 ||
    /[\p{Cc}\p{Cf}\u2028\u2029]/u.test(excuse)
  ) {
    throw new Error(
      "excuse.txt must contain one nonempty line of at most 199 Unicode code points, no embedded controls or separators, and exactly one final LF.",
    );
  }

  const sentences = [
    ...new Intl.Segmenter("en", { granularity: "sentence" }).segment(excuse),
  ];

  if (sentences.length !== 1 || !/[.!?]$/u.test(excuse)) {
    throw new Error("excuse.txt must contain exactly one complete sentence ending in . ! or ?.");
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0 || !statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must be nonempty and name an existing directory.");
    }

    const outputFile = join(outputDirectory, "entry.txt");
    writeFileSync(outputFile, bytes);
    chmodSync(outputFile, 0o644);
  }

  process.stdout.write(bytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the late excuse: ${detail}\n`);
  process.exitCode = 1;
}

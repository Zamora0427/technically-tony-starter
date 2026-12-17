import {
  readFileSync,
  writeFileSync,
  existsSync,
  copyFileSync,
  constants,
  lstatSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

export function validate(input) {
  const out = {};
  for (const k of "project repository description product tagline author website docs stack license header logo preview".split(
    " ",
  )) {
    const v = input[k];
    if (
      typeof v !== "string" ||
      !v.trim() ||
      v.length > 200 ||
      /[\x00-\x1f<>\[\]\\`]/.test(v)
    )
      throw Error("Invalid " + k);
    out[k] = v.trim();
  }
  if (!/^[a-z0-9][a-z0-9._-]{0,99}$/i.test(out.repository))
    throw Error("Invalid repository");
  for (const k of ["website", "docs"]) {
    const u = new URL(out[k]);
    if (
      u.protocol !== "https:" ||
      u.username ||
      u.password ||
      /[()\s]/.test(out[k])
    )
      throw Error("Use a public HTTPS URL");
    out[k] = u.href;
  }
  for (const k of ["logo", "header", "preview"])
    if (!/^assets\/[a-z0-9_/-]+\.(png|svg|webp)$/i.test(out[k]))
      throw Error("Invalid asset");
  if (!["MIT", "Apache-2.0", "UNLICENSED"].includes(out.license))
    throw Error("Review license selection");
  return out;
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const c = validate(
    JSON.parse(
      readFileSync(process.argv[2] || "examples/project.json", "utf8"),
    ),
  );
  if (
    existsSync("project.json") ||
    existsSync("STARTER.md") ||
    !lstatSync("README.md").isFile() ||
    !readFileSync("README.md", "utf8").startsWith(
      "![Technically Tony • Marketing project starter]",
    )
  )
    throw Error("Start in a fresh template root");
  for (const k of ["logo", "header", "preview"])
    if (!existsSync(c[k])) throw Error("Missing " + k);
  copyFileSync("README.md", "STARTER.md", constants.COPYFILE_EXCL);
  writeFileSync("project.json", JSON.stringify(c, null, 2) + "\n", {
    flag: "wx",
  });
  writeFileSync(
    "README.md",
    `![${c.product}](${c.header})

# ${c.project}

**${c.product}** · ${c.tagline}

${c.description}

${c.author} · ${c.repository} · ${c.stack}

[Website](${c.website}) · [Documentation](${c.docs}) · [Brand placeholder](${c.logo}) · [Social preview](${c.preview})

[Run the starter demo](STARTER.md) · [Security](SECURITY.md)

License selection for new work — ${c.license}. Confirm rights and supply applicable terms before distribution. [Original starter terms](LICENSE).
`,
  );
}


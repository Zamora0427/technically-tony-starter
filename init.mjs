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
import { createHash } from "node:crypto";

// Pin the reviewed guide, including the body. Git may check it out with CRLF.
const guideDigest = "6938a2f476b0825267cfce53cf53eabaec340b8b605ddb3af144cd85f80a02d8";

function freshTemplate() {
  const stat = path => lstatSync(path, { throwIfNoEntry: false });
  if (stat("project.json") || stat("STARTER.md")) return false;
  const guide = stat("README.md");
  if (!guide?.isFile() || guide.nlink !== 1) return false;
  const body = readFileSync("README.md", "utf8").replaceAll("\r\n", "\n");
  return createHash("sha256").update(body).digest("hex") === guideDigest;
}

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
  if (!freshTemplate())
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

[Website](${c.website}) · [Documentation](${c.docs}) · [Logo](${c.logo}) · [Social preview](${c.preview})

[Run the starter demo](STARTER.md) · [Security](SECURITY.md)

License selection for new work — ${c.license}. Confirm rights and supply applicable terms before distribution. [Original starter terms](LICENSE).
`,
  );
}

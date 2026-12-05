import { readdir, readFile } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const llmsPath = join(rootDir, "public", "llms.txt");
const distDir = join(rootDir, "dist");

async function collectJavaScriptFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectJavaScriptFiles(fullPath)));
    else if (entry.isFile() && entry.name.endsWith(".js")) files.push(fullPath);
  }
  return files;
}

function extractUrls(content) {
  return [...new Set(content.match(/https?:\/\/[^\s)<>\]]+/g) ?? [])].map((url) =>
    url.replace(/[.,;]+$/, ""),
  );
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasBuiltElementId(bundles, id) {
  const escapedId = escapeRegExp(id);
  const idProperty = new RegExp(`\\bid\\s*:\\s*["']${escapedId}["']`);
  const idAttribute = new RegExp(`\\bid\\s*=\\s*["']${escapedId}["']`);
  return bundles.some((bundle) => idProperty.test(bundle) || idAttribute.test(bundle));
}

async function main() {
  const content = await readFile(llmsPath, "utf8");
  const urls = extractUrls(content);
  if (urls.length === 0) {
    throw new Error(`No absolute HTTP(S) URLs found in ${llmsPath}`);
  }

  const htmlPath = join(distDir, "index.html");
  await readFile(htmlPath, "utf8");
  const jsFiles = await collectJavaScriptFiles(distDir);
  if (jsFiles.length === 0) {
    throw new Error(`No built JavaScript files found in ${distDir}; run the site build first`);
  }

  // Vite's SPA shell has no rendered sections in index.html. Their IDs are
  // part of the compiled JSX that creates the HTML when the page runs.
  const bundles = await Promise.all(jsFiles.map((file) => readFile(file, "utf8")));
  const failures = [];
  const warnings = [];

  for (const url of urls) {
    const parsedUrl = new URL(url);
    const id = parsedUrl.hash ? decodeURIComponent(parsedUrl.hash.slice(1)) : null;
    parsedUrl.hash = "";

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(parsedUrl, { signal: controller.signal });
      if (response.status !== 200) {
        if (parsedUrl.hostname === "app.glasspay.app" && [401, 403].includes(response.status)) {
          warnings.push(`${url} returned HTTP ${response.status}`);
          console.warn(`WARN ${url}: HTTP ${response.status} (login required)`);
        } else {
          failures.push(`${url} returned HTTP ${response.status}`);
          console.error(`FAIL ${url}: HTTP ${response.status}`);
        }
      } else {
        console.log(`OK   ${url}: HTTP 200`);
      }
    } catch (error) {
      failures.push(`${url} request failed: ${error.message}`);
      console.error(`FAIL ${url}: ${error.message}`);
    } finally {
      clearTimeout(timeout);
    }

    if (id) {
      if (hasBuiltElementId(bundles, id)) {
        console.log(`OK   ${url}: #${id} is present in the built page bundle`);
      } else {
        failures.push(`${url} references missing built element id "${id}"`);
        console.error(`FAIL ${url}: #${id} is missing from the built page bundle`);
      }
    }
  }

  if (failures.length > 0) {
    console.error(`\n${failures.length} llms.txt link check failure(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(
    `\nChecked ${urls.length} URL(s); all HTTP links and anchors passed` +
      (warnings.length ? ` with ${warnings.length} app warning(s).` : "."),
  );
}

main().catch((error) => {
  console.error(`llms.txt link check failed: ${error.message}`);
  process.exitCode = 1;
});

#!/usr/bin/env node

import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import HTMLtoJSX from "htmltojsx"; // ✅ FIX: switch to htmltojsx package
import { JSDOM } from "jsdom";
import https from "https";

const url = process.argv[2];
if (!url) {
  console.error("❌ Please provide a website URL. Example: node copy-ui.js https://example.com");
  process.exit(1);
}

const reactAppPath = process.cwd();
const appFile = path.join(reactAppPath, "src", "App.jsx");
const assetsFolder = path.join(reactAppPath, "public", "assets");

if (!fs.existsSync(assetsFolder)) fs.mkdirSync(assetsFolder);

async function downloadFile(fileUrl, filePath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filePath);
    https
      .get(fileUrl, (response) => {
        response.pipe(file);
        file.on("finish", () => file.close(resolve));
      })
      .on("error", (err) => reject(err));
  });
}

(async () => {
  try {
    console.log(`🌍 Fetching ${url} ...`);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch page: ${response.status}`);
    let html = await response.text();

    const dom = new JSDOM(html);
    const doc = dom.window.document;

    // Download images
    const imgs = [...doc.querySelectorAll("img")];
    for (const img of imgs) {
      if (!img.src.startsWith("http")) continue;
      const filename = path.basename(new URL(img.src).pathname);
      const localPath = `/assets/${filename}`;
      try {
        await downloadFile(img.src, path.join(assetsFolder, filename));
        img.src = localPath;
      } catch {
        console.warn(`⚠️ Could not download ${img.src}`);
      }
    }

    // Remove <script> tags
    html = doc.documentElement.outerHTML.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");

    console.log("🔄 Converting HTML to JSX ...");
    const converter = new HTMLtoJSX({ createClass: false });
    const jsx = converter.convert(html);

    console.log(`💾 Writing to ${appFile}`);
    const reactCode = `export default function App() {
  return (
    <>
${jsx}
    </>
  );
}
`;
    fs.writeFileSync(appFile, reactCode, "utf-8");

    console.log("✅ Done! Your UI has been copied into src/App.jsx");
    console.log("🚀 Run your React app with: npm start");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
})();
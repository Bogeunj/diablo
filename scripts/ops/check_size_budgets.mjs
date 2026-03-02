import fs from "node:fs";
import path from "node:path";

const budgetPath = path.resolve("ops/budgets/size-budgets.json");
const budget = JSON.parse(fs.readFileSync(budgetPath, "utf-8"));

const walkDir = (dir) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkDir(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
};

const sizeOfFile = (filePath) => fs.statSync(filePath).size;

const sizeOfDir = (dirPath, extensions = []) => {
  const files = walkDir(dirPath);
  const filtered = extensions.length
    ? files.filter((file) =>
        extensions.includes(path.extname(file).toLowerCase())
      )
    : files;
  return filtered.reduce((total, file) => total + sizeOfFile(file), 0);
};

const failures = [];
for (const entry of budget.entries || []) {
  let size = 0;
  if (entry.type === "file") {
    size = sizeOfFile(entry.path);
  } else if (entry.type === "dir") {
    size = sizeOfDir(entry.path, entry.extensions || []);
  } else {
    failures.push(`Unknown budget entry type: ${entry.label || entry.path}`);
    continue;
  }

  if (size > entry.maxBytes) {
    failures.push(
      `${entry.label || entry.path} exceeds budget: ${size} > ${entry.maxBytes}`
    );
  }
}

if (failures.length) {
  throw new Error(`Size budget checks failed:\n${failures.join("\n")}`);
}

console.log("Size budgets verified.");

import { mkdir, readFile, unlink, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const STORAGE_ROOT = path.join(process.cwd(), "storage", "uploads");

export async function saveUploadedFile(transactionId: string, buffer: Buffer) {
  const dir = path.join(STORAGE_ROOT, transactionId);
  await mkdir(dir, { recursive: true });
  const key = `${transactionId}/${randomUUID()}`;
  await writeFile(path.join(STORAGE_ROOT, key), buffer);
  return key;
}

export async function readStoredFile(storageKey: string) {
  const filePath = resolveStoredPath(storageKey);
  return readFile(filePath);
}

export async function deleteStoredFile(storageKey: string) {
  const filePath = resolveStoredPath(storageKey);
  await unlink(filePath).catch(() => undefined);
}

function resolveStoredPath(storageKey: string) {
  const filePath = path.join(STORAGE_ROOT, storageKey);
  const normalizedRoot = path.normalize(STORAGE_ROOT + path.sep);
  const normalizedPath = path.normalize(filePath);
  if (!normalizedPath.startsWith(normalizedRoot)) {
    throw new Error("Invalid storage key");
  }
  return normalizedPath;
}

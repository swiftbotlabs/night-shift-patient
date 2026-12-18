import { randomBytes } from "node:crypto";

/** Receipt tokens are printed on the paper receipt and used to look a tab up later. */
export function newReceiptToken() {
  return "rcpt_" + randomBytes(16).toString("hex");
}

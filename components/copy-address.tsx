"use client";

import { useState } from "react";
import { email } from "@/lib/links";

export function CopyAddress() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Address copied");
    } catch {
      setStatus("Select the email address to copy it manually.");
    }
  }
  return <>
    <button className="outlined" onClick={copy}>Copy address</button>
    <small role="status">{status}</small>
  </>;
}

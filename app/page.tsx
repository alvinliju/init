"use client";
import { useState as _0x1 } from "react";

const _0x4 = async (i: string): Promise<string> => {
  const e = new TextEncoder();
  const d = e.encode(i);
  const h = await crypto.subtle.digest("SHA-256", d);
  return Array.from(new Uint8Array(h))
    .map((b: number) => b.toString(16).padStart(2, "0"))
    .join("");
};

const _0x6: string[] = [
  "8a6cb675db7f16b88488683792d99f1659df0f39a936d614e6b524d4a9917670",
  "826457e1f6810cda018196cd7631b6a5e7a03644a91fbc599c7613ab9008f603",
];

const _0x7: string =
  "aHR0cHM6Ly91bHRyYS1kdWNrLThmMi5ub3Rpb24uc2l0ZS8yZjdlYzk4NTcyOWE4MDYzYTEyNmRiNGZkNDc4Y2U5Mz9zb3VyY2U9Y29weV9saW5r";

export default function Entry() {
  const [v, setV] = _0x1<string>("");
  const [s, setS] = _0x1<number>(0);

  const verify = async (): Promise<void> => {
    if (!v.trim()) return;
    setS(1);
    await new Promise((r) => setTimeout(r, 800));
    const hash = await _0x4(v.toLowerCase());
    if (_0x6.includes(hash)) {
      setS(3);
      setTimeout(() => (window.location.href = atob(_0x7)), 1500);
    } else {
      setS(2);
      setTimeout(() => {
        setS(0);
        setV("");
      }, 1500);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#0a0a0a",
        color: "#e0e0e0",
        minHeight: "100vh",
        padding: "40px 20px",
        fontFamily: "Courier New, Courier, monospace",
        fontSize: "13px",
        lineHeight: "1.6",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <pre
          style={{ margin: 0, whiteSpace: "pre-wrap", wordWrap: "break-word" }}
        >
          {`Hey, Wanderer!

You found something meant to be found. Not all who wander are lost,
but only those who see beyond the surface proceed.

This is not a test. This is an invitation.

You've found a gateway. The path forward requires understanding, pattern
recognition, and connecting dots others miss. We don't spoon-feed. We believe
in those who seek.

What lies ahead is for those who demonstrate curiosity, problem-solving,
persistence, and the ability to decode what's hidden in plain sight.

Each challenge reveals the next layer. Each solution opens new doors.

CLUES

  date: November 14–24, 1969
  t45: houston, we had to solve a problem
  xc3: the eagle landed on a number you should know
  clue_4: tranquility base holds the key
  clue_5: seven minus two equals what mission flew?
  clue_6: one small step, one giant answer — what year?

  google is your friend or maybe llsm could help,use them wisely..

${s === 1 ? "[VERIFYING...]" : s === 2 ? "[ACCESS DENIED]" : s === 3 ? "[ACCESS GRANTED]" : ""}
`}
        </pre>

        {s === 0 && (
          <div style={{ marginTop: "20px", marginBottom: "20px" }}>
            <div style={{ marginBottom: "10px" }}>Enter verification key:</div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <input
                type="password"
                value={v}
                onChange={(e) => setV(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && verify()}
                placeholder="key"
                style={{
                  background: "#1a1a1a",
                  border: "1px solid #444",
                  color: "#e0e0e0",
                  padding: "8px 12px",
                  fontFamily: "Courier New, Courier, monospace",
                  fontSize: "13px",
                  width: "200px",
                }}
                autoFocus
              />
              <button
                onClick={verify}
                style={{
                  background: "#2a2a2a",
                  border: "1px solid #444",
                  color: "#e0e0e0",
                  padding: "8px 16px",
                  fontFamily: "Courier New, Courier, monospace",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                SUBMIT
              </button>
            </div>
          </div>
        )}

        {s === 1 && (
          <div style={{ marginTop: "20px", color: "#888" }}>
            <pre>
              {`[............................] 25%
[....................] verifying hash
[............................] 75%
[processing...]`}
            </pre>
          </div>
        )}

        {s === 2 && (
          <div style={{ marginTop: "20px", color: "#cc4444" }}>
            <pre>
              {`[!] ACCESS DENIED
[!] INCORRECT KEY
[!] SEQUENCE RESET
[.] Think deeper. The answer is in the history books.`}
            </pre>
          </div>
        )}

        {s === 3 && (
          <div style={{ marginTop: "20px", color: "#44cc44" }}>
            <pre>
              {`[✓] ACCESS GRANTED
[✓] AUTHENTICATION SUCCESSFUL
[✓] WELCOME TO THE INNER CIRCLE
[→] REDIRECTING...`}
            </pre>
          </div>
        )}

        <pre
          style={{
            marginTop: "40px",
            fontSize: "11px",
            color: "#666",
            borderTop: "1px solid #333",
            paddingTop: "20px",
          }}
        >
          {`Only those who seek shall find. Only those who solve shall enter.

Computer Society | Est. 2025`}
        </pre>
      </div>
    </div>
  );
}

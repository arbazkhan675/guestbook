"use client";

import { useEffect, useState } from "react";

type MessageRow = {
  id: number;
  name: string;
  message: string;
  created_at: string;
};

export default function Home() {
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function load() {
    const res = await fetch("/api/messages");
    const json = await res.json();
    setMessages(json.messages ?? []);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Sending...");

    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message }),
    });

    const json = await res.json();

    if (!res.ok) {
      setStatus(json.error ?? "Something went wrong");
      return;
    }

    setName("");
    setMessage("");
    setStatus("Sent ✅");
    await load();
    setTimeout(() => setStatus(""), 800);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main style={{ maxWidth: 640, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 32, fontWeight: 700 }}>Guestbook</h1>
      <p>
        Frontend (this page) → Backend (/api/messages) → Supabase Postgres
      </p>

      <form onSubmit={submit} style={{ display: "grid", gap: 8, marginTop: 16 }}>
        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 10, border: "1px solid #ccc", borderRadius: 8 }}
        />

        <textarea
          placeholder="Your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          style={{ padding: 10, border: "1px solid #ccc", borderRadius: 8 }}
        />

        <button
          type="submit"
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid #000",
            cursor: "pointer",
          }}
        >
          Send
        </button>

        {status ? <small>{status}</small> : null}
      </form>

      <hr style={{ margin: "24px 0" }} />

      <h2 style={{ fontSize: 20, fontWeight: 600 }}>Messages</h2>
      <ul style={{ display: "grid", gap: 10, padding: 0, listStyle: "none" }}>
        {messages.map((m) => (
          <li
            key={m.id}
            style={{
              border: "1px solid #eee",
              borderRadius: 10,
              padding: 12,
            }}
          >
            <div style={{ fontWeight: 700 }}>{m.name}</div>
            <div>{m.message}</div>
            <small style={{ color: "#666" }}>
              {new Date(m.created_at).toLocaleString()}
            </small>
          </li>
        ))}
      </ul>
    </main>
  );
}
"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StarField } from "@/components/ui/StarField";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

// NOTE: this writes to nothing yet — there is no live Firestore to persist
// to (see src/lib/backend.ts). What it does today: generates a correctly
// shaped ChapterMeta object you can paste into src/data/timeline.ts, and a
// ChapterContent starter you can paste into src/data/chapters/. Once
// Firestore is live, wire the "Save" button to a real write call here.

export default function AdminPage() {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [era, setEra] = useState("");
  const [tagline, setTagline] = useState("");
  const [yearLabel, setYearLabel] = useState("");
  const [colorAccent, setColorAccent] = useState("#2DD4BF");
  const [icon, setIcon] = useState("Star");
  const [output, setOutput] = useState("");

  function generate() {
    const meta = {
      id,
      index: 0,
      era,
      title,
      tagline,
      yearLabel,
      colorAccent,
      icon,
      status: "locked",
    };
    setOutput(JSON.stringify(meta, null, 2));
  }

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <PageHeader title="Admin — Chapter Builder" subtitle="Generates ChapterMeta JSON (not yet Firestore-backed)" />
        <div className="px-5 space-y-4">
          <Card className="p-3 bg-tt-coral/10 border-tt-coral/30">
            <p className="text-xs text-tt-coral/90">
              This does not persist to a database — there is no live Firestore project connected.
              Use the generated JSON to hand-add chapters in the codebase for now.
            </p>
          </Card>

          <Card className="p-5 space-y-3">
            {[
              { label: "Chapter ID (slug)", value: id, set: setId, placeholder: "e.g. ancient-rome" },
              { label: "Title", value: title, set: setTitle, placeholder: "e.g. Ancient Rome" },
              { label: "Era", value: era, set: setEra, placeholder: "e.g. Classical Antiquity" },
              { label: "Tagline", value: tagline, set: setTagline, placeholder: "One-line hook" },
              { label: "Year Label", value: yearLabel, set: setYearLabel, placeholder: "e.g. 753 BCE\u2013476 CE" },
              { label: "Color Accent (hex)", value: colorAccent, set: setColorAccent, placeholder: "#F0B429" },
              { label: "Lucide Icon Name", value: icon, set: setIcon, placeholder: "e.g. Landmark" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-xs text-tt-parchment/50 block mb-1">{f.label}</label>
                <input
                  value={f.value}
                  onChange={(e) => f.set(e.target.value)}
                  placeholder={f.placeholder}
                  className="w-full rounded-xl bg-tt-indigo px-3 py-2 text-sm border border-white/10 focus:border-tt-teal outline-none"
                />
              </div>
            ))}
            <Button size="sm" onClick={generate} disabled={!id || !title}>
              Generate ChapterMeta JSON
            </Button>
          </Card>

          {output && (
            <Card className="p-4">
              <pre className="text-xs font-mono overflow-x-auto whitespace-pre-wrap">{output}</pre>
            </Card>
          )}
        </div>
      </div>
    </StarField>
  );
}

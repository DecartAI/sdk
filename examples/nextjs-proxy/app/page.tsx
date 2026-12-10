"use client";

import { PROXY_ROUTE } from "@decartai/proxy/nextjs";
import { createDecartClient, models } from "@decartai/sdk";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [sourceVideo, setSourceVideo] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() || !sourceVideo) return;

    setLoading(true);
    setError(null);
    setVideoUrl(null);

    try {
      const client = createDecartClient({ proxy: PROXY_ROUTE });
      const result = await client.queue.submitAndPoll({
        model: models.video("lucy-latest"),
        prompt,
        data: sourceVideo,
      });
      if (result.status === "failed") {
        throw new Error(result.error);
      }
      setVideoUrl(URL.createObjectURL(result.data));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to edit video");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Decart SDK - Next.js Proxy Example</h1>
      <p className={styles.description}>Edit a video using the Decart SDK through the Next.js proxy</p>

      <div className={styles.form}>
        <input
          type="text"
          className={styles.input}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter an edit prompt (e.g., 'Turn this into a watercolor painting')"
          disabled={loading}
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
        />
        <input
          type="file"
          className={styles.input}
          accept="video/*"
          disabled={loading}
          onChange={(e) => setSourceVideo(e.target.files?.[0] ?? null)}
        />
        <button
          className={styles.button}
          onClick={handleGenerate}
          disabled={loading || !prompt.trim() || !sourceVideo}
          type="button"
        >
          {loading ? "Editing..." : "Edit Video"}
        </button>
      </div>

      {error && <div className={styles.error}>Error: {error}</div>}

      {videoUrl && (
        <div className={styles.result}>
          {/* biome-ignore lint/a11y/useMediaCaption: generated video has no caption track */}
          <video src={videoUrl} controls />
        </div>
      )}
    </main>
  );
}

# Decart SDK Core

Quick, runnable examples demonstrating core SDK functionality.

## Setup

1. Copy `.env.example` to `.env` and add your API key:

```sh
cp .env.example .env
```

2. From the repo root:

```sh
pnpm install
pnpm build
```

3. Run any example:

```sh
cd examples/sdk-core
pnpm tsx video/video-to-video.ts
```

## Examples

### Video Generation

Video models use the asynchronous Queue API - jobs are submitted and polled for completion.

- `video/video-to-video.ts` - Transform existing video with a prompt (`lucy-latest`)
- `video/video-editing.ts` - Edit video with prompt, reference image, or both (`lucy-2.1`)
- `video/long-form-video-restyle.ts` - Transform existing video with `lucy-restyle-2`
- `video/manual-polling.ts` - Manual job status polling

### Client Tokens

Short-lived tokens your server mints for browser or mobile clients.

- `tokens/create-client-token.ts` - Mint a client token scoped to an origin
- `tokens/verify-client-token.ts` - Verify a client token offline via the platform JWKS and read its claims (service tier, org, expiry)

### Realtime (Browser-only)

These examples require browser APIs (WebRTC) and are for reference.
See `examples/nextjs-realtime` or `examples/react-vite` for runnable demos.

- `realtime/lucy-restyle-basic.ts` - Realtime style transformation with `lucy-restyle-2`
- `realtime/lucy-2.1.ts` - Lucy 2.1 realtime video editing with reference image support
- `realtime/connection-events.ts` - Handling connection state and errors
- `realtime/prompt-update.ts` - Updating prompt dynamically
- `realtime/custom-model.ts` - Using a custom model definition (e.g., preview/experimental models)
- `realtime/custom-base-url.ts` - Using a custom WebSocket base URL for realtime connections

## API Reference

### Video Models (Queue API)

```typescript
// Automatic polling (video-to-video)
const result = await client.queue.submitAndPoll({
  model: models.video("lucy-latest"),
  prompt: "Make it look like a watercolor painting",
  data: videoBlob,
  onStatusChange: (job) => console.log(job.status),
});

// Manual polling
const job = await client.queue.submit({ ... });
const status = await client.queue.status(job.job_id);
const blob = await client.queue.result(job.job_id);
```

### Realtime (WebRTC)

```typescript
const realtimeClient = await client.realtime.connect(stream, {
  model: models.realtime("lucy-restyle-2"),
  onRemoteStream: (transformedStream) => { ... },
  initialState: { prompt: { text: "anime style", enhance: true } },
});

realtimeClient.setPrompt("new style");
realtimeClient.on("connectionChange", (state) => { ... });
realtimeClient.disconnect();
```


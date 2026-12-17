# Image Canvas × Exocor

Control a photo editor with text, voice, gaze and hand gestures. If you like the demo, give the two projects behind it a star.

**[⭐ Star Exocor](https://github.com/haelo-labs/exocor)**  ·  **[⭐ Star Image Canvas](https://github.com/haelo-labs/image-canvas)**

![Exocor opens Shanghai Crossing and expands its 14 layers in Image Canvas](docs/exocor.jpg)

## Try it locally

Use Node.js 22.18+ and npm. No API key needed for the sample.

```sh
git clone https://github.com/haelo-labs/image-canvas-demo.git
cd image-canvas-demo
npm ci
npm run dev
```

Open the local URL and click Exocor in the bottom right. Type `Click Try sample`, then `Click Expand layers`.

For voice, use desktop Chrome, enable **Voice** and allow microphone access. Speak in English. Live text appears beside the gaze cursor when it’s visible.

For free-form commands, copy `.env.example` to `.env.local`, set `GEMINI_API_KEY` and run `npx exocor dev` in a second terminal. Reload the page. Keep your key local. Gemini usage may incur charges.

[Exocor docs](https://github.com/haelo-labs/exocor/blob/main/docs/getting-started.md) · [Image Canvas guide](https://github.com/haelo-labs/image-canvas/blob/main/docs/guide.md) · [MIT license](LICENSE)

Sample adapted from [Tyler Zhang’s photograph](https://unsplash.com/photos/cyclists-at-intersection-in-shanghai-sGOHl0FWMiA) under the [Unsplash License](https://unsplash.com/license).

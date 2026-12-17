# Image Canvas with Exocor

Use text, voice, gaze and hand gestures to control [Image Canvas](https://github.com/haelo-labs/image-canvas). The demo uses [Exocor 0.3.0 from npm](https://www.npmjs.com/package/exocor/v/0.3.0) with its built-in command panel, app discovery and development relay.

![Exocor opened Shanghai Crossing and expanded its 14 layers in Image Canvas](docs/exocor.jpg)

## Try the sample without a key

Use Node.js 22.18 or newer and npm.

```sh
git clone https://github.com/haelo-labs/image-canvas-demo.git
cd image-canvas-demo
npm ci
npm run dev
```

Open the local address Vite prints. Wait for discovery to finish, then open the Exocor panel in the lower right. Type each command separately and wait for it to finish.

1. `Click Try sample` opens Shanghai Crossing.
2. `Click Expand layers` spreads the photo into 14 layers.
3. `Click Collapse layers` puts them back together.

Exocor matches these commands to existing controls. The prompt at the bottom center belongs to the image editor.

**Gaze** and **Gesture** use the camera and start enabled on first use. You can decline camera access and still type. To try voice, enable **Voice** in a browser with speech recognition and allow microphone access. Your browser may use its own speech service. Exocor keeps command history in this browser. Use **Clear** in the panel to erase it.

## Run with a local Gemini key

For free-form commands, copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` there. Leave `EXOCOR_PROVIDER=gemini`. Keep the key out of client code and never give it a `VITE_` prefix.

Start the [official Exocor relay](https://github.com/haelo-labs/exocor/blob/main/docs/local-development.md#start-the-relay) from this directory.

```sh
npx exocor dev
```

In another terminal, run the editor from the same directory.

```sh
npm run dev:local
```

The SDK finds the relay at `127.0.0.1:8787`. Reload the page if you started the relay after the editor. Image Canvas's private dev server also reads the local key for its own image operations. Use `npm run dev` instead if you only want the relay to use that key. Keep both services on loopback and stop them with Ctrl+C after the demo.

The relay can send commands and UI context to Gemini for planning. Image generation and AI edits use the editor's [separate approval flow](docs/guide.md#what-gets-sent). Google may charge for either. Avoid sensitive data. The static build disables remote command planning.

## Integration

The base commit matches [Image Canvas at 7ed11bf](https://github.com/haelo-labs/image-canvas/tree/7ed11bfc2709df8b92de6b54a7f4543a3389c89a). [The React entry point](src/main.tsx) wraps the editor in `SpatialProvider` and sets its [trust policy](https://github.com/haelo-labs/exocor/blob/main/docs/security.md). The SDK discovers the controls directly. There are no registered custom tools, scripted commands or custom resolver. Individual objects drawn inside the canvas are edited by pointing and dragging.

[Editor guide](docs/guide.md) · [Exocor setup](https://github.com/haelo-labs/exocor/blob/main/docs/getting-started.md) · [Report an issue](https://github.com/haelo-labs/image-canvas-demo/issues)

## Credits

[Haelō Labs](https://github.com/haelo-labs) publishes the code under the [MIT license](LICENSE). *Shanghai Crossing* is adapted from [Tyler Zhang’s photograph on Unsplash](https://unsplash.com/photos/cyclists-at-intersection-in-shanghai-sGOHl0FWMiA), covered by the [Unsplash License](https://unsplash.com/license).

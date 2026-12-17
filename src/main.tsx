import { createRef } from 'react'
import { createRoot } from 'react-dom/client'
import { SpatialProvider, type ExocorToolDefinition } from 'exocor'
import App, { type CanvasActions } from './App.tsx'
import '@fontsource-variable/inter'
import './ui/style.css'

import { startMetrics } from './metrics.ts'

const canvas = createRef<CanvasActions>()
function editor() {
  if (!canvas.current || document.querySelector('dialog[open]')) throw new Error('Return to the image editor first.')
  return canvas.current
}
const tools: ExocorToolDefinition[] = [
  { id: 'expandLayers', description: 'Expand layers', safety: 'read', handler: () => editor().showLayers(true) },
  { id: 'collapseLayers', description: 'Collapse layers', safety: 'read', handler: () => editor().showLayers(false) },
  {
    id: 'draftEdit',
    description: 'Draft a selected layer edit like "make this red" for review',
    safety: 'write',
    parameters: [{ name: 'prompt', description: 'Exact image edit request', type: 'string', required: true }],
    handler: ({ prompt }) => {
      if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 3000) throw new Error('Invalid image prompt.')
      editor().draftEdit(prompt.trim())
    },
  },
]

const supported = typeof createImageBitmap === 'function' && typeof HTMLDialogElement !== 'undefined' &&
  typeof ResizeObserver !== 'undefined' && typeof crypto?.randomUUID === 'function' &&
  typeof AbortSignal.any === 'function' && typeof AbortSignal.timeout === 'function' &&
  !!document.createElement('canvas').getContext('2d')
const small = matchMedia('(pointer:coarse) and (max-width: 319px)').matches
startMetrics()
createRoot(document.getElementById('root')!).render(
  supported && !small ? (
    <SpatialProvider tools={tools} trustPolicy={{
      // Only expose drafting. The prompt, references and Apply stay under user control.
      neverScan: ['.ai-settings', '.discard', '.empty', '.prompt', '.refs', 'input[type="file"]'],
      neverSend: ['.prompt', '.file-name'],
      // This editor has no router. External help links are not app routes.
      features: { routerHints: false, remoteResolver: import.meta.env.DEV },
    }}>
      <App ref={canvas} />
    </SpatialProvider>
  ) :
    <main className="compatibility">
      <h1>Image Canvas</h1>
      <p>{small ? 'This screen is too narrow for the editor. Rotate your device and reload, or use a desktop browser.' :
        'Use a current browser with Canvas and secure browsing enabled. Spatial editing also requires WebGL 2.'}</p>
      <p><a href="https://github.com/haelo-labs/image-canvas" rel="noreferrer">View on GitHub</a></p>
    </main>,
)

# ✂️ Stencil Creator · Offline Multi-Layer Laser Stencils

A self-contained, 100% offline web application that turns any photograph or illustration into **multi-layer, laser-cuttable spray-paint stencils** — complete with automatic floating-island bridging, overpaint-aware layer optimization, smooth true-millimeter vector SVGs, LightBurn color coding, and one-click ZIP export.

File: `stencil-creator-v1.html`

> *Disclaimer: Prepared with the help from Gemini for Neon.*

---

## Quick Start

No installation, backend, or internet connection is needed:

1. Double-click `stencil-creator-v1.html` to open it in any modern browser (Chrome, Safari, Firefox, Edge), **or**
2. Serve locally if preferred:
   ```bash
   python3 -m http.server 8080
   # Open http://localhost:8080/stencil-creator-v1.html
   ```

---

## User Manual

### 1. Load a Photo (or Try a Demo)
- Click **📷 Upload Image** or drag-and-drop any image onto the canvas.
- Or test the pipeline immediately with the 4 built-in procedural demos: **🦊 Pop Fox**, **👤 Portrait**, **🌿 Monstera**, and **🌊 Sunset Wave**.
- Tune **Detail Smoothing (Denoise)** (`0–8`), **Brightness** (`-60..+60`), and **Contrast** (`-50..+80`) to simplify noisy textures into bold stencil shapes.

### 2. Configure Layers & Spray Paint Palette
- Choose **Cut Layers**: `2`, `3`, or `4` cut stencil sheets (plus `1` uncut **Base Surface** coat = `3–5` total tones).
- Switch between **Color** and **Gray** (classic monochrome/Banksy-style multi-tone stencils).
- **Optimize layer painting order**: Tests all $K!$ spray orders (up to `4! = 24`) to minimize visible bridges and floating islands while favoring lighter-to-darker paint opacity.
- **Customize Layer Stack**:
  - Click any color swatch to match your real spray-paint cans.
  - Click **★** to promote a color to the uncut **Base Surface**.
  - Use **↑ / ↓** arrows to reorder the bottom-to-top spray sequence manually, or click **↻ Auto Palette** to re-extract colors automatically.

### 3. Laser Stability, Overpainting & Bridges
- **Smart Overpainting**: Leaves pixels covered by later paint layers open on earlier sheets ("don't-care" regions), dramatically reducing floating islands and hiding structural bridges under subsequent coats.
- **Auto-Bridge Floating Islands**: Automatically finds disconnected solid pieces and cuts shortest-cost bridges to the anchored stencil frame (routing bridges invisibly through overpainted zones whenever possible).
- **Bridge Width (`1.0–8.0 mm`)**: Controls physical bridge thickness in true millimeters for cardstock, Mylar, or acrylic durability.
- **Min Detail / Speckle Filter (`0–8.0 mm`)**: Removes tiny un-cuttable holes and fragile micro-islands.

### 4. Physical Sheet Size & Registration Marks
- Set exact **Artwork Width (`40–1500 mm`)** and **Sheet Margin (`5–80 mm`)**.
- Choose **Registration / Alignment Marks**:
  - **Corner L-Brackets** *(Recommended)*
  - **Corner Crosshairs**
  - **3 mm Alignment Pin Holes**
  - **None**
- Toggle **Include outer sheet cut border (blue)** for cutting uniform sheets directly on a laser bed.

### 5. Inspect Views & Manual Layer Editing
Switch views in the workspace toolbar:
- **🎨 Composite**: Simulates physically spraying every stencil layer bottom-to-top onto the base surface. Use the **Photo Peek** slider (`0–100%`) to compare against the original photo, toggle registration preview, or click **🖼 Save Preview PNG**.
- **🗂 All Layers**: Shows a responsive overview grid of the composite plus every cut sheet with per-layer island warnings, cut length (`m`), and vector node count.
- **Individual Layer Tabs (`L1`..`L4`)**: Inspect cut openings, red laser vector paths, and highlighted floating islands, and touch up manually with pointer/touch tools:
  - **👁 View** (inspect only)
  - **🧱 Bridge** (paint solid stencil material to anchor islands or fill holes)
  - **✂️ Cut** (open new paint cutouts)
  - Adjustable brush size (`1–15 mm`), **↩ Undo** (up to 20 snapshots per layer), and **Reset Edits**.

### 6. Advanced Options
Expand **Advanced Options** to fine-tune:
- **Region Smoothness (MRF)** (`0–5` Potts Markov Random Field passes for organic, clean contours)
- **Vector Curve Smoothing** (`0.05–1.50 mm` Douglas-Peucker tolerance)
- **Working Grid Resolution**: Fast (`300 px`), Balanced (`420 px`), or High Detail (`540 px`)
- **SVG Stroke Style**: **LightBurn Color-Coded** (Red cuts / Green registration / Blue frame) or **Monochrome Black Hairlines (`0.1 mm`)**.

### 7. Exports
- **📦 Download All (`.zip`)**: Zero-dependency ZIP bundle containing:
  - Individual layer SVGs (`01-layer-1-<hex>.svg`, …) in true millimeters
  - Combined LightBurn multi-layer SVG (`00-all-layers-combined-lightburn.svg`)
  - Vector composite preview (`preview-composite.svg`)
  - Plain-text spray & laser cutting instructions (`painting-guide.txt`)
- **📐 Combined SVG**: Single color-coded multi-layer SVG for LightBurn.
- **📐 Layer SVG** (inside any layer view): Exports only the active stencil layer.
- **🖼 Save Preview PNG** (inside Composite view): Exports a clean raster composite preview.

---

## How It Is Built

- **Single-File Zero-Dependency Architecture**: Pure HTML5 Canvas, CSS3, and vanilla ES6 JavaScript (~116 KB, zero external libraries or CDNs).
- **Image Preprocessing**: Transparent pixel compositing over white, brightness/contrast adjustment, grayscale conversion, and a fast separable **edge-preserving bilateral filter** to denoise photos while keeping crisp edges.
- **Perceptual Color Quantization & Spatial Segmentation**:
  - Converts sRGB to **CIE Lab** and runs deterministic seeded **K-Means++** (`mulberry32` PRNG + Lloyd iterations) to extract balanced color/grayscale palettes, automatically selecting the strongest image-border tone as the uncut Base Surface.
  - Applies **Potts Markov Random Field (MRF)** spatial smoothing passes over an 8-neighbor weighted kernel to turn pixel noise into smooth, cuttable regions.
- **Topology Analysis & Overpaint-Aware Auto-Bridging**:
  - 4-connected flood-fill identifies all anchored solid material vs. floating islands.
  - An exact 32-bit integer **8-neighbor Multi-Source Dijkstra** solver (backed by a custom binary `MinHeap`) routes bridges from every floating island to the anchored frame, heavily preferring `DONT_CARE` overpainted pixels (`cost 6/8`) over visible `MUST_OPEN` areas (`cost 100/141`), guaranteeing 4-connected structural continuity.
  - Permutation search evaluates all $K!$ painting orders on a downsampled `140 px` grid to pick the cleanest physical spray order.
- **Exact Vectorization & True-mm Laser SVG Output**:
  - Directed pixel-boundary edge walking traces closed loops with right-turn saddle resolution (keeping solid stencil material connected across diagonal touches).
  - Applies collinear vertex collapse, closed-loop **Chaikin corner cutting**, closed-loop **Douglas-Peucker simplification**, and **SVG quadratic midpoint splines** (`Q` commands) scaled to exact physical millimeters (`width="...mm"`).
- **Built-In PKZIP Archiver**: Custom CRC-32 + uncompressed STORE ZIP writer builds downloadable `.zip` archives entirely in memory.

---

## Credits & License

- **License**: **MIT License** — free to use, modify, and distribute.
- **Disclaimer**: Prepared with the help from Gemini for Neon.

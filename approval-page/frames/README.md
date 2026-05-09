# Frame Overlay Images

Place 4 PNG files in this directory, one per frame style:

- `black.png` — Black frame overlay
- `silver.png` — Silver/aluminum frame overlay
- `wood.png` — Natural wood tone frame overlay
- `gold.png` — Gold frame overlay

## Specifications

- Dimensions: 800 × 1067px (proportional to 24×36")
- Format: PNG with **transparent center** — the calendar image shows through the center
- The frame border fills the edges; the center is transparent
- Create these in Canva at 800×1067px: draw a rectangle border, keep the inside transparent, export as PNG

## How they work

When a customer selects a frame style on the approval page, the corresponding PNG is overlaid on top of the calendar image using CSS `position: absolute`. The transparent center lets the calendar show through while the border creates the frame effect.

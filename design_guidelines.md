# Design Guidelines: PIX Payment Landing Page

## Design Approach
Reference-based approach inspired by modern fintech platforms like PushinPay, emphasizing trust, clarity, and conversion-focused design with Brazilian payment system (PIX) integration.

## Design Principles
1. **Conversion-First**: Single focused goal - generate PIX payment code
2. **Trust & Clarity**: Transparent pricing and clear payment instructions
3. **Mobile-Optimized**: Centered, card-based layout that works seamlessly on all devices
4. **Minimal Friction**: One-click actions with instant feedback

---

## Core Design Elements

### A. Typography
**Font Family**: Inter (primary), with system fallbacks (system-ui, -apple-system, Segoe UI, Roboto, Arial)

**Hierarchy**:
- Page Title: 22px, semibold, dark text (#1b1b1f)
- Price Display: 30px, bold, blue accent (#0b63ff) - high visual prominence
- Section Headers: 18px, semibold
- Body Text: 15px, line-height 1.5, muted gray (#6b6b78)
- Modal Title: Larger weight, centered
- Small Notes: 12px, lighter gray (#9b9bb0)

### B. Color System
**Primary Palette**:
- Accent Blue: `#0b63ff` (CTAs, price, links)
- Background Gradient: Linear gradient from `#eef2ff` to `#f6f7fb`
- Card White: `#ffffff`
- Text Dark: `#1b1b1f`
- Text Muted: `#6b6b78`
- Borders: `#e5e7eb`, `#eaecf3`

**Usage**:
- Blue reserved exclusively for primary actions and price
- Gradient provides subtle depth without distraction
- High contrast for accessibility

### C. Layout System
**Spacing Units**: Use Tailwind equivalents of 4px, 8px, 12px, 14px, 18px, 28px
- Card padding: 28px (p-7)
- Section spacing: 18px vertical (my-[18px])
- Element gaps: 8-12px (gap-2 to gap-3)
- Modal padding: 20px (p-5)

**Container Structure**:
- Central card: max-width 460px, fully responsive
- Full viewport centering with flexbox
- 28px body padding for mobile breathing room

**Border Radius**: 
- Cards/Modals: 14px (rounded-xl equivalent)
- Buttons/Elements: 10px (rounded-lg)
- Brand logo: 10px

---

## Component Specifications

### 1. Header Section
- **Brand Logo**: 56x56px, rounded 10px, centered above title
- **Title**: "Proposta única" - centered, prominent
- **Price Display**: R$ 29,90 in large blue text, visually dominant

### 2. Content Preview Section ("Prévia do Conteúdo 🔥")
**Layout**:
- Left-aligned section header with fire emoji
- Vertical stack of media items (images/videos)
- 10px gap between items

**Media Elements**:
- Full-width images: 400x250px placeholder ratio
- Rounded corners (10px)
- Light border (#e5e7eb)
- Video player with native controls
- All media responsive and cover-fitted

**Images**: 
- Use placeholder images initially (via.placeholder.com)
- Two sample preview images showing content teasers
- One video slot for dynamic content preview

### 3. Primary CTA Button
**"Gerar código PIX"**:
- Full-width, prominent positioning
- Blue background (#0b63ff), white text
- 14px vertical padding, 18px horizontal
- Bold 17px font
- 10px border radius
- Subtle press animation (1px translateY on active)
- No hover color change - maintains solid presence

### 4. PIX Modal
**Structure**:
- Fixed overlay with 45% opacity dark backdrop (#08010a)
- Centered modal card (max 460px)
- 20px padding, 12px border radius
- Prominent box shadow for depth

**Content Layout**:
- Close button (✕) - top-right absolute positioning
- Modal title centered
- Subtitle with payment amount in bold
- PIX key display box:
  - Monospace font for code readability
  - Light gray background (#f3f4f8)
  - Bordered container with padding
  - Break-word overflow handling
- Copy button adjacent to PIX key
- WhatsApp contact instruction below

**Copy Button**:
- Light blue/gray background (#f5f6ff)
- 10px padding, rounded
- Text changes to "Copiado!" on success
- 1.6s timeout before reverting

### 5. Supporting Elements
**Post-Payment Section**:
- Muted text with instructions
- Blue accent link to WhatsApp
- Font-weight 600 for link prominence

**Disclaimer Note**:
- Small 12px text
- Very light gray (#9b9bb0)
- Positioned at bottom for transparency

---

## Interaction Patterns

### Modal Behavior
- Opens on CTA button click
- Closes via: X button, clicking backdrop, or ESC key
- Smooth show/hide transitions
- Focus management: Copy button receives focus on open

### Copy Functionality
- One-click clipboard copy via Navigator API
- Fallback to prompt() for older browsers
- Visual feedback (button text change)
- Automatic revert after 1.6 seconds

### Accessibility
- Semantic HTML throughout
- ARIA labels for modal (role="dialog", aria-modal="true")
- Keyboard navigation support
- Sufficient color contrast ratios
- Focus indicators preserved

---

## Responsive Behavior
- Single-column mobile-first layout
- Card constrains to 460px max-width on desktop
- 28px padding prevents edge-to-edge on mobile
- Media elements scale to full card width
- Text remains readable at all viewport sizes
- Modal adapts to screen size with 20px padding

---

## Visual Polish
- Soft box shadows for depth (0 10px 30px with low opacity)
- Smooth micro-interactions (button press feedback)
- Consistent border treatments across components
- Subtle gradient creates modern, clean aesthetic
- Monospace font for technical PIX key enhances scannability
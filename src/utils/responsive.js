/* ============================================================
   ChadUI Inline Parser v2.0 — Complete Arbitrary Value Support
   ============================================================

   SYNTAX EXAMPLES:

   • Basic arbitrary values:
     cd-bg-(#6366f1)           → background-color: #6366f1
     cd-p-(16px)               → padding: 16px
     cd-m-[1rem_2rem]          → margin: 1rem 2rem (underscores = spaces)

   • Modifiers (hover, responsive, etc.):
     hover:cd-bg-(#fff)        → .hover\:cd-bg-\(\#fff\):hover
     md:cd-w-(50%)             → @media (min-width: 768px) { ... }
     dark:cd-text-(#fff)       → [data-theme="dark"] & { ... }

   • Gradients (NEW):
     cd-gradient-(to-r, #3b82f6, #8b5cf6)
     cd-gradient-(45deg, red, blue 50%, green)
     cd-radial-(circle, #667eea, #764ba2)
     cd-conic-(from_45deg, red, yellow, blue)
     cd-repeating-linear-(to-r, #fff, #fff_10px, #000_10px, #000_20px)

   • Complex values:
     cd-w-[calc(100%_-_2rem)]  → width: calc(100% - 2rem)
     cd-shadow-(0_4px_6px_rgba(0,0,0,0.1))

   • CSS Variables:
     cd-bg-(var(--my-color))   → background-color: var(--my-color)
     cd-text-(--brand-color)   → color: var(--brand-color)

   ============================================================ */

(function() {
  'use strict';

  // --- Configuration ---
  const CONFIG = {
    prefix: 'cd-',
    debug: false,
    important: true,
    respectReducedMotion: true
  };

  // --- Comprehensive Property Map ---
  const PROPERTY_MAP = {
    // Layout & Display
    'block': { prop: 'display', val: 'block' },
    'inline': { prop: 'display', val: 'inline' },
    'inline-block': { prop: 'display', val: 'inline-block' },
    'hidden': { prop: 'display', val: 'none' },
    'flex': { prop: 'display', val: 'flex' },
    'inline-flex': { prop: 'display', val: 'inline-flex' },
    'grid': { prop: 'display', val: 'grid' },
    'inline-grid': { prop: 'display', val: 'inline-grid' },
    'table': { prop: 'display', val: 'table' },
    'table-cell': { prop: 'display', val: 'table-cell' },
    'contents': { prop: 'display', val: 'contents' },
    'list-item': { prop: 'display', val: 'list-item' },

    // Flexbox
    'flex-row': { prop: 'flex-direction', val: 'row' },
    'flex-row-reverse': { prop: 'flex-direction', val: 'row-reverse' },
    'flex-col': { prop: 'flex-direction', val: 'column' },
    'flex-col-reverse': { prop: 'flex-direction', val: 'column-reverse' },
    'flex-wrap': { prop: 'flex-wrap', val: 'wrap' },
    'flex-wrap-reverse': { prop: 'flex-wrap', val: 'wrap-reverse' },
    'flex-nowrap': { prop: 'flex-wrap', val: 'nowrap' },
    'flex-1': { prop: 'flex', val: '1 1 0%' },
    'flex-auto': { prop: 'flex', val: '1 1 auto' },
    'flex-initial': { prop: 'flex', val: '0 1 auto' },
    'flex-none': { prop: 'flex', val: 'none' },
    'flex-grow': { prop: 'flex-grow', val: '1' },
    'flex-grow-0': { prop: 'flex-grow', val: '0' },
    'flex-shrink': { prop: 'flex-shrink', val: '1' },
    'flex-shrink-0': { prop: 'flex-shrink', val: '0' },
    'order-first': { prop: 'order', val: '-9999' },
    'order-last': { prop: 'order', val: '9999' },
    'order-none': { prop: 'order', val: '0' },

    // Justify Content
    'justify-start': { prop: 'justify-content', val: 'flex-start' },
    'justify-end': { prop: 'justify-content', val: 'flex-end' },
    'justify-center': { prop: 'justify-content', val: 'center' },
    'justify-between': { prop: 'justify-content', val: 'space-between' },
    'justify-around': { prop: 'justify-content', val: 'space-around' },
    'justify-evenly': { prop: 'justify-content', val: 'space-evenly' },
    'justify-stretch': { prop: 'justify-content', val: 'stretch' },

    // Align Items
    'items-start': { prop: 'align-items', val: 'flex-start' },
    'items-end': { prop: 'align-items', val: 'flex-end' },
    'items-center': { prop: 'align-items', val: 'center' },
    'items-baseline': { prop: 'align-items', val: 'baseline' },
    'items-stretch': { prop: 'align-items', val: 'stretch' },

    // Align Content
    'content-start': { prop: 'align-content', val: 'flex-start' },
    'content-end': { prop: 'align-content', val: 'flex-end' },
    'content-center': { prop: 'align-content', val: 'center' },
    'content-between': { prop: 'align-content', val: 'space-between' },
    'content-around': { prop: 'align-content', val: 'space-around' },
    'content-evenly': { prop: 'align-content', val: 'space-evenly' },
    'content-stretch': { prop: 'align-content', val: 'stretch' },

    // Align Self
    'self-auto': { prop: 'align-self', val: 'auto' },
    'self-start': { prop: 'align-self', val: 'flex-start' },
    'self-end': { prop: 'align-self', val: 'flex-end' },
    'self-center': { prop: 'align-self', val: 'center' },
    'self-stretch': { prop: 'align-self', val: 'stretch' },
    'self-baseline': { prop: 'align-self', val: 'baseline' },

    // Place Items/Content/Self
    'place-items-start': { prop: 'place-items', val: 'start' },
    'place-items-end': { prop: 'place-items', val: 'end' },
    'place-items-center': { prop: 'place-items', val: 'center' },
    'place-items-stretch': { prop: 'place-items', val: 'stretch' },
    'place-content-center': { prop: 'place-content', val: 'center' },
    'place-content-start': { prop: 'place-content', val: 'start' },
    'place-content-end': { prop: 'place-content', val: 'end' },
    'place-content-between': { prop: 'place-content', val: 'space-between' },
    'place-content-around': { prop: 'place-content', val: 'space-around' },
    'place-content-evenly': { prop: 'place-content', val: 'space-evenly' },
    'place-content-stretch': { prop: 'place-content', val: 'stretch' },
    'place-self-auto': { prop: 'place-self', val: 'auto' },
    'place-self-start': { prop: 'place-self', val: 'start' },
    'place-self-end': { prop: 'place-self', val: 'end' },
    'place-self-center': { prop: 'place-self', val: 'center' },
    'place-self-stretch': { prop: 'place-self', val: 'stretch' },

    // Spacing (arbitrary supported)
    'gap': { prop: 'gap', arbitrary: true },
    'gap-x': { prop: 'column-gap', arbitrary: true },
    'gap-y': { prop: 'row-gap', arbitrary: true },
    'p': { prop: 'padding', arbitrary: true },
    'px': { prop: ['padding-left', 'padding-right'], arbitrary: true },
    'py': { prop: ['padding-top', 'padding-bottom'], arbitrary: true },
    'pt': { prop: 'padding-top', arbitrary: true },
    'pr': { prop: 'padding-right', arbitrary: true },
    'pb': { prop: 'padding-bottom', arbitrary: true },
    'pl': { prop: 'padding-left', arbitrary: true },
    'm': { prop: 'margin', arbitrary: true },
    'mx': { prop: ['margin-left', 'margin-right'], arbitrary: true },
    'my': { prop: ['margin-top', 'margin-bottom'], arbitrary: true },
    'mt': { prop: 'margin-top', arbitrary: true },
    'mr': { prop: 'margin-right', arbitrary: true },
    'mb': { prop: 'margin-bottom', arbitrary: true },
    'ml': { prop: 'margin-left', arbitrary: true },
    'space-x': { prop: '--cd-space-x', arbitrary: true, transform: (v) => v },
    'space-y': { prop: '--cd-space-y', arbitrary: true, transform: (v) => v },

    // Sizing
    'w': { prop: 'width', arbitrary: true },
    'min-w': { prop: 'min-width', arbitrary: true },
    'max-w': { prop: 'max-width', arbitrary: true },
    'h': { prop: 'height', arbitrary: true },
    'min-h': { prop: 'min-height', arbitrary: true },
    'max-h': { prop: 'max-height', arbitrary: true },
    'size': { prop: ['width', 'height'], arbitrary: true },

    // Typography (arbitrary supported)
    'text': { prop: 'font-size', arbitrary: true },
    'font': { prop: 'font-weight', arbitrary: true },
    'leading': { prop: 'line-height', arbitrary: true },
    'tracking': { prop: 'letter-spacing', arbitrary: true },
    'indent': { prop: 'text-indent', arbitrary: true },
    'line-clamp': { prop: '-webkit-line-clamp', arbitrary: true },

    // Colors (arbitrary supported)
    'bg': { prop: 'background-color', arbitrary: true },
    'text': { prop: 'color', arbitrary: true },
    'border': { prop: 'border-color', arbitrary: true },
    'border-t': { prop: 'border-top-color', arbitrary: true },
    'border-r': { prop: 'border-right-color', arbitrary: true },
    'border-b': { prop: 'border-bottom-color', arbitrary: true },
    'border-l': { prop: 'border-left-color', arbitrary: true },
    'border-x': { prop: ['border-left-color', 'border-right-color'], arbitrary: true },
    'border-y': { prop: ['border-top-color', 'border-bottom-color'], arbitrary: true },
    'border-w': { prop: 'border-width', arbitrary: true },
    'border-t-w': { prop: 'border-top-width', arbitrary: true },
    'border-r-w': { prop: 'border-right-width', arbitrary: true },
    'border-b-w': { prop: 'border-bottom-width', arbitrary: true },
    'border-l-w': { prop: 'border-left-width', arbitrary: true },
    'border-opacity': { prop: '--cd-border-opacity', arbitrary: true },
    'bg-opacity': { prop: '--cd-bg-opacity', arbitrary: true },
    'text-opacity': { prop: '--cd-text-opacity', arbitrary: true },
    'caret': { prop: 'caret-color', arbitrary: true },
    'accent': { prop: 'accent-color', arbitrary: true },
    'fill': { prop: 'fill', arbitrary: true },
    'stroke': { prop: 'stroke', arbitrary: true },
    'stroke-w': { prop: 'stroke-width', arbitrary: true },
    'outline': { prop: 'outline-color', arbitrary: true },
    'outline-w': { prop: 'outline-width', arbitrary: true },
    'outline-offset': { prop: 'outline-offset', arbitrary: true },
    'decoration': { prop: 'text-decoration-color', arbitrary: true },
    'underline-offset': { prop: 'text-underline-offset', arbitrary: true },

    // Border Radius (arbitrary supported)
    'rounded': { prop: 'border-radius', arbitrary: true },
    'rounded-t': { prop: ['border-top-left-radius', 'border-top-right-radius'], arbitrary: true },
    'rounded-r': { prop: ['border-top-right-radius', 'border-bottom-right-radius'], arbitrary: true },
    'rounded-b': { prop: ['border-bottom-right-radius', 'border-bottom-left-radius'], arbitrary: true },
    'rounded-l': { prop: ['border-top-left-radius', 'border-bottom-left-radius'], arbitrary: true },
    'rounded-tl': { prop: 'border-top-left-radius', arbitrary: true },
    'rounded-tr': { prop: 'border-top-right-radius', arbitrary: true },
    'rounded-br': { prop: 'border-bottom-right-radius', arbitrary: true },
    'rounded-bl': { prop: 'border-bottom-left-radius', arbitrary: true },

    // Effects & Filters (arbitrary supported)
    'opacity': { prop: 'opacity', arbitrary: true },
    'shadow': { prop: 'box-shadow', arbitrary: true },
    'blur': { prop: 'filter', transform: (v) => `blur(${v})`, arbitrary: true },
    'brightness': { prop: 'filter', transform: (v) => `brightness(${v})`, arbitrary: true },
    'contrast': { prop: 'filter', transform: (v) => `contrast(${v})`, arbitrary: true },
    'drop-shadow': { prop: 'filter', transform: (v) => `drop-shadow(${v})`, arbitrary: true },
    'grayscale': { prop: 'filter', transform: (v) => `grayscale(${v})`, arbitrary: true },
    'hue-rotate': { prop: 'filter', transform: (v) => `hue-rotate(${v})`, arbitrary: true },
    'invert': { prop: 'filter', transform: (v) => `invert(${v})`, arbitrary: true },
    'saturate': { prop: 'filter', transform: (v) => `saturate(${v})`, arbitrary: true },
    'sepia': { prop: 'filter', transform: (v) => `sepia(${v})`, arbitrary: true },
    'backdrop-blur': { prop: 'backdrop-filter', transform: (v) => `blur(${v})`, arbitrary: true },
    'backdrop-brightness': { prop: 'backdrop-filter', transform: (v) => `brightness(${v})`, arbitrary: true },
    'backdrop-contrast': { prop: 'backdrop-filter', transform: (v) => `contrast(${v})`, arbitrary: true },
    'backdrop-grayscale': { prop: 'backdrop-filter', transform: (v) => `grayscale(${v})`, arbitrary: true },
    'backdrop-hue-rotate': { prop: 'backdrop-filter', transform: (v) => `hue-rotate(${v})`, arbitrary: true },
    'backdrop-invert': { prop: 'backdrop-filter', transform: (v) => `invert(${v})`, arbitrary: true },
    'backdrop-opacity': { prop: 'backdrop-filter', transform: (v) => `opacity(${v})`, arbitrary: true },
    'backdrop-saturate': { prop: 'backdrop-filter', transform: (v) => `saturate(${v})`, arbitrary: true },
    'backdrop-sepia': { prop: 'backdrop-filter', transform: (v) => `sepia(${v})`, arbitrary: true },

    // Transforms (arbitrary supported)
    'rotate': { prop: 'transform', transform: (v) => `rotate(${v})`, arbitrary: true },
    'rotate-x': { prop: 'transform', transform: (v) => `rotateX(${v})`, arbitrary: true },
    'rotate-y': { prop: 'transform', transform: (v) => `rotateY(${v})`, arbitrary: true },
    'scale': { prop: 'transform', transform: (v) => `scale(${v})`, arbitrary: true },
    'scale-x': { prop: 'transform', transform: (v) => `scaleX(${v})`, arbitrary: true },
    'scale-y': { prop: 'transform', transform: (v) => `scaleY(${v})`, arbitrary: true },
    'scale-z': { prop: 'transform', transform: (v) => `scaleZ(${v})`, arbitrary: true },
    'scale-3d': { prop: 'transform', transform: (v) => `scale3d(${v})`, arbitrary: true },
    'skew-x': { prop: 'transform', transform: (v) => `skewX(${v})`, arbitrary: true },
    'skew-y': { prop: 'transform', transform: (v) => `skewY(${v})`, arbitrary: true },
    'translate-x': { prop: 'transform', transform: (v) => `translateX(${v})`, arbitrary: true },
    'translate-y': { prop: 'transform', transform: (v) => `translateY(${v})`, arbitrary: true },
    'translate-z': { prop: 'transform', transform: (v) => `translateZ(${v})`, arbitrary: true },
    'translate-3d': { prop: 'transform', transform: (v) => `translate3d(${v})`, arbitrary: true },
    'perspective': { prop: 'perspective', arbitrary: true },
    'perspective-origin': { prop: 'perspective-origin', arbitrary: true },
    'transform-origin': { prop: 'transform-origin', arbitrary: true },

    // Transitions & Animation (arbitrary supported)
    'transition': { prop: 'transition', arbitrary: true },
    'duration': { prop: 'transition-duration', arbitrary: true },
    'delay': { prop: 'transition-delay', arbitrary: true },
    'ease': { prop: 'transition-timing-function', arbitrary: true },
    'animate': { prop: 'animation', arbitrary: true },
    'animate-duration': { prop: 'animation-duration', arbitrary: true },
    'animate-delay': { prop: 'animation-delay', arbitrary: true },
    'animate-direction': { prop: 'animation-direction', arbitrary: true },
    'animate-fill': { prop: 'animation-fill-mode', arbitrary: true },
    'animate-iteration': { prop: 'animation-iteration-count', arbitrary: true },
    'animate-play': { prop: 'animation-play-state', arbitrary: true },
    'animate-timing': { prop: 'animation-timing-function', arbitrary: true },

    // Positioning (arbitrary supported)
    'static': { prop: 'position', val: 'static' },
    'relative': { prop: 'position', val: 'relative' },
    'absolute': { prop: 'position', val: 'absolute' },
    'fixed': { prop: 'position', val: 'fixed' },
    'sticky': { prop: 'position', val: 'sticky' },
    'top': { prop: 'top', arbitrary: true },
    'right': { prop: 'right', arbitrary: true },
    'bottom': { prop: 'bottom', arbitrary: true },
    'left': { prop: 'left', arbitrary: true },
    'inset': { prop: ['top', 'right', 'bottom', 'left'], arbitrary: true },
    'inset-x': { prop: ['left', 'right'], arbitrary: true },
    'inset-y': { prop: ['top', 'bottom'], arbitrary: true },
    'z': { prop: 'z-index', arbitrary: true },

    // Visibility
    'visible': { prop: 'visibility', val: 'visible' },
    'invisible': { prop: 'visibility', val: 'hidden' },
    'collapse': { prop: 'visibility', val: 'collapse' },

    // Overflow
    'overflow': { prop: 'overflow', arbitrary: true },
    'overflow-x': { prop: 'overflow-x', arbitrary: true },
    'overflow-y': { prop: 'overflow-y', arbitrary: true },
    'overscroll': { prop: 'overscroll-behavior', arbitrary: true },
    'overscroll-x': { prop: 'overscroll-behavior-x', arbitrary: true },
    'overscroll-y': { prop: 'overscroll-behavior-y', arbitrary: true },

    // Cursor & Interaction
    'cursor': { prop: 'cursor', arbitrary: true },
    'pointer-events': { prop: 'pointer-events', arbitrary: true },
    'user-select': { prop: 'user-select', arbitrary: true },
    'resize': { prop: 'resize', arbitrary: true },
    'scroll-behavior': { prop: 'scroll-behavior', arbitrary: true },
    'scroll-m': { prop: 'scroll-margin', arbitrary: true },
    'scroll-mx': { prop: ['scroll-margin-left', 'scroll-margin-right'], arbitrary: true },
    'scroll-my': { prop: ['scroll-margin-top', 'scroll-margin-bottom'], arbitrary: true },
    'scroll-mt': { prop: 'scroll-margin-top', arbitrary: true },
    'scroll-mr': { prop: 'scroll-margin-right', arbitrary: true },
    'scroll-mb': { prop: 'scroll-margin-bottom', arbitrary: true },
    'scroll-ml': { prop: 'scroll-margin-left', arbitrary: true },
    'scroll-p': { prop: 'scroll-padding', arbitrary: true },
    'scroll-px': { prop: ['scroll-padding-left', 'scroll-padding-right'], arbitrary: true },
    'scroll-py': { prop: ['scroll-padding-top', 'scroll-padding-bottom'], arbitrary: true },
    'scroll-pt': { prop: 'scroll-padding-top', arbitrary: true },
    'scroll-pr': { prop: 'scroll-padding-right', arbitrary: true },
    'scroll-pb': { prop: 'scroll-padding-bottom', arbitrary: true },
    'scroll-pl': { prop: 'scroll-padding-left', arbitrary: true },
    'touch': { prop: 'touch-action', arbitrary: true },

    // Object & Image
    'object-fit': { prop: 'object-fit', arbitrary: true },
    'object-position': { prop: 'object-position', arbitrary: true },
    'image-rendering': { prop: 'image-rendering', arbitrary: true },

    // List Style
    'list': { prop: 'list-style-type', arbitrary: true },
    'list-pos': { prop: 'list-style-position', arbitrary: true },

    // Aspect Ratio
    'aspect': { prop: 'aspect-ratio', arbitrary: true },

    // Columns
    'columns': { prop: 'columns', arbitrary: true },
    'column-gap': { prop: 'column-gap', arbitrary: true },
    'column-rule': { prop: 'column-rule-color', arbitrary: true },
    'column-rule-w': { prop: 'column-rule-width', arbitrary: true },
    'column-span': { prop: 'column-span', arbitrary: true },
    'column-width': { prop: 'column-width', arbitrary: true },

    // Container Queries
    'container': { prop: 'container-type', val: 'inline-size' },
    'container-type': { prop: 'container-type', arbitrary: true },
    'container-name': { prop: 'container-name', arbitrary: true },

    // Isolation
    'isolate': { prop: 'isolation', val: 'isolate' },
    'isolation-auto': { prop: 'isolation', val: 'auto' },

    // Mix Blend Mode
    'mix-blend': { prop: 'mix-blend-mode', arbitrary: true },
    'bg-blend': { prop: 'background-blend-mode', arbitrary: true },

    // Mask
    'mask': { prop: 'mask-image', arbitrary: true },
    'mask-mode': { prop: 'mask-mode', arbitrary: true },
    'mask-origin': { prop: 'mask-origin', arbitrary: true },
    'mask-position': { prop: 'mask-position', arbitrary: true },
    'mask-repeat': { prop: 'mask-repeat', arbitrary: true },
    'mask-size': { prop: 'mask-size', arbitrary: true },
    'mask-type': { prop: 'mask-type', arbitrary: true },

    // Clip Path
    'clip': { prop: 'clip-path', arbitrary: true },

    // Float & Clear
    'float': { prop: 'float', arbitrary: true },
    'clear': { prop: 'clear', arbitrary: true },

    // Table Layout
    'table-auto': { prop: 'table-layout', val: 'auto' },
    'table-fixed': { prop: 'table-layout', val: 'fixed' },
    'border-collapse': { prop: 'border-collapse', val: 'collapse' },
    'border-separate': { prop: 'border-collapse', val: 'separate' },
    'border-spacing': { prop: 'border-spacing', arbitrary: true },
    'caption-top': { prop: 'caption-side', val: 'top' },
    'caption-bottom': { prop: 'caption-side', val: 'bottom' },
    'empty-cells-show': { prop: 'empty-cells', val: 'show' },
    'empty-cells-hide': { prop: 'empty-cells', val: 'hide' },

    // Writing Mode
    'writing': { prop: 'writing-mode', arbitrary: true },
    'text-orientation': { prop: 'text-orientation', arbitrary: true },
    'text-dir': { prop: 'direction', arbitrary: true },

    // Hyphens & Word Break
    'hyphens': { prop: 'hyphens', arbitrary: true },
    'break': { prop: 'word-break', arbitrary: true },
    'word': { prop: 'word-spacing', arbitrary: true },
    'whitespace': { prop: 'white-space', arbitrary: true },
    'text-wrap': { prop: 'text-wrap', arbitrary: true },
    'text-nowrap': { prop: 'text-wrap', val: 'nowrap' },
    'text-balance': { prop: 'text-wrap', val: 'balance' },
    'text-pretty': { prop: 'text-wrap', val: 'pretty' },

    // Content
    'content': { prop: 'content', arbitrary: true },
    'content-none': { prop: 'content', val: 'none' },

    // Quotes
    'quotes': { prop: 'quotes', arbitrary: true },

    // Contain
    'contain': { prop: 'contain', arbitrary: true },

    // Appearance
    'appearance': { prop: 'appearance', arbitrary: true },
    'appearance-none': { prop: 'appearance', val: 'none' },

    // Pointer Events
    'pointer-auto': { prop: 'pointer-events', val: 'auto' },
    'pointer-none': { prop: 'pointer-events', val: 'none' },

    // Will Change
    'will-change': { prop: 'will-change', arbitrary: true },

    // Shape Outside
    'shape': { prop: 'shape-outside', arbitrary: true },
    'shape-margin': { prop: 'shape-margin', arbitrary: true },

    // Offset (for positioned elements)
    'offset': { prop: 'outline-offset', arbitrary: true },

    // Print
    'break-after': { prop: 'break-after', arbitrary: true },
    'break-before': { prop: 'break-before', arbitrary: true },
    'break-inside': { prop: 'break-inside', arbitrary: true },
    'box-decoration': { prop: 'box-decoration-break', arbitrary: true },

    // Grid (arbitrary supported)
    'grid-cols': { prop: 'grid-template-columns', arbitrary: true },
    'grid-rows': { prop: 'grid-template-rows', arbitrary: true },
    'col-span': { prop: 'grid-column', arbitrary: true },
    'col-start': { prop: 'grid-column-start', arbitrary: true },
    'col-end': { prop: 'grid-column-end', arbitrary: true },
    'row-span': { prop: 'grid-row', arbitrary: true },
    'row-start': { prop: 'grid-row-start', arbitrary: true },
    'row-end': { prop: 'grid-row-end', arbitrary: true },
    'auto-cols': { prop: 'grid-auto-columns', arbitrary: true },
    'auto-rows': { prop: 'grid-auto-rows', arbitrary: true },
    'auto-flow': { prop: 'grid-auto-flow', arbitrary: true },

    // Min/Max Content
    'min-content': { prop: 'width', val: 'min-content' },
    'max-content': { prop: 'width', val: 'max-content' },
    'fit': { prop: 'width', val: 'fit-content' },
    'prose': { prop: 'max-width', val: '65ch' },

    // Screen Reader
    'sr-only': { 
      prop: ['position', 'width', 'height', 'padding', 'margin', 'overflow', 'clip', 'white-space', 'border'], 
      val: ['absolute', '1px', '1px', '0', '-1px', 'hidden', 'rect(0,0,0,0)', 'nowrap', '0']
    },
    'not-sr-only': { 
      prop: ['position', 'width', 'height', 'padding', 'margin', 'overflow', 'clip', 'white-space', 'border'], 
      val: ['static', 'auto', 'auto', '0', '0', 'visible', 'auto', 'normal', '0']
    },

    // Gradients (NEW - arbitrary required)
    'gradient': { prop: 'background-image', type: 'gradient-linear', arbitrary: true },
    'bg-gradient': { prop: 'background-image', type: 'gradient-linear', arbitrary: true },
    'linear': { prop: 'background-image', type: 'gradient-linear', arbitrary: true },
    'radial': { prop: 'background-image', type: 'gradient-radial', arbitrary: true },
    'conic': { prop: 'background-image', type: 'gradient-conic', arbitrary: true },
    'repeating-linear': { prop: 'background-image', type: 'gradient-repeating-linear', arbitrary: true },
    'repeating-radial': { prop: 'background-image', type: 'gradient-repeating-radial', arbitrary: true },
    'repeating-conic': { prop: 'background-image', type: 'gradient-repeating-conic', arbitrary: true },

    // Gradient modifiers
    'from': { prop: '--cd-gradient-from', arbitrary: true },
    'via': { prop: '--cd-gradient-via', arbitrary: true },
    'to': { prop: '--cd-gradient-to', arbitrary: true },
    'gradient-pos': { prop: 'background-position', arbitrary: true },
    'gradient-size': { prop: 'background-size', arbitrary: true },
  };

  // --- Gradient Direction Mapping ---
  const GRADIENT_DIRECTIONS = {
    'to-t': 'to top',
    'to-tr': 'to top right',
    'to-r': 'to right',
    'to-br': 'to bottom right',
    'to-b': 'to bottom',
    'to-bl': 'to bottom left',
    'to-l': 'to left',
    'to-tl': 'to top left',
    'up': 'to top',
    'down': 'to bottom',
    'left': 'to left',
    'right': 'to right',
  };

  const GRADIENT_SHAPES = {
    'circle': 'circle',
    'ellipse': 'ellipse',
    'closest-side': 'closest-side',
    'closest-corner': 'closest-corner',
    'farthest-side': 'farthest-side',
    'farthest-corner': 'farthest-corner',
  };

  // --- CSS Escape Polyfill ---
  const cssEscape = (function() {
    if (typeof CSS !== 'undefined' && CSS.escape) {
      return CSS.escape;
    }
    return function(value) {
      const str = String(value);
      const len = str.length;
      let result = '';
      let i = 0;

      while (i < len) {
        const code = str.charCodeAt(i);

        // Control characters
        if (code < 0x20 || code === 0x7F) {
          result += '\\' + code.toString(16).toUpperCase().padStart(2, '0') + ' ';
          i++;
          continue;
        }

        // First character restrictions
        if (i === 0) {
          if (code >= 0x30 && code <= 0x39) { // 0-9
            result += '\\' + code.toString(16).toUpperCase().padStart(2, '0') + ' ';
            i++;
            continue;
          }
          if (code === 0x2D) { // -
            if (len === 1 || str.charCodeAt(1) === 0x2D) {
              result += '\\';
            }
            result += str[i];
            i++;
            continue;
          }
        }

        // Characters that need escaping
        if (code === 0x20 || code === 0x21 || (code >= 0x23 && code <= 0x26) || 
            code === 0x27 || code === 0x28 || code === 0x29 || code === 0x2B ||
            code === 0x2C || code === 0x2F || code === 0x3A || code === 0x3B ||
            code === 0x3C || code === 0x3D || code === 0x3E || code === 0x3F ||
            code === 0x40 || code === 0x5B || code === 0x5C || code === 0x5D ||
            code === 0x5E || code === 0x60 || code === 0x7B || code === 0x7C ||
            code === 0x7D || code === 0x7E || code === 0x24 || code === 0x2E) {
          result += '\\' + str[i];
        } else {
          result += str[i];
        }
        i++;
      }
      return result;
    };
  })();

  // --- State Management ---
  const processedClasses = new Set();
  let styleElement = null;
  let ruleIndex = 0;

  // --- Utility Functions ---

  function getStyleElement() {
    if (!styleElement) {
      styleElement = document.getElementById('chadui-inline-styles');
      if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = 'chadui-inline-styles';
        styleElement.setAttribute('data-chadui', 'inline-v2');
        const firstStyle = document.head.querySelector('style, link[rel="stylesheet"]');
        if (firstStyle) {
          document.head.insertBefore(styleElement, firstStyle);
        } else {
          document.head.appendChild(styleElement);
        }
      }
    }
    return styleElement;
  }

  function parseValue(rawValue, useBrackets = false) {
    let value = rawValue.trim();

    if (useBrackets) {
      // Convert underscores to spaces for bracket syntax
      value = value.replace(/_/g, ' ');
    } else {
      // For parentheses, underscores are preserved as-is (user can use spaces directly)
      // But we handle common separators
      value = value.replace(/\s+/g, ' ');
    }

    // Handle CSS function calls
    if (value.startsWith('var(') || value.startsWith('calc(') || 
        value.startsWith('url(') || value.startsWith('clamp(') ||
        value.startsWith('min(') || value.startsWith('max(') ||
        value.startsWith('rgb(') || value.startsWith('rgba(') ||
        value.startsWith('hsl(') || value.startsWith('hsla(') ||
        value.startsWith('oklch(') || value.startsWith('oklab(')) {
      return value;
    }

    // Handle CSS variable shorthand: --var-name → var(--var-name)
    if (value.startsWith('--')) {
      return `var(${value})`;
    }

    // Handle color references (e.g., blue-500 → var(--color-blue-500) or keep as-is)
    if (/^[a-z]+-[0-9]+$/.test(value)) {
      // Could map to CSS variables if available
      return value;
    }

    return value;
  }

  // --- Gradient Builders ---

  function buildLinearGradient(value) {
    // Parse: direction, color1, color2, ...
    // Supports: to-r, 45deg, 0.25turn, etc.
    const parts = value.split(',').map(p => p.trim());
    if (parts.length < 2) return null;

    let direction = parts[0];
    const colors = parts.slice(1);

    // Map direction shorthand
    if (GRADIENT_DIRECTIONS[direction]) {
      direction = GRADIENT_DIRECTIONS[direction];
    }
    // Handle angle values (45deg, 0.25turn, etc.) - keep as-is
    // Handle 'from' syntax for conic-like in linear
    if (direction.startsWith('from ')) {
      direction = direction.replace('from ', '');
    }

    return `linear-gradient(${direction}, ${colors.join(', ')})`;
  }

  function buildRadialGradient(value) {
    // Parse: shape/size/at-position, color1, color2, ...
    // Examples: circle, #667eea, #764ba2
    //           circle at top left, red, blue
    //           ellipse 100px 50px at center, red, blue
    const parts = value.split(',').map(p => p.trim());
    if (parts.length < 2) return null;

    let config = parts[0];
    const colors = parts.slice(1);

    // Map shape keywords
    for (const [key, val] of Object.entries(GRADIENT_SHAPES)) {
      if (config === key || config.startsWith(key + ' ')) {
        break;
      }
    }

    return `radial-gradient(${config}, ${colors.join(', ')})`;
  }

  function buildConicGradient(value) {
    // Parse: [from angle] [at position], color1, color2, ...
    // Examples: from 45deg, red, blue
    //           from 90deg at 25% 25%, red, blue, green
    //           red, blue, green (simple)
    const parts = value.split(',').map(p => p.trim());
    if (parts.length < 2) return null;

    let config = '';
    let colors = parts;

    // Check if first part is configuration (contains 'from' or 'at')
    if (parts[0].includes('from') || parts[0].includes('at')) {
      config = parts[0];
      colors = parts.slice(1);
    }

    // Replace underscores with spaces in config
    config = config.replace(/_/g, ' ');

    if (config) {
      return `conic-gradient(${config}, ${colors.join(', ')})`;
    }
    return `conic-gradient(${colors.join(', ')})`;
  }

  function buildRepeatingGradient(type, value) {
    const builder = type === 'linear' ? buildLinearGradient :
                   type === 'radial' ? buildRadialGradient :
                   buildConicGradient;
    const result = builder(value);
    if (!result) return null;
    return result.replace(type + '-gradient', 'repeating-' + type + '-gradient');
  }

  // --- CSS Rule Generation ---

  function generateCSSRule(className, properties, value, modifier = null) {
    const escapedClass = cssEscape(className);
    let selector = '.' + escapedClass;
    let declarations = '';

    // Build declarations
    if (Array.isArray(properties.prop)) {
      // Multi-property shorthand
      const props = properties.prop;
      const vals = Array.isArray(properties.val) ? properties.val : 
                   Array.isArray(value) ? value : new Array(props.length).fill(value);
      declarations = props.map((p, i) => `${p}: ${vals[i] || vals[0]}`).join('; ');
    } else if (properties.transform) {
      // Transform function
      declarations = `${properties.prop}: ${properties.transform(value)}`;
    } else if (properties.val) {
      // Fixed value
      declarations = `${properties.prop}: ${properties.val}`;
    } else {
      // Arbitrary value
      declarations = `${properties.prop}: ${value}`;
    }

    // Add !important if configured
    if (CONFIG.important) {
      declarations += ' !important';
    }

    // Handle modifiers
    if (modifier) {
      const modifiers = {
        'hover': ':hover',
        'focus': ':focus',
        'focus-visible': ':focus-visible',
        'focus-within': ':focus-within',
        'active': ':active',
        'disabled': ':disabled',
        'checked': ':checked',
        'indeterminate': ':indeterminate',
        'default': ':default',
        'required': ':required',
        'valid': ':valid',
        'invalid': ':invalid',
        'in-range': ':in-range',
        'out-of-range': ':out-of-range',
        'placeholder-shown': ':placeholder-shown',
        'autofill': ':autofill',
        'read-only': ':read-only',
        'first': ':first-child',
        'last': ':last-child',
        'only': ':only-child',
        'odd': ':nth-child(odd)',
        'even': ':nth-child(even)',
        'first-of-type': ':first-of-type',
        'last-of-type': ':last-of-type',
        'only-of-type': ':only-of-type',
        'visited': ':visited',
        'target': ':target',
        'open': '[open]',
        'placeholder': '::placeholder',
        'before': '::before',
        'after': '::after',
        'selection': '::selection',
        'marker': '::marker',
        'file': '::file-selector-button',
        'backdrop': '::backdrop',
        'dark': '[data-theme="dark"] &',
        'light': '[data-theme="light"] &',
        'motion-safe': '@media (prefers-reduced-motion: no-preference)',
        'motion-reduce': '@media (prefers-reduced-motion: reduce)',
        'contrast-more': '@media (prefers-contrast: more)',
        'contrast-less': '@media (prefers-contrast: less)',
        'print': '@media print',
        'screen': '@media screen',
        'landscape': '@media (orientation: landscape)',
        'portrait': '@media (orientation: portrait)',
      };

      if (modifiers[modifier]) {
        const mod = modifiers[modifier];
        if (mod.startsWith('@media')) {
          return `${mod} { ${selector} { ${declarations}; } }`;
        } else if (mod.includes('&')) {
          selector = mod.replace('&', '.' + escapedClass);
        } else {
          selector = '.' + escapedClass + mod;
        }
      } else if (modifier.match(/^(sm|md|lg|xl|2xl):$/)) {
        // Responsive modifiers
        const bp = modifier.replace(':', '');
        const breakpoints = {
          'sm': '640px',
          'md': '768px',
          'lg': '1024px',
          'xl': '1280px',
          '2xl': '1536px'
        };
        const width = breakpoints[bp];
        if (width) {
          return `@media (min-width: ${width}) { ${selector} { ${declarations}; } }`;
        }
      } else if (modifier.match(/^max-(sm|md|lg|xl|2xl):$/)) {
        // Max-width responsive
        const bp = modifier.replace('max-', '').replace(':', '');
        const breakpoints = {
          'sm': '640px',
          'md': '768px',
          'lg': '1024px',
          'xl': '1280px',
          '2xl': '1536px'
        };
        const width = breakpoints[bp];
        if (width) {
          return `@media (max-width: ${width}) { ${selector} { ${declarations}; } }`;
        }
      } else if (modifier.match(/^(supports|not-supports)-/)) {
        // Supports queries
        const feature = modifier.replace(/^(supports|not-supports)-/, '').replace(':', '');
        const type = modifier.startsWith('not-') ? 'not' : '';
        return `@supports ${type}(${feature}) { ${selector} { ${declarations}; } }`;
      } else if (modifier.match(/^group-(hover|focus|active)/)) {
        // Group modifiers
        const state = modifier.replace('group-', '').replace(':', '');
        return `.group:${state} ${selector} { ${declarations}; }`;
      } else if (modifier.match(/^peer-(hover|focus|active)/)) {
        // Peer modifiers
        const state = modifier.replace('peer-', '').replace(':', '');
        return `.peer:${state} ~ ${selector} { ${declarations}; }`;
      }
    }

    return `${selector} { ${declarations}; }`;
  }

  // --- Main Processing Functions ---

  function processArbitraryClass(fullMatch, modifier, key, parenValue, bracketValue) {
    const rawValue = parenValue || bracketValue;
    const useBrackets = !!bracketValue;

    if (!rawValue) return null;

    const properties = PROPERTY_MAP[key];
    if (!properties) {
      if (CONFIG.debug) console.warn(`[ChadUI] Unknown property key: ${key}`);
      return null;
    }

    // Handle gradients
    if (properties.type && properties.type.startsWith('gradient')) {
      const gradientType = properties.type.replace('gradient-', '');
      let gradient = null;

      switch (gradientType) {
        case 'linear':
          gradient = buildLinearGradient(rawValue);
          break;
        case 'radial':
          gradient = buildRadialGradient(rawValue);
          break;
        case 'conic':
          gradient = buildConicGradient(rawValue);
          break;
        case 'repeating-linear':
          gradient = buildRepeatingGradient('linear', rawValue);
          break;
        case 'repeating-radial':
          gradient = buildRepeatingGradient('radial', rawValue);
          break;
        case 'repeating-conic':
          gradient = buildRepeatingGradient('conic', rawValue);
          break;
      }

      if (gradient) {
        return generateCSSRule(fullMatch.trim(), { prop: 'background-image' }, gradient, modifier);
      }
      return null;
    }

    // Parse and process regular value
    const value = parseValue(rawValue, useBrackets);
    return generateCSSRule(fullMatch.trim(), properties, value, modifier);
  }

  function processSimpleClass(fullMatch, key) {
    const properties = PROPERTY_MAP[key];
    if (!properties) return null;

    // Skip if this key supports arbitrary values (should use arbitrary syntax)
    if (properties.arbitrary) return null;

    return generateCSSRule(fullMatch.trim(), properties, null, null);
  }

  function processElement(element) {
    const classAttr = element.getAttribute && element.getAttribute('class');
    if (!classAttr) return;

    const rules = [];

    // Regex for arbitrary values with optional modifiers
    // Matches: [modifier:]cd-key-(value) or [modifier:]cd-key-[value]
    const arbitraryRegex = /(?:(?:^|\s)([a-z0-9-]+):)?(?:^|\s)(cd-([a-z0-9-]+)-(?:\(([^)]+)\)|\[([^\]]+)\]))/gi;

    // Regex for simple utilities
    const simpleRegex = /(?:^|\s)(cd-([a-z0-9-]+))(?=\s|$)/gi;

    let match;

    // Process arbitrary value classes
    arbitraryRegex.lastIndex = 0;
    while ((match = arbitraryRegex.exec(classAttr)) !== null) {
      const modifier = match[1] || null;
      const fullMatch = match[2];
      const key = match[3];
      const parenValue = match[4];
      const bracketValue = match[5];

      if (processedClasses.has(fullMatch)) continue;

      const rule = processArbitraryClass(fullMatch, modifier, key, parenValue, bracketValue);
      if (rule) {
        rules.push(rule);
        processedClasses.add(fullMatch);
        if (CONFIG.debug) console.log(`[ChadUI] Generated: ${rule}`);
      }
    }

    // Process simple utility classes
    simpleRegex.lastIndex = 0;
    while ((match = simpleRegex.exec(classAttr)) !== null) {
      const fullMatch = match[1];
      const key = match[2];

      if (processedClasses.has(fullMatch)) continue;
      if (fullMatch.includes('(') || fullMatch.includes('[')) continue;

      const rule = processSimpleClass(fullMatch, key);
      if (rule) {
        rules.push(rule);
        processedClasses.add(fullMatch);
        if (CONFIG.debug) console.log(`[ChadUI] Generated: ${rule}`);
      }
    }

    // Batch insert rules
    if (rules.length > 0) {
      const sheet = getStyleElement().sheet;
      rules.forEach(rule => {
        try {
          sheet.insertRule(rule, sheet.cssRules.length);
          ruleIndex++;
        } catch (e) {
          if (CONFIG.debug) console.warn('[ChadUI] Failed to insert rule:', rule, e);
        }
      });
    }
  }

  // --- Initialization ---

  function init() {
    // Process existing elements
    document.querySelectorAll('*').forEach(processElement);

    // Set up MutationObserver
    const observer = new MutationObserver((mutations) => {
      const elementsToProcess = new Set();

      mutations.forEach(mutation => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          elementsToProcess.add(mutation.target);
        } else if (mutation.type === 'childList') {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              elementsToProcess.add(node);
              if (node.querySelectorAll) {
                node.querySelectorAll('*').forEach(el => elementsToProcess.add(el));
              }
            }
          });
        }
      });

      elementsToProcess.forEach(processElement);
    });

    observer.observe(document.documentElement || document.body, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true
    });

    if (CONFIG.debug) {
      console.log('[ChadUI] Inline parser v2.0 initialized');
      console.log(`[ChadUI] Processed ${processedClasses.size} classes`);
    }
  }

  // Auto-init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // --- Public API ---
  window.ChadUI = window.ChadUI || {};
  window.ChadUI.processElement = processElement;
  window.ChadUI.processAll = () => {
    document.querySelectorAll('*').forEach(processElement);
    return processedClasses.size;
  };
  window.ChadUI.getStats = () => ({
    processedClasses: processedClasses.size,
    rulesGenerated: ruleIndex
  });
  window.ChadUI.config = (options) => Object.assign(CONFIG, options);
  window.ChadUI.addProperty = (key, config) => PROPERTY_MAP[key] = config;

})();
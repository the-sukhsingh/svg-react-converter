# SVG → React VS Code Extension

## Internal Specification & Development Blueprint

---

# 1. 🎯 Objective

Build a VS Code extension that **automatically converts raw SVG code into React-compatible JSX** during paste or via manual command.

The extension should:

* Improve developer workflow speed
* Eliminate manual SVG cleanup
* Produce clean, React-ready output

---

# 2. 🧩 Problem Statement

Raw SVGs (from Figma, Illustrator, web, etc.) are **not directly usable in React** because:

* They use **kebab-case attributes** (`stroke-width`)
* They use **invalid JSX attributes** (`class`)
* They include **unnecessary metadata** (`xmlns`, `version`)
* They are not optimized for component usage

This leads to:

* Developer friction
* Repetitive manual edits
* Increased chance of bugs

---

# 3. 💡 Proposed Solution

A VS Code extension that:

1. Detects SVG input (paste or selection)
2. Parses SVG safely (AST/DOM-based, not regex-first)
3. Transforms attributes into JSX-compatible format
4. Cleans unnecessary attributes
5. Replaces content in editor instantly

---

# 4. ⚙️ Core Functionalities

## 4.1 Auto-Conversion on Paste (Primary Feature)

* Trigger: `onDidChangeTextDocument`
* Detect if inserted text contains `<svg`
* Transform and replace in real-time

---

## 4.2 Manual Command

Command:
`SVG to React: Convert SVG`

* Works on selected text
* Fallback if auto mode is disabled

---

## 4.3 Attribute Transformation Rules

| SVG Attribute | React Equivalent |
| ------------- | ---------------- |
| class         | className        |
| stroke-width  | strokeWidth      |
| fill-rule     | fillRule         |
| clip-path     | clipPath         |
| stop-color    | stopColor        |

### Rule:

Convert:
kebab-case → camelCase

---

## 4.4 Attribute Cleanup

Remove:

* `xmlns`
* `xmlns:xlink`
* `version`
* Comments (`<!-- -->`)

---

## 4.5 Output Behavior

* Replace only the pasted/selected range
* Preserve indentation (basic level)
* Avoid breaking surrounding code

---

# 5. 🧠 Technical Design

## 5.1 Architecture Overview

```
Editor Event → SVG Detector → Transformer → Editor Replace
```

---

## 5.2 Modules

### 1. Extension Entry (`extension.ts`)

* Register listeners
* Register commands

### 2. Transformer (`transformer.ts`)

* SVG parsing
* Attribute conversion
* Cleanup logic

### 3. Utilities

* Case conversion helper
* SVG detection helper

---

## 5.3 Event Handling Strategy

VS Code does NOT provide direct paste hooks.

### Workaround:

Use:

```
workspace.onDidChangeTextDocument
```

Detect:

* Single content change
* Inserted text includes `<svg`

---

## 5.4 Transformation Strategy

### ❌ Avoid:

* Pure regex-based transformations (fragile)

### ✅ Preferred:

* DOM parsing using `cheerio` or similar

---

## 5.5 Transformation Algorithm

1. Load SVG into parser
2. Traverse all nodes
3. For each attribute:

   * Convert kebab-case → camelCase
   * Replace invalid names (`class → className`)
4. Remove unwanted attributes
5. Serialize back to string

---

# 6. 📦 Tech Stack

* TypeScript
* VS Code Extension API
* Cheerio (HTML/XML parser)
* Optional:

  * SVGO (optimization)
  * Prettier (formatting)

---

# 7. 🚀 MVP Scope (Build First)

Focus ONLY on:

### Phase 1 (Must Have)

* Detect pasted SVG
* Convert attributes to camelCase
* Replace in editor
* Manual command support

---

### Phase 2 (Should Have)

* Remove unnecessary attributes
* Handle edge cases (nested SVG elements)
* Improve formatting

---

### Phase 3 (Nice to Have)

* Wrap in React component
* Add props support
* Prettier formatting
* Settings toggle (auto-convert on/off)

---

# 8. ⚠️ Edge Cases & Considerations

## 8.1 False Positives

* Text containing `<svg` but not actual SVG

## 8.2 Large SVG Files

* Performance concerns
* Must keep transformation fast (<100ms ideal)

## 8.3 Partial Paste

* Incomplete SVG should not break editor

## 8.4 Attribute Conflicts

* Already camelCase attributes should not be modified

## 8.5 Formatting Issues

* Avoid collapsing structure
* Maintain readability

---

# 9. 🧪 Testing Strategy

## Unit Tests

* Attribute conversion
* Cleanup rules

## Integration Tests

* Paste simulation
* Command execution

## Manual Testing

* Paste SVG from:

  * Figma
  * SVG files
  * Web sources

---

# 10. 📊 Performance Goals

* Transformation time: < 50ms (small SVG)
* No UI blocking
* Minimal memory usage

---

# 11. 🔐 Safety & UX Considerations

* Do NOT modify non-SVG content
* Provide undo support (native VS Code undo)
* Avoid aggressive auto-editing

---

# 12. 🧩 Extensibility

Future capabilities:

* Convert to React Native SVG
* Generate icon components automatically
* Batch SVG conversion
* Live preview panel

---

# 13. 🛣️ Future Roadmap

* SVGO integration (optimize SVG)
* JSX → TSX conversion
* Icon library generator
* Drag-and-drop SVG import
* AI-assisted SVG cleanup (optional advanced idea)

---

# 14. 📌 Success Criteria

The extension is successful if:

* Developers can paste SVG and use it **without manual edits**
* Conversion is **accurate and instant**
* Works reliably across common SVG sources

---

# 15. 🏁 Final Notes

This extension should prioritize:

* Simplicity
* Speed
* Reliability

Avoid over-engineering early.
Focus on a clean MVP and iterate.

---

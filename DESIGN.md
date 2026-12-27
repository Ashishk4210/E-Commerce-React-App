---
name: The Goods Co.
description: A calm, precise catalog for discovering and shopping everyday goods
colors:
  page: "#f6f7f8"
  surface: "#ffffff"
  surface-raised: "#eef0f2"
  ink: "#191a1c"
  ink-soft: "#414348"
  muted: "#74777d"
  line: "#dfe1e4"
  line-strong: "#bfc2c7"
  accent: "#73302a"
  accent-hover: "#58231f"
  accent-ink: "#ffffff"
  focus: "#315fe8"
  footer: "#1b1c1f"
  footer-ink: "#f6f7f8"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(52px, 7vw, 92px)"
    fontWeight: 520
    lineHeight: 0.98
    letterSpacing: "-0.085em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(30px, 4vw, 44px)"
    fontWeight: 520
    lineHeight: 1.08
    letterSpacing: "-0.055em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(34px, 4vw, 56px)"
    fontWeight: 520
    lineHeight: 1.04
    letterSpacing: "-0.055em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "15px"
    lineHeight: 1.55
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "11px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "0.12em"
rounded:
  square: "0"
  pill: "50px"
spacing:
  page-gutter: "clamp(20px, 5vw, 76px)"
  content-width: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.square}"
    padding: "0 19px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.square}"
    padding: "0 19px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "0 19px"
    height: "48px"
  input-search:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "12px 2px"
    height: "auto"
---

# Design System: The Goods Co.

## Overview

**Creative North Star: "The Precise Goods Catalog"**

The system is quiet, editorial, and catalog-led. Cool white and graphite surfaces hold crisp product imagery, while fine borders and a restrained oxblood accent add definition without retail clutter. It uses strong, left-aligned headlines but keeps controls and metadata compact, so the catalog remains the visual authority.

The interface is built around Apple-like restraint and Linear-like precision: generous framing, tight type, low-radius geometry, and deliberate transitions. The catalog supports discovery, inspection, saving, and bag actions without presenting account or checkout capabilities that do not exist.

**Key Characteristics:**
- Cool neutral surfaces with graphite text
- Restrained oxblood used for identity, status, and interaction emphasis
- Editorial display type paired with compact operational labels
- Crisp contained product imagery on flat raised surfaces
- Fine-line structure instead of cards, shadows, or heavy decoration

## Colors

The palette uses cool neutrals for almost the entire surface, with oxblood reserved for selective emphasis and the footer for a dark structural anchor.

### Primary
- **Restrained Oxblood** (`{colors.accent}`): Section labels, rating stars, hover emphasis, and the primary dark button's hover state. The hover tone is `{colors.accent-hover}`; light content on it uses `{colors.accent-ink}`.

### Secondary
- **Cool Raised Surface** (`{colors.surface-raised}`): Product imagery frames, intro catalog panels, and the detail-image stage.

### Neutral
- **Cool Page** (`{colors.page}`): Main page canvas and dark-button text context.
- **White Surface** (`{colors.surface}`): Popovers and raised controls.
- **Graphite Ink** (`{colors.ink}`): Headings, primary text, primary button fills, and dominant controls.
- **Soft Graphite** (`{colors.ink-soft}`): Navigation, titles, descriptions, and secondary copy.
- **Muted Graphite** (`{colors.muted}`): Supporting labels, metadata, placeholders, and empty states.
- **Fine Line** (`{colors.line}`): Page divisions, header borders, and panel rules.
- **Strong Line** (`{colors.line-strong}`): Search underlines, count badges, and outline borders.
- **Footer Ink** (`{colors.footer-ink}`) on **Deep Footer** (`{colors.footer}`): High-contrast footer structure.

### Named Rules
**The One Voice Rule.** Oxblood is reserved for one meaning at a time: identity, rating/status emphasis, or direct interaction emphasis. It is not used as a large surface.

**The Fine Rule Doctrine.** Prefer `{colors.line}` or `{colors.line-strong}` to separate content over containers, shadow, or filled panels.

## Typography

**Display Font:** Apple/system sans-serif stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Body Font:** The same system stack
**Label Font:** The same system stack

The type system is singular rather than paired: a system sans-serif shifts from large, tightly tracked display faces to compact, widely tracked labels. Sharp negative tracking creates editorial confidence; body copy remains readable and unembellished.

### Hierarchy
- **Display** (520, `clamp(52px, 7vw, 92px)`, 0.98): Home promise and dominant 404/account language.
- **Headline** (520, `clamp(30px, 4vw, 44px)`, 1.08): Collection and section headings.
- **Title** (520, `clamp(34px, 4vw, 56px)`, 1.04): Product and listing titles.
- **Body** (400, 15px, 1.55): Base interface copy; detail descriptions use 14px with 1.8 line-height.
- **Label** (650, 11px, 1.2, `0.12em` letter spacing): Section labels and uppercase footer headings.
- **Metadata** (12–13px, 400–600): Catalog titles, prices, breadcrumbs, ratings, and supporting actions.

### Named Rules
**The Tight Display Rule.** Hero and section headings use negative letter spacing (`-0.055em` to `-0.085em`) and compact line heights. Metadata keeps normal or slightly open tracking.

**The Real Data Rule.** Titles, prices, ratings, descriptions, and result counts come from the live catalog and remain visually secondary to the product image and primary action.

## Layout

The page is centered in a `1320px` maximum content container with a fluid gutter (`clamp(20px, 5vw, 76px)`). The home splits a left promise from a live two-product editorial stage, then begins a collection section beneath a fine top rule. Catalog grids use 4 columns on desktop, 3 at tablet, and 2 on small screens.

At `900px`, the header becomes a 2-column shell and the primary navigation hides; at `640px`, it becomes a 2-row mobile header with brand and Shop in the first row and utility actions in the second. The mobile page stacks the home promise and catalog stage, detail layout, footer, and account-style pages.

Spacing is open but sectional: home introduction padding scales from 60–126px, collection blocks move to 84–144px, and cards add 40px row gaps. Breakpoints are 900px and 640px; the 320px minimum viewport is preserved by `html` and `body`.

### Named Rules
**The Catalog First Rule.** Section headings, metadata, and utility copy frame catalog content rather than displacing it.

## Elevation & Depth

The system is flat by default. Depth comes from tonal changes, fine borders, and one structural shadow for the category popover. The header uses translucent background and backdrop blur; that is surface separation, not a card elevation system. No product-card shadow is used.

### Shadow Vocabulary
- **Popover Depth** (`box-shadow: 0 18px 40px rgb(0 0 0 / 11%)`): The category menu only.

### Named Rules
**The Flat Surface Rule.** Product cards and catalog panels do not cast shadows. Use `{colors.surface-raised}` for an image stage and `{colors.line}` for separation.

## Shapes

The form language is deliberately crisp: square buttons, square search fields, square or rectangular catalog imagery, and only pill-shaped count badges. Borders are thin and predominantly 1px. Images are not decorative cards; they are contained within neutral raised surfaces and retain the geometry of their product frame.

## Components

### Buttons
- **Shape:** Square; no corner radius (0).
- **Primary:** Graphite fill with page-text color, 48px minimum height, 19px horizontal padding, 13px semibold copy, 20px gap before an arrow.
- **Hover / Focus:** Primary buttons move -2px and shift to oxblood with light text. Outline buttons become surface-backed with a strong graphitic border. All interactive elements use a 2px focus ring with a 4px offset.
- **Secondary / Outline:** Transparent fill, strong-line border, graphite text; hover restores the white surface and graphitic border.
- **Text / Underline:** Compact 13px link or 12px action text, with a fine strong-line border that becomes oxblood on hover.

### Inputs / Fields
- **Search:** Transparent, 12px vertical and 2px horizontal padding, no outer radius, and a strong-line bottom border.
- **Placeholder:** Muted graphite.
- **Submit:** Graphite fill with an ink-colored 1px border and page-text ink context; hover reverses it to transparent with graphite text.

### Cards / Containers
- **Corner Style:** Square; no radius.
- **Background:** Raised cool surface for image areas.
- **Shadow Strategy:** None.
- **Border:** None on cards; fine rules separate listing and detail sections.
- **Internal Padding:** 18–34px for product imagery and 13px above card metadata.

### Navigation
- **Style:** Compact 13px soft-graphite links with 28px gaps and a sticky 76px translucent header.
- **Default / Hover:** Links become oxblood on hover. The category menu is a 440px, 2-column surface with a popover shadow and 180ms entrance motion.
- **Mobile:** Header is 68px at 900px and becomes a two-row shell at 640px. Shop remains available, utility actions fill the second row.
- **Search:** Opens an inline search panel beneath the header with a bottom-bordered field.

### Count Badge
- **Shape:** Circular pill, 19px high, 1px strong-line border.
- **Typography:** 10px in Graphite Ink.
- **Behavior:** Only appears for saved items and bag when a count exists; the bag badge is always present even at zero.

### Product Card
- **Character:** Flat catalog object with no visible enclosing border.
- **Image:** Full-width raised surface, 0.87 aspect ratio on desktop, contained product photography with scaled padding.
- **Metadata:** 13px soft-graphite title, 13px semibold graphite price, 11px muted rating, and optional underline text action.

## Do's and Don'ts

### Do:
- **Do** use the system sans-serif stack and keep display letter spacing negative.
- **Do** keep content in the `1320px` centered container and use the fluid page gutter.
- **Do** use fine `{colors.line}` rules before containers or shadows.
- **Do** keep product imagery contained on `{colors.surface-raised}` with no card shadow.
- **Do** provide a 2px `{colors.focus}` focus ring with 4px offset.
- **Do** preserve reduced-motion behavior by reducing durations to `0.01ms`.

### Don't:
- **Don't** add radii to buttons, fields, or catalog cards; square geometry is normative.
- **Don't** turn oxblood into a large surface or general background.
- **Don't** add decorative shadows to product cards or page sections.
- **Don't** fabricate account, checkout, support, or commercial features that are not implemented.
- **Don't** replace live catalog data with hardcoded product content.

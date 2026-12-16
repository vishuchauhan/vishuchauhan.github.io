# Design decisions

## Round 1: initial version (2026-12-16)

### Concept: the engineering title block
The narrative is "from the shop floor to the boardroom". I wanted a visual language from the shop floor that would not become a blueprint pastiche. The engineering drawing's **title block** (the bordered grid in the corner of every drawing, holding part number, revision and approvals) became the structural device. Each case study opens with one that carries real metadata: role, team, period and type. The work index reads like a **parts list**: category, item, description and status.

### Color
| Token | Hex | Use |
|---|---|---|
| Paper | `#f2f3ef` | Cool drafting-paper background |
| Ink | `#1a1d21` | Text and rules |
| Graphite | `#59626d` | Secondary text, loss bars in charts |
| Rule | `#c8ccd0` | Hairlines |
| Layout blue | `#2340c4` | The single accent: links, actions, the data series |
| Brass | `#8c6a23` | Reserved for finance and research items |

Layout blue is the machinist's marking dye (Dykem) painted on metal before scribing lines, so it is a real shop-floor color. I rejected warm cream with terracotta, dark with acid green, and gradients as generic defaults. In charts, layout blue is the only categorical color. The data-viz validator failed brass on chroma, so brass is never used as a data series.

### Type
- **Archivo**, a variable font with a width axis. Headlines use a condensed width (wdth 62–80) for an engineering-drawing feel at large sizes. UI and labels use the normal width.
- **Source Serif 4** for long-form case study text, so case studies read like reports and research reads like a working paper.
- Sentence case throughout. No all-caps eyebrow labels and no single accented word in headlines. The hero's second line is blue because the line itself is the destination of the career route, not to accent a word.

### Motion
One orchestrated moment: the career route line draws across five stations on load, and the stations fade in along it. It respects `prefers-reduced-motion`. Every other motion responds to user action (hover tints, menu).

### Different case study formats for different kinds of work
- **Consulting** (IBC client engagement, AviLux, Augury): situation, complication and question memo; a numbered approach strip (a real sequence); tables.
- **Products** (OmniPart, ShiftSense, Reorder Autopilot, CampusAtlas, BodyStory): framed real screenshots, formulas, benchmark tables, and an explicit "my part" section.
- **Research** (oil and the quant studies): an abstract with a brass rule, and a "held up / did not hold" verdict list. Negative results are shown as results.

### Information architecture
Nine areas, six in the primary navigation. Recruiter Mode gets its own filled button ("Hiring? Pick a role") so it doesn't compete with section links. Contact sits in the footer and in the mobile menu. Every case study is reachable from three places: the home selection, a section index, and Recruiter Mode.

### No photograph in round 1
As briefed, the hero is typographic. The photograph will be integrated in round 2 after review.

### Accessibility and quality floor
- Skip link; visible focus ring in layout blue.
- 44 px minimum touch targets on buttons and the menu.
- Semantic headings and lists; `aria-pressed` on filters and role buttons.
- Charts have `role="img"` labels and readout tables alongside.
- Layout tested responsive from 320 px.

## Round 3
- Mobile navigation is a separate panel outside the header. A fixed element inside a filtered, transformed or perspective ancestor is positioned against that ancestor; raising z-index cannot fix this.
- The footer carries a short personal statement; attribution and AI-use notes live on the Site credits page, in README.md and in AGENT_LOG.md.
- Homepage hierarchy: headline and introduction, portrait, facts, professional record (labelled as real, not simulated), then four featured projects whose results are each labelled simulated, synthetic benchmark or out-of-sample.
- Consulting shows an approach diagram for each engagement instead of a list, and research shows question, method, finding and limits so null results are as visible as positive ones.
- Condensed display type is limited to headings, numbers and short labels; running text uses the serif or the regular sans.


## Round 5: confidential case studies

- A confidential case uses the normal case layout, but its key-result line says the findings are confidential rather than showing a number.
- Visuals are original and synthetic, never redrawn from client material. The workflow reuses the existing numbered-phase pattern (six columns on desktop, stacked on mobile). The network is a small hand-built SVG in the site palette, with a dashed "Synthetic example" tag, an in-chart "Synthetic data" note and a caption saying it is unrelated to client findings.
- The isolated node is drawn hollow and dashed, so the difference between a recurring pattern and an isolated observation does not depend on colour alone.

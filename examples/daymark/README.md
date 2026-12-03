# Daymark

Daymark is a fictional city culture guide. Visitors browse the March programme, filter by category and bookmark events for later. Open [index.html](index.html) in a browser to try it. It also runs from any static server.

- [ImageGen design reference](reference.png)
- [Desktop browser capture, 1440 × 900](desktop.png)
- [Mobile browser capture, 390 × 844](mobile.png)
- [Standalone tram artwork](tram.png)

## Brief and first action

The opening pairs a one-line headline with a tram print. “Browse events” jumps to the programme and focuses the current category. A date, event name, venue, and category are available in each row. Bookmarking updates the saved count and keeps the selection in browser storage where available. The saved view supports removing bookmarks. Returning to the programme retains its category and focuses the selected filter.

## ImageGen prompts

### Desktop reference

> Use case: ui-mockup. Make one horizontal 1600×1000 full-screen flat browser-free frontend concept of Daymark, an independent guide to the arts around a city’s streets. It must look like an excellent actual website at 1440×900, square 90° projection and crisp typography, readable around all edges, no surrounding frame. First job: find an event by filtering or saving. Strong Swiss International / independent print-programme art direction with clean warm white #f3f2e9 paper, near-black #171714, and strong flat chartreuse #e2f24b. Oversize bold tight uppercase neo-grotesk title used once, 88–110px large on desktop. Thin near-black rules and table typographic details, strictly zero gradients or shadows, no boilerplate. Distinct layout: centered max-width 1320 content with 56px page margins. Header on warm paper 60px high one row, compact heavy wordmark “Daymark.” anchored left, “City culture guide” in middle, “Saved (0)” as quiet rectangular outlined button aligned right. Then striking print-poster feature split from y=85 to y=440. The left 56% is light paper, large title “GO OUT.” on one line, a small second line “A field guide to the city after work.”, then “Browse events” dark filled compact rectangular button. The right 44% is a beautifully graphic crop of night tram-window urban architecture, monochrome black ink against acidic chartreuse paper, printed as fine newspaper halftones and ink-defined geometries. Tight rectangular media, no words or signs legible inside art, full height flush to the adjacent copy panel. Image should feel like black night urban tram photo on chartreuse screenprint, not a stock photo. Below the opening, a neatly ruled compact calendar section. On one horizontal line left aligned section title “What’s on” medium 38px heavy, right “14–27 March”. Directly below 44px tall category controls on left “All”, “Music”, “Art”, “Film”, “Markets”. Active “All” in chartreuse with black border. Controls look like flat understated editorial filters. At bottom show at least five clearly separated table-like event rows with responsive semantics. Columns for large weekday and date, then event title and quieter location, then one simple small uppercase category, then a roughly square outline bookmark-icon button. Use sample row content first three “Night Signals / Signal House / MUSIC”, “Soft Structures / Workshop 6 / ART”, “Cinema in the Courtyard / The Foundry / FILM”, plus “Paper Market / West Arcade / MARKETS”, “Listening Room / The Parlour / MUSIC”. Crisp flat ink and careful horizontal spacing. One product section concept, original trademarks, no decorative badges.

### Standalone artwork

> Use case: stylized-concept. Generate the standalone top-right rectangular poster illustration from the supplied Daymark website design; Image 1 is reference for subject, print treatment and palette. Crop to only the artwork. The graphic is a close low-angle view of a night street tram heading left to right on a turn with anonymous quiet silhouette passengers and blocky urban stone facades. Black ink on plain acidic yellow-chartreuse #e2f24b screenprint paper, bold flat tones, organic fine stippled newspaper halftone in midtones, moody but graphic, one point perspective, streetcar spans the whole wide image and moves across the foreground. Square edges, no border, no paper surround, no texture gradients or other color. Landscape horizontal 3:2. No web UI, no headers, no buttons, no lettering, no words, signs, logos or numbers. This is the exact reusable stand-alone editorial media for the upper-right of the design.

## Implementation and verification

The implementation reproduces the poster's paper-and-ink palette, acid-yellow accent, oversized type, tram framing, ruled event rows, compact square controls and opening copy. It uses Impact and Arial-family system type. The narrow layout puts the tram crop below the opening text and moves each category under its venue. A sixth sample event completes the date range. The browser rendering uses the separately generated tram asset and a flat paper color.

Compared the reference and final screen at the reference’s 1568 × 1003 dimensions. The comparison led to less crowding in the headline, tighter event rows, wider category controls and a clearer bookmark symbol.

Headless Chromium opened the local entry directly from disk. At 1440 × 900, tested jump to events, filter selection, keyboard bookmarking, saved view, return focus, bookmarks retained on reload, removal and the empty state. At 390 × 844, tested touch filtering and bookmarking under reduced motion. At both widths and 820 × 1180, checked image loading, page width and console errors. Demo events are sample data.

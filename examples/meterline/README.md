# Meterline

Meterline is a responsive building electricity dashboard with local sample readings and events. Open [index.html](index.html) in a browser. Try selecting **7 days**, filtering events to **Open**, and acknowledging the peak demand alert.

## Reference and rendered screens

| Design reference | Desktop render | Mobile render |
| --- | --- | --- |
| [ImageGen reference](reference.png) | [1440 × 900](desktop.png) | [390 px, full page](mobile.png) |

The reference uses a graphite surface, an olive area plot, and amber alert status. The implementation follows the header, time selector, single metric band, main chart, and event list. The chart is driven by sample readings, with 15-minute, hourly, and six-hour intervals. The event list stacks its fields at narrow widths. Acknowledgements last until reload.

## Browser checks

Headless Chromium via Playwright checked the reference at its native size and captured the final desktop and mobile views. Checks covered changes to the plot and energy totals for each time range, keyboard reading navigation, focus after acknowledgement, filter and empty states, touch controls, and horizontal overflow down to 320 px. The page reported no browser errors during the test.

The visual comparison covered page hierarchy, above-the-fold copy, the chart's placement and threshold, the compact event rows, and the color and typography system. The browser uses platform fonts, a flat chart fill, and slightly tighter vertical spacing to keep the events visible on a 900 px desktop.

## ImageGen prompt

```text
Use case: ui-mockup. Asset type: full desktop rendered browser viewport design reference. Generate one horizontal 1440x900 / 16:10 design, clean edge-to-edge screenshot without device frame or browser chrome, for "Meterline", a focused electricity dashboard for the building operator at Harbour Exchange. High-end editorial industrial instrumentation, printable-grade hierarchy, subdued charcoal (#141917), chartreuse olive (#c8d575) for chart and active controls, muted gray-green (#9aa99e) secondary text, hairline separators (#333c37), restrained amber alert labels. No glowing outlines, shadows or ornamental icons. Grid of open sections and horizontal rules, no floating cards. Thin top navigation row with small simple outlined square lightning emblem, Meterline, "Harbour Exchange" aligned right with a small muted demo-data status. Inset main area max 1180px with comfortable 64–96px horizontal padding. Opening row: left prominent slightly condensed 48px medium-weight "Building energy", short subtext "Harbour Exchange · London"; right compact segmented control "Today" (selected), "7 days", "30 days". Beneath, one row of three spacious inline metrics with small labels and large tabular values, separated by fine vertical divisions: "Energy used" "1,248 kWh"; "Peak demand" "86.4 kW"; "Open alerts" "2". Under thin rule, title "Power demand", small text "15-minute readings · kW", and a broad single green filled time-series, vertical scale 0–100, bottom marks "00:00" through "24:00", an amber dotted "80 kW threshold". Under another rule, "Events" on left and minimal text filter controls "All" "Open" "Acknowledged" on right. Compact three-row event table with left alert terms "Peak demand exceeded", "Meter connection interrupted", "Scheduled load reduction", second column zones, third event time, fourth small non-glowing status labels, right-most one subtle outlined "Acknowledge" per open item. All typography readable and all controls buildable as accessible HTML, CSS, and SVG lines. Design one genuinely complete operator workspace, using sample data. No extra widgets, city illustrations, external logos, gradients against the dark surface, or photo. Composition varies through open rows, tabular data, and chart; medium-density, no need for a vertical sidebar.
```

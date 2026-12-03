# Driftform

A ceramic product page for the Rill Pour-over Set. Open [index.html](index.html) after cloning the repository. Choose a glaze, set a quantity, and add the set to the bag. Bag quantities can be changed or removed. The example uses local browser storage when available.

## Reference to implementation

The first action is visible beside the photograph. The reference establishes the large product image, serif hierarchy, and terracotta accents. The controls and care disclosure use native HTML. The standalone product photograph shows the Terracotta finish, and the selected glaze is reflected in the form and shopping bag.

- [ImageGen design reference](reference.png)
- [Matching browser viewport at 1487 × 1058](reference-viewport.png)
- [Desktop at 1440 × 900](desktop.png)
- [Mobile at 390 × 844](mobile.png)
- [Shopping bag at 1440 × 900](bag.png)

## Browser checks

Headless Chromium opened the actual `index.html` file at desktop and mobile widths. The checks covered keyboard glaze selection, adding two items, subtotal updates, separate glaze entries, removal, persistence after reload, Escape, focus restoration, and opening and closing care details. A 320 px width check verified the page fits horizontally and both order stepper buttons are at least 44 px wide.

The native-size browser capture retains the reference's grid, headings and principal copy, warm palette, closely matched product crop, circular swatches, and rectangular primary button. The smaller desktop viewport trims the photo to keep its caption visible. On mobile, the photo and controls stack in reading order. The swatches use flat CSS colors and a selected outline in place of the reference's textured finish.

## ImageGen prompts

Design reference

```text
Use case: ui-mockup. Generate ONE horizontal full 16:10 e-commerce webpage concept for the invented ceramics studio Driftform, a realistic straight-on browser screenshot with no browser chrome, about 1440×900. This is the entire compact product detail page (one main section and minimal footer). Strong art direction, premium contemporary independent craft. Thin rust-red accent #a44931, off-white cotton #f9f4e9, dark umber #271f19, warm tones on matte materials. Editorial grid. Header around 78px tall with the wordmark "Driftform." in dark serif left, centered small uppercase "CERAMICS STUDIO", functional text "Bag (0)" on right with thin underline. Rule below header. Main section inset by about 58px from left and right. Its dominant left 59% is a large tall-crop editorial photograph: attractive sculptural hand-thrown terracotta ceramic pour-over coffee dripper with vertical ridges atop short round matching coffee carafe with a small curved handle, on a mottled dusty peach plaster plinth with warm natural sun, broad shadow from the right. Product and framed crop matter more than background. No logos within photo. Right 36% is a print-catalog style order form aligned to the center of the photograph vertically. Large warm near-black refined editorial serif title on two lines: "Rill Pour-over Set". Small text "$84.00". One natural text paragraph "A hand-thrown stoneware dripper and carafe for the first quiet cup of the day." Fine warm gray horizontal rule. Label "Glaze / Terracotta" with three affordant circular glaze swatches: terracotta selected with outline, speckled oatmeal, sage. Row of boxed stepper with "−  1  +" and deep rust square-cornered button "Add to bag" in white. Underneath, thin rules and a single expandable strip "Materials & care" with plus. Left photo caption under photograph "01 / Rill in Terracotta" small uppercase tracking. Minimal footer hairline and left-aligned "Driftform Ceramics". All type and controls can be implemented as semantic HTML, no floating window, no fake reviews, no photo overlays, no unrelated links, no extra badges or duplicate words. Confident proportional whitespace, calm and tangible art direction, no gradients in interface. Product is large enough to see individual ceramic ridges clearly. English text exactly as supplied. One self-contained panel.
```

Standalone product photograph, with the design reference attached

```text
Use case: product-mockup. Asset type: clean product photograph for the large left region of the Driftform Rill Pour-over Set ecommerce concept. Input 1 is the design reference for product, crop, light and color; generate a separate clean photograph that accurately matches only its left product photograph. Entire canvas is the photograph. The object is a sculptural hand-thrown unbranded terracotta ceramic pour-over coffee dripper, wide cone with strong vertical ridges, seated atop a short round matching coffee carafe with small curved handle on the right, on a mottled dusty peach plaster plinth. Strong warm natural sun from upper left with subtle bounced light and a broad diagonal shadow on the right against the sandy terracotta-plaster wall. Object large in the frame with top, side and bottom breathing room, viewed frontal slightly above eye level with 50 mm lens and fine dry clay texture. The horizontal picture ratio is 840:752, close to square. Crop product placement, tactile finish, plinth, shadow and light should read very close to source. Output a real-looking photograph of exactly one set, with no typography, captions, UI, watermark, props or visual overlays.
```

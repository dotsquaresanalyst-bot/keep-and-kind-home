# Keep + Kind home page design

Interactive design preview of a new home page for keepandkind.com, planned around the Shopify Dawn theme. It is a static site with no build step.

## View it

Run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Any static host can serve the folder as it is.

## Files

| Path | What it holds |
|---|---|
| `index.html` | The page markup, section by section |
| `assets/css/home.css` | All styles and animations |
| `assets/js/home.js` | Products, charm bar, gift finder, bag drawer, swinging hero |
| `assets/js/template.js` | Small renderer that draws the markup with React |
| `assets/img` | Product cut-outs and photos |
| `assets/vendor` | React and React DOM |

## Sections

- Standard Dawn: announcement bar, header, category tiles, new arrivals, newsletter, footer
- Custom: hanging product hero, "dress your bag" charm bar, gift finder, shoppable looks, character shop, founder story

## Before this goes live

- This is a design, not a Shopify theme. The sections still need building in Liquid.
- Checkout links to the live store without the items, and the newsletter form sends nothing.
- Prices and ratings were copied from the live store on 22 December 2026.
- Take the Christmas delivery line out of the announcement bar after Christmas.
- Confirm the 10% first-order offer and the dates with no dispatch (25 and 28 December, 1 January).
- Photos, logos and press marks belong to Keep + Kind and their owners.
- The page is marked `noindex` so search engines skip it.

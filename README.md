# Valet prototype

A working prototype for valet parking by Manali Gupta: a valet app, a guest link and a valet manager board. Concept work with made up data.

| Page | What it is |
| --- | --- |
| `index.html` | The prototype. Start here |
| `together.html` | All three views side by side, for large screens |
| `handover.html` | Every screen with how it works, edge cases and what was left for later |
| `system.html` | Colours, type, icons and components |

## Run it

It is plain HTML, CSS and JavaScript, with nothing to install or build. To run it on your computer:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The camera only works on `localhost` or an `https` link.

## Files

| File | What it holds |
| --- | --- |
| `tokens.css` | Design tokens. Names match the Figma variables |
| `style.css` | Layout and component styles |
| `components.js` | One function for each component, with the same names as in Figma |
| `data.js` | Sample data, rules and limits, and saved state |
| `camera.js` | Camera permission, live view, photo and scan |
| `app.js` | The three views and every action |
| `notes.js` | Handover notes |

## What is real and what is not

- **Real:** the camera, photos, checks, sums and timings.
- **Simulated:** reading number plates, messages, calls and payments. Other valets move on their own.
- **Privacy:** photos stay in the browser that took them. Nothing is uploaded.
- **One device:** the three views share data in the same browser, not across phones. A real product needs a server for that.

## Screen sizes

| Width | Layout |
| --- | --- |
| Under 700 px | Cards and bottom tabs |
| 700 to 1279 px | Table and top tabs |
| 1280 px and up | Table, top tabs and the list of valets |

## Credits

Icons: [Feather](https://feathericons.com), MIT licence. Typeface: [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro), SIL Open Font Licence.

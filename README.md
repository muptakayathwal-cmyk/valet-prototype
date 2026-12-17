# Valet prototype

A working prototype for valet parking by Manali Gupta: a valet app, a guest link and a valet manager board. Concept work with made up data.

| Page | What it is |
| --- | --- |
| `index.html` | The prototype. Start here |
| `together.html` | All three views side by side, for large screens |
| `handover.html` | Every screen with how it works, edge cases and what was left for later |
| `system.html` | Colours, type, icons and components |
| `valet-prototype.html` | The prototype in one file. Download it and open it, no server needed |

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
| Under 700 px | One column and one bottom bar |
| 700 to 1023 px | Two columns and one bottom bar |
| 1024 px and up | Side panel that collapses to icons, dense dashboard with the live map |

Designed at: phone 360 x 800 (Android Large), tablet 1280 x 800, mini PC 1280 x 720, desktop 1440 x 1024.

On a screen wider than 900 px, the valet and guest views open inside a phone, with the whole journey on the left and notes on the right.

## Look

Soft grey surfaces, thin type and the car as the hero. Green is the only brand colour, with one gradient card for what matters most right now. Red is kept for real problems. Type is Biryani in 12, 14, 16, 20, 24 and 32 px, in light, regular and semi bold. Doto, a dotted face, is used only for live numbers.

Phone screens have one navigation, at the bottom. The current tab is a black pill with its name, the profile picture opens the menu, and the back button sits next to the main button. The bar and the second buttons are frosted glass.

## Motion

Things arrive slightly blurred and settle from the top down. The black pill stretches from one tab to the next. Live numbers roll to their value, and bars grow. On tablet and desktop the side panel springs open and its labels come into focus. All of it is off for people who ask their device for less motion.

## Credits

- Icons: [Feather](https://feathericons.com), MIT licence.
- Typeface: [Biryani](https://fonts.google.com/specimen/Biryani), SIL Open Font Licence. Numbers: [Doto](https://fonts.google.com/specimen/Doto), SIL Open Font Licence.
- Car pictures: rendered from [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), Khronos glTF Sample Assets, by Darmstadt Graphics Group and Eric Chadwick, based on a model by Unity Fan. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed: recoloured, logos removed, scratch added.
- Portraits: [Notionists](https://www.dicebear.com/styles/notionists/) by Zoish, through DiceBear, CC0.

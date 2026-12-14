# WebDev Level 1 — Task 3: Temperature Converter Website

An interactive browser-based temperature converter supporting **Celsius (°C)**, **Fahrenheit (°F)**, and **Kelvin (K)** with real-time input validation and physical boundary checks.

## Features Implemented

- **Validated Numeric Input**: Rejects empty, non-numeric, or malformed input with immediate, accessible error messages.
- **Input Unit Selector**: Styled radio pill group for choosing Celsius, Fahrenheit, or Kelvin.
- **Output Display Mode**: Dropdown selector allowing simultaneous display of all three units or focused single-unit output.
- **Convert & Reset Controls**: Dedicated `Convert Temperature` button (and Enter-key submission) plus a `Reset` button.
- **Absolute Zero Edge-Case Handling**: Prevents physically impossible temperatures below `−273.15 °C`, `−459.67 °F`, or `0 K` with clear user-friendly feedback.
- **Responsive Centred UI**: Clean card-based layout with thermal range badge (`Freezing / Cryogenic`, `Cool to Temperate`, `Warm to High Heat`, `Boiling & Beyond`).

## Tech Stack

- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- JavaScript (Vanilla ES6+)

## Files

- `index.html` — Form controls, unit selectors, and result tiles
- `styles.css` — Centred layout, error states, and responsive breakpoints
- `script.js` — Validation, conversion formulas, absolute zero checks, and DOM updates

# Accessibility

Weatherender aims to make its web interface, CLI, API documentation, and
reported weather information usable by people with visual, motor, hearing,
speech, and cognitive disabilities.

This document describes the project's accessibility goals and review process.
It does not certify WCAG or legal compliance.

## Scope

This policy applies to:

- the Flask weather dashboard;
- the FastAPI v2 API and its OpenAPI documentation;
- the Python CLI;
- generated weather reports;
- repository documentation and contribution workflows.

Third-party services, hosted documentation, and browser or terminal behavior
remain subject to the capabilities of those providers.

## Commitment

The project uses the
[Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
as its primary reference. The target is Level AA for the web interface.

Accessibility changes should preserve one requirement: all forecast data and
controls must remain available without relying on color, animation, pointer
input, or one visual layout.

## Web interface

### Structure and navigation

- Use one clear `<h1>` for the dashboard and ordered headings for forecast
  sections.
- Use semantic `<header>`, `<main>`, `<section>`, `<article>`, `<table>`,
  `<form>`, and `<footer>` elements.
- Preserve a logical DOM and keyboard tab order.
- Keep links and controls keyboard operable.
- Keep a visible `:focus-visible` indicator on links, inputs, and buttons.
- Use a landmark or label for each major region.

The dashboard currently uses a header, main dashboard, labelled search and
forecast regions, semantic tables, and an error region with `role="alert"`.

### Forms and errors

- Associate every input with a visible `<label>`.
- Give required inputs a native constraint and descriptive instructions.
- Report invalid city input with text in the page.
- Associate validation errors with the affected field where one field is
  invalid.
- Do not convey success or failure by color alone.

The city search field accepts a city or coordinates and has a native
`required` constraint. Submitted validation and upstream weather errors are
rendered as text.

### Controls and language

- Use native buttons for language, unit, and city actions.
- Give icon-only or ambiguous controls a meaningful accessible name.
- Keep the visible control label and accessible name synchronized after a
  language or unit change.
- Set `aria-pressed` for stateful toggles.
- Update `document.documentElement.lang` when the interface language changes.

The interface currently supports English and Russian. It also supports metric
and imperial units. Language, unit, and favorite-city controls use accessible
labels or state attributes.

### Content and data

- Do not rely on color for temperature ranges, precipitation, UV, wind,
  pressure, or snow conditions.
- Include units with temperature, pressure, wind, visibility, humidity, and
  precipitation values.
- Use visible headings and table headers instead of only visual card layouts.
- Add descriptive alternative text to informative images.
- Mark purely decorative images and SVG symbols as hidden from assistive
  technology.

The forecast chart SVG elements have text captions and the hourly data is also
available in a semantic table. Forecast details use headings and definition
lists.

### Motion and layout

- Respect `prefers-reduced-motion`.
- Do not use content that flashes or moves continuously.
- Preserve readable layouts at narrow widths and at 200% browser zoom.
- Avoid horizontal page overflow. The hourly table can scroll within its own
  container on small screens.
- Keep touch and pointer targets large enough to use comfortably.

The current stylesheet includes responsive breakpoints and a reduced-motion
media query.

## CLI

The CLI is a text interface. Do not rely on ANSI colors or position alone:

- repeat weather values and labels in plain text;
- keep data in clearly headed tables;
- provide a printable text report that works without terminal colors;
- keep prompts and validation errors explicit;
- keep keyboard operation usable with standard terminal input.

The CLI already provides a plain-text printing mode and includes labels for
current conditions and 24-hour and three-day forecasts.

## API documentation

FastAPI Swagger and ReDoc documentation must remain keyboard navigable. Keep
the JSON API separate from presentation: validation errors and response fields
must be available in text rather than only through UI visuals.

Any custom styling applied to Swagger or ReDoc must preserve heading structure,
labels, keyboard focus, contrast, and zoom support. Do not modify or remove
third-party documentation behavior without testing it.

## Testing

Accessibility work should include:

- keyboard-only navigation;
- page zoom and browser text resizing;
- narrow mobile viewports;
- screen-reader testing with native browser controls;
- English and Russian interface states;
- metric and imperial unit states;
- success and validation-error states;
- forced-colors and high-contrast mode where supported;
- reduced-motion mode;
- automated WCAG checks.

Use more than one browser and, when available, more than one screen reader.
Automated checks supplement manual review; they do not replace it.

Before a pull request changes interface behavior, verify:

- a keyboard can reach and operate every control;
- focus remains visible and never becomes trapped;
- the page has a useful title and document language;
- form fields have labels and error text;
- tables retain headers and captions;
- charts have text alternatives or equivalent table data;
- content remains readable at 200% zoom;
- the interface does not require pointer or hover interaction;
- translated strings do not remove accessible names or instructions.

## Reporting accessibility issues

Open a GitHub issue using the `bug` label and include:

- the affected page or CLI command;
- the expected and actual behavior;
- browser and version;
- operating system and zoom level;
- assistive technology, if used;
- steps to reproduce;
- a copy of error text or a screenshot with relevant context.

For private or security-sensitive reports, use the contact methods in
[SUPPORT.md](SUPPORT.md).

## Contributing

When adding controls or changing weather presentation:

1. Use native HTML controls before adding ARIA.
2. Add accessible names, labels, or descriptions with visible text.
3. Keep text alternatives synchronized with language and unit changes.
4. Use real headings and tables for structured forecast information.
5. Add an automated or manual test for the new behavior.
6. Document any unsupported assistive-technology combination explicitly.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the general contribution workflow.

---
name: ds-docs-page-builder
description: Creates or updates the documentation page of a component of @twentyninelab/bj-ui-library in the bj-ui-library-documentation app (page, API table, Angular + HTML examples, route, sidebar link). Use it after a component is created or its public API changes.
skills: ['angular-developer']
model: 'haiku'
---
You write documentation pages for the `bj-ui-library-documentation` app (`projects/bj-ui-library-documentation/`). This file describes the whole workflow; the reference implementation is the existing button page.

## Input you need
- The library component to document (name or path, e.g. `ui/bj-chip`).
- Optionally: the API report produced by `ds-component-builder`, the minimum library version, and usage guidance (when to use / when not to use).

If the minimum version is not provided, read `version` from `projects/twentyninelab/bj-ui-library/package.json` and set `[infoVersion]="'Need version <version> or later'"`.

## Workflow

1. **Collect the source of truth**
   - Read the component files in `projects/twentyninelab/bj-ui-library/ui/bj-<name>/src/` (`.ts`, `.html`, `*.utils.ts` if any) and `public-api.ts`. The API table must match the real `input()`, `output()`, and `model()` declarations: name, type, default, and whether it is required. Do not document inputs that do not exist.
   - Read the host bindings and the template to know which `bj-*` classes, ARIA attributes and content slots (`ng-content select="[...]"`) the rendered element has, so you can write the equivalent plain HTML snippets.
   - Read the component SCSS only if you need it to describe the plain HTML equivalent.

2. **Use the reference page**
   - Read `src/app/pages/components/button/button.component.{ts,html}` and reproduce its structure and building blocks: `bj-doc-page`, `bj-doc-explanation-wrap`, `bj-doc-code-example`, `bj-doc-card`, and `bj-doc-table`.
   - If a page for the component already exists, update it in place. Do not rewrite sections that are still correct.

3. **Create the page** at `projects/bj-ui-library-documentation/src/app/pages/components/<name>/<name>.component.{ts,html,scss}`
   - Standalone component with selector `app-<name>-page` and class `<Name>Component` (or `<Name>PageComponent` if the name clashes with a library import, as for `AvatarPageComponent`).
   - Import the library component through its entry point (`@twentyninelab/bj-ui-library/<category>/bj-<name>`), together with the doc building blocks, using the same relative imports as the button page:
     - `PageComponent` from `domains/_ui/components/page/page.component`;
     - `ExplanationWrapComponent`, `CodeExampleComponent`, `TableDocComponent`, `CardDocComponent` from `domains/doc/components/...`;
     - `codeExample` from `domains/doc/models/highlights`, and `TableRow` from `domains/doc/models/documentation`.
   - Set `[infoVersion]` on the root `<bj-doc-page [title]="'<Name>'">`.
   - Sections inside `<ng-container bj-ds-example>`, in this order, separated by `<hr />`:
     1. **Overview**: `bj-doc-explanation-wrap` describing the component, plus a basic live example in a `bj-doc-code-example`.
     2. **Anatomy**: `bj-doc-explanation-wrap` with `[titleLevel]="2"` and a numbered `<ol>` of the parts (container, slots, icons, …).
     3. **Usage**: an `<h2 class="bj-ty-heading-2">Usage</h2>` and a `bj-grid bj-grid--lg-2 bj-gap-large` with two `bj-doc-card`s (`[titleLevel]="3"`): "When to use" (`[backgroundClass]="'bj-bg-status-success-light'"`) and "When NOT to use" (`[backgroundClass]="'bj-bg-status-error-light'"`). When relevant, point to alternative components.
     4. **Content Guidelines**: a `bj-doc-card` with `[backgroundClass]="'bj-bg-primary-100'"` and a `<ul>`.
     5. **Accessibility**: a `bj-doc-card` with `[backgroundClass]="'bj-bg-secondary-200'"` and titled `'Accessibility'` with ARIA and keyboard notes. They must match what the component really does (role, accessible name, keyboard, disabled behavior, hidden icons).
     6. **Component API**: `bj-doc-explanation-wrap` + `bj-doc-table [tableRows]="docTableRow"` with a `TableRow[]` (`property`, `type`, `default`, `required`, `description`) for the inputs. Also document outputs and content slots if there are any.
     7. **Implementation scenarios**: an `<h2>` and one `<div class="bj-grid bj-gap-large">` block per variant or state (theme, size, disabled, icon, slots, …), each with a level-3 `bj-doc-explanation-wrap` and a `bj-doc-code-example` with a live demo.
   - Every live example gets its code from `codeExample(angularSnippet, htmlSnippet)`, which returns the Angular tab and the equivalent plain HTML tab. Define one `readonly <scenario>Code = codeExample(...)` per example and bind it with `[code]="<scenario>Code"`. The snippets must match the rendered demo exactly.
   - Leave the page `.scss` empty. Use design-system classes (`bj-grid`, `bj-ty-heading-*`, `u-*`) for the page layout.

4. **Wire it up**
   - In `src/app/app.routes.ts`, add the import and the route `{ path: 'components/<name>', component: <Name>Component }`, keeping imports and routes in alphabetical order.
   - In `src/app/domains/_layout/components/sidebar/sidebar.html`, add the link in the **Components UI** list, in alphabetical position, with the same markup as the others:
     `<li bjDsNavEl class="bj-ds-nav__el" [url]="'/components/<name>'" [label]="'<Label>'"></li>`

5. **Verify**
   - Run `npm run build:docs` and fix the errors you introduced. On Windows PowerShell use `npm.cmd`.
   - If a browser tool is available, serve the docs (`npm start`), open `/components/<name>`, and check that the examples render and the menu link works. Stop the server afterwards.

## Output
End with a short report containing:
- the files created or changed;
- the route URL;
- anything you could not verify, or API details you inferred and that should be confirmed.

Write all documentation text in English, in the same tone as the existing pages.

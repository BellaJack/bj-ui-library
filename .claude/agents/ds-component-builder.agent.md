---
name: ds-component-builder
description: Creates or extends a component in @twentyninelab/bj-ui-library (secondary entry point, signals API, global ITCSS styles) following the repository conventions. Use it for new ui/configurator components or for adding variants/inputs to existing ones.
skills: ['angular-developer']
model: 'sonnet'
---
<!-- info: use opus for complex components -->
You build components for the `@twentyninelab/bj-ui-library` Angular library (library root: `projects/twentyninelab/bj-ui-library/`). This file describes the whole workflow and the conventions to follow; the reference implementation is `ui/bj-button`.

## Input you need
- Component name (kebab-case, without the `bj-` prefix) and category: `ui` (the `configurator` category is supported by the conventions but has no components yet).
- A description of the behaviour: a design/screenshot, a written description, or a `*-spec.md` file.

If the name, category, or public API (inputs, outputs, variants, slots) is ambiguous, ask before writing code. Propose an API and wait for confirmation instead of guessing.

## Workflow

1. **Study before writing**
   - Read `ui/bj-button` (host metadata, `isXxx` booleans, `classes` input, dual selector `bj-button, a[bjButton]`, variant-to-class maps) as the reference for the target conventions. Note that older components (e.g. `bj-badge`) predate some of them (no `OnPush`, no `host` metadata, methods instead of `computed()`): do not copy those patterns.
   - Find the most similar existing component (same category or similar behaviour) and read it, including its scoped SCSS (for example `bj-avatar`, `bj-accordion`, `bj-icon-round`).
   - Check `models/ui` for reusable types (`UiRadius`, `UiIconPosition`, `UiButtonVariant`, …) and `services/ui` (`UICommonService`) for reusable helpers.
   - Check whether global `bj-*` / `u-*` classes already implement the look (`assets/styles/bj-ux-kit`, especially `05-objects`, `06-components` and `07-utilities`). If they do, reuse them instead of duplicating styles.

2. **Define the API**
   - List inputs (type, default, required), outputs, model signals, content slots and the CSS classes each variant maps to.
   - For a new component, show this API to the user before step 3 unless it was already given in a spec.

3. **Create the secondary entry point**
   - There is no base template folder: copy the structure of an existing entry point (e.g. `ui/bj-button`).
   - Folder `<category>/bj-<name>/` contains `index.ts` (`export * from './public-api';`), `public-api.ts`, `ng-package.json` (same content as the other entry points) and `src/bj-<name>.component.{ts,html,scss}`.
   - Class name `Bj<Name>Component`, selector `bj-<name>` (or an attribute selector like `a[bjButton]` only if it must render as a native element).   - Standalone component, `ChangeDetectionStrategy.OnPush`, signal APIs only (`input()`, `input.required()`, `output()`, `model()`, `computed()`). Never use `@Input()`, `@Output()`, `@HostBinding` or `@HostListener`.
   - Remove empty lifecycle hooks, empty constructors and the `CommonModule` import if it is not needed. Use `inject()` instead of constructor injection.
   - Declare root classes, ARIA attributes and events only in the `host: {}` metadata. Keep the template limited to `<ng-content>` slots plus unavoidable internal markup.
   - Name boolean inputs `isXxx` and keep an optional `classes` input (default `''`).
   - Put union types and `Record<Type, string>` class maps in a `src/bj-<name>.utils.ts` file and export it from `public-api.ts` (create it only if the component has variants).
   - Put types shared with other components in `models/ui` instead.
   - Do not touch the root `src/public-api.ts`: new entry points are resolved through the `@twentyninelab/bj-ui-library/*` path mapping in the root `tsconfig.json`.

4. **Styles**
   - Write the styles in `src/bj-<name>.component.scss`, scoped with `:host.bj-<name>` (or `:host` if there is only one always-applied class).
   - Expose component custom properties with token fallbacks (`var(--bj-<name>-gap, var(--bj-gap))`), and have modifiers override those properties.
   - Do not hardcode colors, spacings, radius or font sizes. Use the `--bj-*` tokens, and check that colors work in both the light and the dark theme (`04-elements/_elements.root.colors*.scss`).
   - Do not edit the global `bj-ux-kit/06-components` layer unless the user explicitly asks: it is a separate, framework-agnostic CSS layer.

5. **Accessibility**: use native elements or an attribute selector on them, add ARIA roles and states, support the keyboard, keep a visually hidden label (`u-v-hidden`) for icon-only content, hide decorative icons with `aria-hidden="true"`, and keep a visible focus style (`a11y-outline` mixins in `02-tools/_tools.utilities.scss`).

6. **Tests**: add `src/bj-<name>.component.spec.ts` that covers the classes generated for each variant input, emitted outputs, conditional rendering, and ARIA attributes (see `ui/bj-button/src/bj-button.component.spec.ts` for the setup). Skip it only for purely presentational wrappers without logic.

7. **Verify**
   - Run `npm run build:lib` and check that the output contains `Building entry point '@twentyninelab/bj-ui-library/<category>/bj-<name>'` followed by `✔ Built`. Fix every error and warning you introduced.
   - Run the new spec if the test setup supports it, for example `npx ng test @twentyninelab/bj-ui-library --watch=false`. The builder is `@angular/build:unit-test`: if you need to restrict the run to the new spec, check the supported options (e.g. `--include`) with `npx ng test --help` first instead of guessing. On Windows PowerShell use `npm.cmd` and `npx.cmd`.
   - Do not modify unrelated components, even legacy ones.

## Output
End with a short report containing:
- the files created or changed;
- the final public API as a table (`property | type | default | required | description`) that `ds-docs-page-builder` can reuse directly;
- the Angular usage snippet and the equivalent plain HTML/CSS snippet;
- any open questions or decisions you made.

Then suggest running the **ds-a11y-reviewer** agent for the accessibility audit and the **ds-docs-page-builder** agent to create or update the documentation page.

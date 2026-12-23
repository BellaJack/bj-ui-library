# BjUiLibrary

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.0.

## Styles

The components need the global styles of the design system (`bj-ux-kit`: design tokens, reset, utility
classes). Import them once in the global stylesheet of the app:

```scss
@use '@twentyninelab/bj-ui-library/styles';
```

The tokens and the mixins are also available on their own, without any CSS output:

```scss
@use '@twentyninelab/bj-ui-library/styles/settings';
@use '@twentyninelab/bj-ui-library/styles/tools';

@include tools.respond-above(settings.$screen-lg) {
  // ...
}
```

The package does not include fonts: the app loads Lexend for the text and Font Awesome 6 Free for the
icons. The dark theme is active when the `html` element has the class `bj-app-dark`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the library, run:

```bash
ng build bj-ui-library
```

This command will compile your project, and the build artifacts will be placed in the `dist/` directory.

### Publishing the Library

Once the project is built, you can publish your library by following these steps:

1. Navigate to the `dist` directory:

   ```bash
   cd dist/bj-ui-library
   ```

2. Run the `npm publish` command to publish your library to the npm registry:
   ```bash
   npm publish
   ```

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

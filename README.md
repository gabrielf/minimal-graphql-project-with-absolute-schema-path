Minimal reproduction of a bug in `js-graphql-intellij-plugin`.

## Description

The schema isn't discovered if the schema path is absolute and the file is located in a parent directory of the project.

## How to reproduce:

1. Clone the repository.
2. Open the project in IntelliJ IDEA that has the [GraphQL plugin](https://plugins.jetbrains.com/plugin/8097-graphql) installed.
3. Open the [`index.ts`](app/index.ts) file.
4. **Expected behavior**
   * The `gql` template literal should be syntax highlighted
   * The Schema discovery summary should say `11 types, 2 enums, 5 directives`
5. **Actual behavior**
   * Observe the `Unknown field` errors in the `gql` template literal
   * The Schema discovery summary says `8 types, 2 enums, 5 directives`

Run `cat $(node app/graphql.config.cjs | jq -r .schema)` to verify that the schema property in `graphql.config.cjs` does point to a present and valid schema.

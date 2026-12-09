const TEST_ID_DELIMITER = '~';

/**
 * Function signature for building delimited `testID` strings from optional identifiers.
 */
type TestIdBuilder = (
  identifiers: readonly (string | undefined | null)[],
) => string;

/**
 * Creates a `testID` builder scoped to a specific component name.
 *
 * Falsy values (`undefined`, `null`, or empty strings) are filtered out of `identifiers`
 * before joining with `~` so omitted optional segments never produce empty delimiters (`~~`).
 *
 * @param component - Base component name used as the first segment of generated `testID` values.
 * @returns A builder function that joins `component` and non-empty `identifiers` using `~`.
 *
 * @example
 * const buildTestId = testIdGenerator('circled-number');
 * buildTestId([undefined, '3']); // 'circled-number~3'
 * buildTestId(['step', '3']);    // 'circled-number~step~3'
 */
export function testIdGenerator(component: string): TestIdBuilder {
  return (identifiers) => {
    const parts = [
      component,
      ...identifiers.filter(
        (id): id is string => typeof id === 'string' && id.length > 0,
      ),
    ];
    return parts.join(TEST_ID_DELIMITER);
  };
}

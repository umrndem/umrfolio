export const openSourcePage = {
  description:
    "Upstream contributions by Muhammad Umar Nadeem across data systems, numerical computing, visualization, and developer tools.",
} as const;

type Contribution = readonly [
  repository: string,
  pull: number,
  title: string,
  summary: string,
];

// Repository-verified against the linked public GitHub pull requests on 2026-11-27.
export const contributions: readonly Contribution[] = [
  [
    "apache/datafusion-spark",
    373,
    "Bring Spark’s find_in_set behavior to DataFusion",
    "Matched Spark’s string coercion and integer return type, with SQL regression tests for nulls, implicit casts, and mixed string layouts.",
  ],
  [
    "gonum/gonum",
    2137,
    "Fix a rounding error in Gonum’s dot product",
    "Keeps the intermediate dot product in double precision until the final result, with regression tests for rounding, cancellation, and empty inputs.",
  ],
  [
    "apache/sedona-db",
    1596,
    "Scan fewer columns for the same table preview",
    "Skips columns the preview would hide. An integration test checks that the scan requests fewer columns and the preview stays the same.",
  ],
  [
    "apache/arrow-go",
    1661,
    "Make Parquet encoding statistics deterministic",
    "Sorts dictionary and data page encoding statistics before writing Parquet metadata. A round-trip test checks the order, so equivalent metadata no longer varies with Go map iteration.",
  ],
  [
    "xtensor-stack/xsimd",
    1460,
    "Fix real power special cases",
    "Returns 1 for special cases such as a zero exponent, with regression tests for both float and double SIMD implementations.",
  ],
  [
    "sinonjs/fake-timers",
    617,
    "Fix perf_hooks.performance.now while fake timers are installed",
    "Keeps Node’s performance.now() in sync with the fake clock and restores the original method when fake timers are uninstalled.",
  ],
  [
    "apache/arrow-nanoarrow",
    1029,
    "Add a C API for setting schema nullability",
    "Adds a C helper for toggling a schema’s nullable flag while preserving its other flags and leaving child schemas untouched.",
  ],
  [
    "vega/vega-embed",
    1583,
    "Clean up charts when their containers are removed",
    "Cleans up a chart when its container leaves the document and keeps the chart active if the container is reattached in the same task.",
  ],
  [
    "chartist-js/chartist",
    1543,
    "Add an optional donut chart track",
    "Adds an optional ring behind donut slices, giving empty charts a placeholder and fixed-total gauges a visible unfilled portion.",
  ],
  [
    "glmmTMB/glmmTMB",
    1374,
    "Honor doOptim when fitTMB profiles fixed effects",
    "Returns the profiled model objective without running the optimizer when optimization is disabled. A regression test covers that path.",
  ],
  [
    "apache/pulsar-client-go",
    1577,
    "Default OAuth2 to client credentials",
    "Uses the client credentials grant when the OAuth2 grant type is omitted or empty, while continuing to reject unsupported types.",
  ],
  [
    "apache/hamilton",
    1821,
    "Keep calendar dates and durations out of datetime stats",
    "Routes date and duration types that the datetime renderer cannot display to the untyped summary while retaining support for timezone-aware pandas timestamps.",
  ],
  [
    "chartist-js/chartist",
    1541,
    "Preserve fractional quantities and animation timing",
    "Preserves fractional chart dimensions and animation durations and converts animation start times from seconds to milliseconds before scheduling.",
  ],
  [
    "PyCQA/flake8-bugbear",
    647,
    "Catch annotated subscript writes during iteration",
    "Extends the mutation-during-iteration check to catch annotated writes to indexed elements, with regression tests for the existing exceptions.",
  ],
  [
    "uwdata/arquero",
    409,
    "Emit valid lookup rest parameter declarations",
    "Fixes generated TypeScript declarations for lookup so consumers can type-check them without skipLibCheck.",
  ],
  [
    "chartist-js/chartist",
    1542,
    "Add an optional closing grid line for step axes",
    "Adds an opt-in line at the far edge of a stepped chart axis, with coverage for both horizontal and vertical bars.",
  ],
  [
    "apache/arrow-nanoarrow",
    1026,
    "Check Cython stubs against compiled extensions",
    "Checks that Python type stubs match the compiled Cython extensions and restores two missing method declarations.",
  ],
  [
    "vega/vega-embed",
    1581,
    "Respect higher contrast preference for action menu",
    "Keeps the chart action-menu icon fully opaque when the user requests higher contrast.",
  ],
  [
    "apache/sedona-db",
    1608,
    "Include Python methods in the table of contents",
    "Makes Python class methods directly reachable from the reference table of contents.",
  ],
  [
    "apache/beam",
    41464,
    "Link Python windowing API references in docstrings",
    "Links Python windowing classes, methods, and timestamp types mentioned in docstrings to their API reference entries.",
  ],
  [
    "PyCQA/flake8-bugbear",
    643,
    "Add B004 and B007 usage examples",
    "Adds runnable examples showing how to check whether an object is callable and how to name deliberately unused loop variables.",
  ],
  [
    "PyCQA/flake8-bugbear",
    635,
    "Add B015 and B017 usage examples",
    "Adds runnable examples for discarded comparisons and overly broad exception assertions in pytest.",
  ],
  [
    "chaijs/chai",
    1900,
    "Expand BDD and TDD in the README introduction",
    "Spells out behavior-driven development and test-driven development on first use in the README.",
  ],
  [
    "pimutils/khal",
    1503,
    "Fix monthdisplay section in the sample configuration",
    "Moves monthdisplay into the correct section of the sample configuration and adds a test that validates the shipped file.",
  ],
];

export const featuredContributions = contributions.slice(0, 3);

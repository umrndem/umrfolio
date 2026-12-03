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

// Repository-verified against the linked public GitHub pull requests on 2026-12-03.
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
    "apache/druid",
    20976,
    "Preserve filter semantics after left joins",
    "Keeps the original post-join filter alongside the pushed-down predicate so unmatched rows do not slip through stacked left joins.",
  ],
  [
    "apache/arrow-go",
    1709,
    "Bound temporary buffers in the Arrow CSV writer",
    "Formats default columns in reusable row chunks to avoid retaining record-sized string buffers. Custom converters still receive complete columns.",
  ],
  [
    "xarray-contrib/xarray-spatial",
    3770,
    "Correct initial bearings in geodesic surface direction",
    "Calculates the initial great-circle bearing to the selected target, with regression coverage at high latitudes and across the antimeridian.",
  ],
  [
    "StingraySoftware/stingray",
    1029,
    "Keep partially exposed bins when rebinning light curves",
    "Adds an opt-in exposure threshold so short good-time intervals can contribute to output bins. Preserves the existing default behavior.",
  ],
  [
    "apache/arrow-nanoarrow",
    1044,
    "Cache strings read from R’s ALTREP vectors",
    "Retains strings after their first read and reuses them during materialization, avoiding repeated conversion across garbage collections.",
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
    "apache/arrow-go",
    1696,
    "Return errors for invalid Arrow union imports",
    "Validates imported union data and returns a regular invalid-input error when validation fails.",
  ],
  [
    "apache/arrow-nanoarrow",
    1038,
    "Distinguish stream completion from reader errors",
    "Tracks end-of-stream separately so an input callback error is propagated instead of being treated as successful stream completion.",
  ],
  [
    "nonstd-lite/expected-lite",
    89,
    "Support const and volatile values in expected-lite",
    "Fixes construction of qualified C++ values and adds compile-time regression coverage for construction and emplacement.",
  ],
  [
    "pimutils/khal",
    1512,
    "Find search terms split across iCalendar lines",
    "Unfolds continuation lines during search so words and URLs split across physical lines can still match.",
  ],
  [
    "xtensor-stack/xsimd",
    1464,
    "Make xsimd’s pkg-config metadata architecture-independent",
    "Removes an unused library directory from the header-only package’s metadata and verifies that consumer flags stay the same.",
  ],
  [
    "apache/maven-compiler-plugin",
    1222,
    "Run the multi-release toolchain test on Maven 4",
    "Updates JDK selection so the integration test exercises Java 8 base classes and Java 17 classes in the packaged multi-release JAR.",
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
    "PyCQA/flake8-bugbear",
    656,
    "Add B014 and B019 usage examples",
    "Shows how to avoid redundant exception types and how a cached instance method can keep objects alive.",
  ],
  [
    "PyCQA/flake8-bugbear",
    654,
    "Add B036 and B040 usage examples",
    "Shows how to re-raise BaseException after cleanup and preserve an exception’s added note when re-raising.",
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

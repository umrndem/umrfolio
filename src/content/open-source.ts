export const openSourcePage = {
  statusDate: "27 November 2026",
  description:
    "Upstream contributions by Muhammad Umar Nadeem across data systems, numerical computing, visualization, and developer tools.",
} as const;

type Contribution = readonly [
  repository: string,
  pull: number,
  title: string,
  summary?: string,
];

// Repository-verified against the linked public GitHub pull requests on 2026-11-27.
export const contributions: readonly Contribution[] = [
  [
    "apache/sedona-db",
    1596,
    "Skip hidden columns in table previews",
    "Uses the schema and display width to skip columns that table previews would hide. An integration test checks the projected scan and compares its output with the full-batch preview.",
  ],
  [
    "apache/datafusion-spark",
    373,
    "Implement Spark-compatible find_in_set",
    "Adds Spark-compatible string coercion and an integer return type to find_in_set. SQL regression cases cover nulls, implicit casts and mixed string layouts.",
  ],
  [
    "apache/arrow-go",
    1661,
    "Make Parquet encoding statistics deterministic",
    "Sorts dictionary and data page encoding statistics before writing Parquet metadata. A round-trip test checks the order, so equivalent metadata no longer varies with Go map iteration.",
  ],
  [
    "gonum/gonum",
    2137,
    "Fix Sdsdot rounding and zero-length behavior",
  ],
  [
    "xtensor-stack/xsimd",
    1460,
    "Fix real power special cases",
  ],
  [
    "apache/arrow-nanoarrow",
    1029,
    "Add a C API for setting schema nullability",
  ],
  [
    "vega/vega-embed",
    1583,
    "Clean up charts when their containers are removed",
  ],
  [
    "chartist-js/chartist",
    1543,
    "Add an optional donut chart track",
  ],
  [
    "glmmTMB/glmmTMB",
    1374,
    "Honor doOptim when fitTMB profiles fixed effects",
  ],
  [
    "apache/pulsar-client-go",
    1577,
    "Default OAuth2 to client credentials",
  ],
  [
    "apache/hamilton",
    1821,
    "Keep calendar dates and durations out of datetime stats",
  ],
  [
    "sinonjs/fake-timers",
    617,
    "Fix perf_hooks.performance.now while fake timers are installed",
  ],
  [
    "chartist-js/chartist",
    1541,
    "Preserve fractional quantities and animation timing",
  ],
  [
    "PyCQA/flake8-bugbear",
    647,
    "Catch annotated subscript writes during iteration",
  ],
  [
    "uwdata/arquero",
    409,
    "Emit valid lookup rest parameter declarations",
  ],
  [
    "chartist-js/chartist",
    1542,
    "Add an optional closing grid line for step axes",
  ],
  [
    "apache/arrow-nanoarrow",
    1026,
    "Check Cython stubs against compiled extensions",
  ],
  [
    "vega/vega-embed",
    1581,
    "Respect higher contrast preference for action menu",
  ],
  [
    "apache/sedona-db",
    1608,
    "Include Python methods in the table of contents",
  ],
  [
    "apache/beam",
    41464,
    "Link Python windowing API references in docstrings",
  ],
  [
    "PyCQA/flake8-bugbear",
    643,
    "Add B004 and B007 usage examples",
  ],
  [
    "PyCQA/flake8-bugbear",
    635,
    "Add B015 and B017 usage examples",
  ],
  [
    "chaijs/chai",
    1900,
    "Expand BDD and TDD in the README introduction",
  ],
  [
    "pimutils/khal",
    1503,
    "Fix monthdisplay section in the sample configuration",
  ],
];

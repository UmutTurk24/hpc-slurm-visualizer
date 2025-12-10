/**
 * Parsed SLURM job row structure
 */
export interface JobRow {
  jobId: number;
  jobName: string;
  user: string;
  state: string;
  reqCpus: number;
  reqMemGb: number;
}

/**
 * Aggregated metrics per JobName
 */
export interface JobAggregation {
  jobName: string;
  memTotalGb: number;
  cpuTotal: number;
  count: number;
  states: Record<string, number>;
}

/**
 * Parse error with line number and message
 */
export interface ParseError {
  lineNumber: number;
  line: string;
  message: string;
}

/**
 * Parse result containing valid rows and errors
 */
export interface ParseResult {
  rows: JobRow[];
  errors: ParseError[];
}


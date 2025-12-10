import { JobRow, ParseError, ParseResult } from '../types';

/**
 * Parse CPUTime string in format D-HH:MM:SS to seconds
 * Formula: seconds = days * 86400 + hours * 3600 + minutes * 60 + seconds
 * 
 * @param cpuTimeStr - CPUTime string in format "D-HH:MM:SS"
 * @returns Total seconds
 * @throws Error if format is invalid
 */
export function parseCpuTime(cpuTimeStr: string): number {
  // Regex: D-HH:MM:SS where D is days, HH is 00-23, MM and SS are 00-59
  const match = cpuTimeStr.match(/^(\d+)-([0-1]\d|2[0-3]):([0-5]\d):([0-5]\d)$/);
  
  if (!match) {
    throw new Error(`Invalid CPUTime format: "${cpuTimeStr}". Expected format: D-HH:MM:SS`);
  }

  const [, daysStr, hoursStr, minutesStr, secondsStr] = match;
  const days = parseInt(daysStr, 10);
  const hours = parseInt(hoursStr, 10);
  const minutes = parseInt(minutesStr, 10);
  const seconds = parseInt(secondsStr, 10);

  // Formula derivation:
  // Total seconds = days * 86400 + hours * 3600 + minutes * 60 + seconds
  return days * 86400 + hours * 3600 + minutes * 60 + seconds;
}

/**
 * Format seconds back to D-HH:MM:SS format
 */
export function formatCpuTime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const remainder = seconds % 86400;
  const hours = Math.floor(remainder / 3600);
  const remainder2 = remainder % 3600;
  const minutes = Math.floor(remainder2 / 60);
  const secs = remainder2 % 60;
  
  return `${days}-${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Parse memory string (e.g., "32G", "2G", "512M") to GB
 * Supports M (MB), G (GB), T (TB)
 * 
 * @param memStr - Memory string with unit suffix
 * @returns Memory in GB
 * @throws Error if format is invalid
 */
export function parseMemGb(memStr: string): number {
  const match = memStr.match(/^(\d+(?:\.\d+)?)([MGT])$/i);
  
  if (!match) {
    throw new Error(`Invalid ReqMem format: "${memStr}". Expected format: number followed by M, G, or T`);
  }

  const [, valueStr, unit] = match;
  const value = parseFloat(valueStr);
  const unitUpper = unit.toUpperCase();

  // Convert to GB:
  // M -> GB: divide by 1024
  // G -> GB: no conversion
  // T -> GB: multiply by 1024
  switch (unitUpper) {
    case 'M':
      return value / 1024;
    case 'G':
      return value;
    case 'T':
      return value * 1024;
    default:
      throw new Error(`Unknown memory unit: ${unit}`);
  }
}

/**
 * Parse a single SLURM job row
 * Format: JobID|JobName|User|State|ReqCPUS|ReqMem
 * 
 * @param line - Raw line from SLURM export
 * @returns Parsed JobRow or null if invalid
 */
function parseRow(line: string): JobRow | null {
  const trimmed = line.trim();
  if (!trimmed) {
    return null; // Skip empty lines
  }

  const parts = trimmed.split('|');
  
  if (parts.length !== 6) {
    throw new Error(`Expected 6 columns, got ${parts.length}`);
  }

  const [jobIdStr, jobName, user, state, reqCpusStr, reqMem] = parts;

  // Parse and validate each field
  const jobId = parseInt(jobIdStr.trim(), 10);
  if (isNaN(jobId) || jobId <= 0) {
    throw new Error(`Invalid JobID: "${jobIdStr}"`);
  }

  const reqCpus = parseInt(reqCpusStr.trim(), 10);
  if (isNaN(reqCpus) || reqCpus <= 0) {
    throw new Error(`Invalid ReqCPUS: "${reqCpusStr}"`);
  }

  const reqMemGb = parseMemGb(reqMem.trim());

  return {
    jobId,
    jobName: jobName.trim(),
    user: user.trim().toLowerCase(),
    state: state.trim().toUpperCase(),
    reqCpus,
    reqMemGb,
  };
}

/**
 * Parse multiple SLURM job rows from raw text
 * Handles errors gracefully, collecting valid rows and errors separately
 * 
 * @param rawText - Raw text content from SLURM export
 * @returns ParseResult with valid rows and any errors encountered
 */
export function parseSlurmData(rawText: string): ParseResult {
  const lines = rawText.split(/\r?\n/);
  const rows: JobRow[] = [];
  const errors: ParseError[] = [];

  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    
    try {
      const row = parseRow(line);
      if (row) {
        rows.push(row);
      }
    } catch (error) {
      errors.push({
        lineNumber,
        line: line.trim(),
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });

  return { rows, errors };
}


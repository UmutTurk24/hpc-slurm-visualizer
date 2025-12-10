import { JobRow, JobAggregation } from '../types';

/**
 * Aggregate SLURM job data by JobName
 * 
 * Mathematical derivations:
 * 
 * For each JobName j, let R_j = { r ∈ R | r.jobName = j } be the set of rows with JobName j
 * 
 * Total Memory: MemTotal(j) = Σ_{r ∈ R_j} r.reqMemGb
 * Total CPUs: CpuTotal(j) = Σ_{r ∈ R_j} r.reqCpus
 * Job Count: Count(j) = |R_j|
 * 
 * @param rows - Array of parsed JobRow objects
 * @returns Array of aggregated metrics per JobName
 */
export function aggregateByJobName(rows: JobRow[]): JobAggregation[] {
  // Map from JobName to aggregation object
  const aggregationMap = new Map<string, JobAggregation>();

  // Accumulate sums and counts
  for (const row of rows) {
    if (!aggregationMap.has(row.jobName)) {
      aggregationMap.set(row.jobName, {
        jobName: row.jobName,
        memTotalGb: 0,
        cpuTotal: 0,
        count: 0,
        states: {},
      });
    }

    const agg = aggregationMap.get(row.jobName)!;
    
    // Accumulate sums
    agg.memTotalGb += row.reqMemGb;
    agg.cpuTotal += row.reqCpus;
    agg.count += 1;
    
    // Count states
    agg.states[row.state] = (agg.states[row.state] || 0) + 1;
  }

  // Sort by JobName for consistent display
  return Array.from(aggregationMap.values()).sort((a, b) => a.jobName.localeCompare(b.jobName));
}



/**
 * Search, filter and sort rules for job lists.
 * The API and the browser both use this file, so a job someone posts in their
 * own browser is matched by exactly the same rules as the rest of the board.
 */
const text = (value) => (typeof value === "string" ? value.trim() : "");

function matchesFilters(job, filters = {}) {
  const words = text(filters.search).toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = [job.title, job.company, job.category, job.location]
    .join(" ")
    .toLowerCase();

  if (!words.every((word) => haystack.includes(word))) return false;
  if (text(filters.category) && job.category !== text(filters.category)) return false;
  if (text(filters.location) && job.location !== text(filters.location)) return false;
  if (text(filters.type) && job.type !== text(filters.type)) return false;
  return true;
}

function sortJobs(jobs, sort) {
  const newest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
  const time = (job) => (job.deadline ? new Date(job.deadline).getTime() : Infinity);

  return [...jobs].sort((a, b) => {
    if (sort !== "closing") return newest(a, b);
    const [first, second] = [time(a), time(b)];
    return first === second ? newest(a, b) : first - second;
  });
}

function filterJobs(jobs, filters = {}) {
  return sortJobs(
    jobs.filter((job) => matchesFilters(job, filters)),
    filters.sort,
  );
}

module.exports = { filterJobs, matchesFilters, sortJobs };

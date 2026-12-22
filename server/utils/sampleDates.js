const DAY = 24 * 60 * 60 * 1000;

/**
 * Sample jobs say how many days ago they were posted and how many days are
 * left. Counting from today on every read keeps the board from expiring.
 * Jobs that employers post have real dates and pass through unchanged.
 */
function withDates({ postedDaysAgo, closesInDays, ...job }) {
  if (postedDaysAgo == null) return job;

  const today = new Date();
  today.setUTCHours(3, 0, 0, 0);
  return {
    ...job,
    createdAt: new Date(today.getTime() - postedDaysAgo * DAY).toISOString(),
    deadline: new Date(today.getTime() + closesInDays * DAY).toISOString(),
  };
}

module.exports = { withDates };

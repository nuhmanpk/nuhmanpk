const user = "nuhmanpk";
const token = process.env.GITHUB_TOKEN;
async function request(path, body) {
  const res = await fetch("https://api.github.com" + path, {
    headers: token ? { Authorization: "Bearer " + token } : {},
    ...(body && { method: "POST", body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(path + " returned " + res.status);
  const result = await res.json();
  if (result.errors) throw new Error(result.errors[0].message);
  return result;
}

// Locally the public calendar works without credentials.
export function parseCalendar(html) {
  const totals = new Map(
    Array.from(
      html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contribution/g),
      ([, id, n]) => [id, n === "No" ? 0 : Number(n.replaceAll(",", ""))],
    ),
  );
  return Array.from(
    html.matchAll(/data-date="([\d-]+)"[^>]*id="(contribution-day-component-[\d-]+)"/g),
    ([, date, id]) => ({ date, count: totals.get(id) }),
  ).sort((a, b) => a.date.localeCompare(b.date));
}
async function calendar() {
  if (token) {
    try {
      const result = await request("/graphql", {
        query:
          '{user(login:"nuhmanpk"){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}',
      });
      return result.data.user.contributionsCollection.contributionCalendar.weeks.flatMap((w) =>
        w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
      );
    } catch (error) {
      console.warn("GraphQL unavailable. Trying the public contributions calendar.", error.message);
    }
  }
  const res = await fetch("https://github.com/users/" + user + "/contributions", {
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error("Contribution calendar unavailable");
  return parseCalendar(await res.text());
}
export function activity(days) {
  let run = 0,
    best = 0,
    current = 0,
    total = 0,
    active = 0;
  days.forEach(({ count }, i) => {
    total += count;
    if (count) active++;
    run = count ? run + 1 : 0;
    best = Math.max(run, best);
    // Give today until midnight before breaking yesterday's streak.
    if (i < days.length - 1 || count) current = run;
  });
  return { current, best, total, active };
}
export async function refresh() {
  const profile = await request("/users/" + user);
  const repos = [];
  for (let page = 1; ; page++) {
    const list = await request("/users/" + user + "/repos?type=owner&per_page=100&page=" + page);
    for (const repo of list)
      if (!repo.fork)
        repos.push({
          name: repo.name,
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
        });
    if (list.length < 100) break;
  }
  const days = (await calendar()).slice(-365);
  if (
    !repos.length ||
    days.length !== 365 ||
    days.some(
      ({ date, count }, i) =>
        !Number.isInteger(count) ||
        count < 0 ||
        (i && Date.parse(date) - Date.parse(days[i - 1].date) !== 86400000),
    )
  )
    throw new Error("Incomplete GitHub data. Keeping previous render.");
  return { followers: profile.followers, since: profile.created_at.slice(0, 10), repos, days };
}

// Public job-feed aggregator for RemoteCareer AI.
// Uses publicly accessible job-board feeds; it does not scrape login-only pages.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const sources = [];
  const errors = [];
  const safeFetch = async (url, source) => {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'RemoteCareerAI/1.0 (public job feed reader)' } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      sources.push({ source, data });
    } catch (e) { errors.push(`${source}: ${e.message}`); }
  };
  await Promise.all([
    safeFetch('https://remotive.com/api/remote-jobs?category=hr&limit=100', 'Remotive'),
    safeFetch('https://www.arbeitnow.com/api/job-board-api', 'Arbeitnow')
  ]);
  const jobs = [];
  for (const item of sources) {
    if (item.source === 'Remotive') {
      for (const j of (item.data.jobs || [])) jobs.push({
        id: `remotive-${j.id}`, source: 'Remotive', company: j.company_name || '', title: j.title || '',
        location: j.candidate_required_location || j.job_type || 'Remote (eligibility to verify)',
        description: j.description || '', url: j.url || '', salary: j.salary || '',
        postedAt: j.publication_date || '', remote: true, tags: j.tags || []
      });
    } else {
      for (const j of (item.data.data || [])) jobs.push({
        id: `arbeitnow-${j.slug || j.url}`, source: 'Arbeitnow', company: j.company_name || '', title: j.title || '',
        location: j.location || 'Not specified', description: j.description || '', url: j.url || '', salary: '',
        postedAt: j.created_at || '', remote: Boolean(j.remote), tags: j.tags || []
      });
    }
  }
  const seen = new Set();
  const unique = jobs.filter(j => {
    const k = (j.company + '|' + j.title + '|' + j.url).toLowerCase();
    if (seen.has(k)) return false; seen.add(k); return Boolean(j.url && j.title);
  });
  return res.status(200).json({ jobs: unique, sources: sources.map(s => s.source), errors, fetchedAt: new Date().toISOString() });
}

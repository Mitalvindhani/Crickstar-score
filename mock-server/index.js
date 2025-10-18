import http from 'http';

const PORT = 5000;

const sampleMatches = {
  success: true,
  data: [
    {
      match_id: 'm1',
      match_type: 'T20',
      date: '2025-10-17',
      match_status: 'Ongoing',
      is_quick_match: false,
      match_message: 'Team A need 20 in 12 balls',
      first_inning: {
        team_id: '1',
        team_name: 'Team A',
        team_image: 'http://example.com/images/',
        total_runs: 120,
        total_wickets: 3,
        overs: 15.2,
      },
      second_ining: {
        team_id: '2',
        team_name: 'Team B',
        team_image: 'http://example.com/images/',
        total_runs: 100,
        total_wickets: 5,
        overs: 14.4,
      },
    },
  ],
};

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/list-match') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(sampleMatches));
    });
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(PORT, () => {
  console.log(`Mock API running at http://localhost:${PORT}/api`);
});

import fetch from 'node-fetch';

(async () => {
  try {
    const res = await fetch('http://localhost:5000/api/list-match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_my_match: '0', page: '1', perPage: '20' }),
    });
    console.log('status', res.status);
    console.log(await res.text());
  } catch (e) {
    console.error('ERR', e);
  }
})();

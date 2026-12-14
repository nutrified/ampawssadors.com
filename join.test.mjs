import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from './functions/join.js';
test('valid teams, spam, input and origin checks', async () => {
  const rows = new Map();
  async function send(team, email, trap='', origin='https://ampawssadors.com') {
    const request = new Request('https://ampawssadors.com/join', {
      method:'POST', headers:{origin}, body:new URLSearchParams({
        'form-name':'team-'+team,team,email,'bot-field':trap
      })});
    return (await onRequestPost({request,env:{SIGNUPS:{put:(key,v)=>rows.set(key,JSON.parse(v))}}})).status;
  }
  for(const team of ['dogs','cats']) assert.equal(await send(team,'A@example.org'),303);
  assert.equal(await send('dogs','a@example.org'),303);
  assert.equal(await send('fish','a@example.org'),400);
  assert.equal(await send('dogs','not-an-email'),400);
  assert.equal(await send('cats','z@example.org','spam'),303);
  assert.equal(await send('cats','z@example.org','','https://example.org'),403);
  assert.equal(rows.size,2);
});

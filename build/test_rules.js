// Checks firestore.rules on a local copy of the database, never the live one:
//   firebase emulators:exec --only firestore --project demo-thirty "node build/test_rules.js"   (needs Java 21: /opt/homebrew/opt/openjdk@21)
const HOST = process.env.FIRESTORE_EMULATOR_HOST, P = 'demo-thirty', ROOT = `projects/${P}/databases/(default)/documents`;
if (!HOST || !/^(127\.0\.0\.1|localhost)/.test(HOST)) { console.log('Run me through the emulator'); process.exit(1); }
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const token = (who) => { const o = who.email ? who : { email: who }, email = o.email; return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: email, user_id: email, email_verified: true, aud: P, iss: 'https://securetoken.google.com/' + P, iat: 1, exp: 4e9, firebase: { sign_in_provider: 'google.com' }, ...o })}.`; };
const at = (entry) => entry.toLowerCase() + '@iitrpr.ac.in';
const CREATOR = at('2026AIB1099'), REP = at('2026CSB1202'), PAL = at('2026AIB1001'), OTHER = at('2026AIB1002'), OUT = 'someone@example.com';
const val = (v) => v === null ? { nullValue: null } : typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? { integerValue: v } : { mapValue: { fields: fields(v) } };
const fields = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, val(v)]));
const call = async (who, method, url, body) => (await fetch(`http://${HOST}/v1/${url}`, { method, headers: { 'Content-Type': 'application/json', ...(who === 'admin' ? { Authorization: 'Bearer owner' } : who ? { Authorization: 'Bearer ' + token(who) } : {}) }, body: body && JSON.stringify(body) })).status;
const commit = (who, writes) => call(who, 'POST', `projects/${P}/databases/(default)/documents:commit`, { writes });
const put = (who, path, data, stamp, must) => commit(who, [{ update: { name: `${ROOT}/${path}`, fields: fields(data) }, ...(stamp ? { updateTransforms: [{ fieldPath: stamp, setToServerValue: 'REQUEST_TIME' }] } : {}), ...(must === undefined ? {} : { currentDocument: { exists: must } }) }]);
const del = (who, path) => commit(who, [{ delete: `${ROOT}/${path}` }]);
const get = (who, path) => call(who, 'GET', `${ROOT}/${path}`);
let bad = 0;
const check = async (name, want, p) => { const s = await p, ok = (s === 200) === want && (s === 200 || s === 403); if (!ok) bad++; console.log(ok ? 'PASS' : 'FAIL', name, ok ? '' : `(${s})`); };
const link = (entry, more) => ({ title: 'MA101 notes', url: 'https://drive.google.com/drive/folders/abc?usp=sharing', course: 'MA101', note: '', createdBy: entry, createdByName: 'X', ...more });
(async () => {
  await check('creator adds a team member', true, put(CREATOR, 'resourceTeam/2026AIB1001', { name: 'Pal' }, 't'));
  await check('branch rep cannot add a team member', false, put(REP, 'resourceTeam/2026AIB1002', { name: 'X' }, 't'));
  await check('nobody adds themselves', false, put(OTHER, 'resourceTeam/2026AIB1002', { name: 'X' }, 't'));
  await check('a made-up entry number is refused', false, put(CREATOR, 'resourceTeam/hello', { name: 'X' }, 't'));
  await check('creator lists the team', true, get(CREATOR, 'resourceTeam'));
  await check('others cannot list the team', false, get(REP, 'resourceTeam'));
  await check('a member sees their own record', true, get(PAL, 'resourceTeam/2026AIB1001'));
  await check('but not somebody else\'s', false, get(OTHER, 'resourceTeam/2026AIB1001'));
  await check('creator shares', true, put(CREATOR, 'resources/a', link('2026AIB1099'), 'createdAt'));
  await check('branch rep shares', true, put(REP, 'resources/b', link('2026CSB1202'), 'createdAt'));
  await check('team member shares', true, put(PAL, 'resources/c', link('2026AIB1001', { url: 'https://docs.google.com/document/d/x/edit' }), 'createdAt'));
  await check('another student cannot share', false, put(OTHER, 'resources/d', link('2026AIB1002'), 'createdAt'));
  await check('signed out cannot share', false, put(null, 'resources/d', link('2026AIB1002'), 'createdAt'));
  await check('an outside account cannot share', false, put(OUT, 'resources/d', link('SOMEONE'), 'createdAt'));
  await check('an outside account cannot pose as an entry number', false, put('2026aib1099@example.com', 'resources/d', link('2026AIB1099'), 'createdAt'));
  await check('nobody shares in another name', false, put(REP, 'resources/d', link('2026AIB1099'), 'createdAt'));
  for (const u of ['https://example.com/x', 'http://drive.google.com/x', 'https://drive.google.com.evil.com/x', 'javascript:alert(1)//https://drive.google.com/x', 'https://drive.google.com/x" onclick="y'])
    await check('refused link ' + u, false, put(REP, 'resources/d', link('2026CSB1202', { url: u }), 'createdAt'));
  await check('no extra fields', false, put(REP, 'resources/d', link('2026CSB1202', { pin: true }), 'createdAt'));
  await check('the time is the server\'s', false, put(REP, 'resources/d', link('2026CSB1202', { createdAt: 'x' })));
  await check('a shared link cannot be edited', false, put(REP, 'resources/b', link('2026CSB1202', { title: 'Changed' }), 'createdAt'));
  await check('everyone reads the links, signed out too', true, get(null, 'resources'));
  await check('a rep cannot remove another\'s link', false, del(REP, 'resources/c'));
  await check('a rep removes their own', true, del(REP, 'resources/b'));
  await check('creator takes the member off', true, del(CREATOR, 'resourceTeam/2026AIB1001'));
  await check('who then can neither share', false, put(PAL, 'resources/d', link('2026AIB1001'), 'createdAt'));
  await check('nor remove', false, del(PAL, 'resources/c'));
  await check('creator removes any link', true, del(CREATOR, 'resources/c'));
  // the rest of the site, as before
  const change = (entry, branch) => ({ hide: null, show: { subject: 'MA101', scope: { type: 'branch', branch } }, note: '', createdBy: entry });
  const both = (who, id, data, copy, more) => commit(who, [   // what /br saves: the change, and its copy in /scheduleNow/now
    data ? { update: { name: `${ROOT}/scheduleOverlay/${id}`, fields: fields(data) }, updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }] } : { delete: `${ROOT}/scheduleOverlay/${id}` },
    { update: { name: `${ROOT}/scheduleNow/now`, fields: fields({ last: id, docs: { ...(copy ? { [id]: copy } : {}), ...more } }) }, updateMask: { fieldPaths: ['last', `docs.${id}`, ...Object.keys(more || {}).map((k) => 'docs.' + k)] }, ...(copy && data ? { updateTransforms: [{ fieldPath: `docs.${id}.updatedAt`, setToServerValue: 'REQUEST_TIME' }] } : {}) }]);
  const cse = change('2026CSB1202', 'CSE');
  await check('a change without its copy is refused', false, put(REP, 'scheduleOverlay/a', cse, 'updatedAt'));
  await check('rep changes a class of their branch', true, both(REP, 'a', cse, cse));
  await check('and edits it', true, both(REP, 'a', { ...cse, note: 'x' }, { ...cse, note: 'x' }));
  await check('a copy that says something else is refused', false, both(REP, 'a', cse, { ...cse, note: 'fake' }));
  await check('an edit without its copy is refused', false, put(REP, 'scheduleOverlay/a', cse, 'updatedAt'));
  await check('but not of another branch', false, both(REP, 'b', change('2026CSB1202', 'ME'), change('2026CSB1202', 'ME')));
  await check('a student cannot change classes', false, both(OTHER, 'b', change('2026AIB1002', 'AIDE'), change('2026AIB1002', 'AIDE')));
  await check('creator adds one for another branch', true, both(CREATOR, 'c', change('2026AIB1099', 'ME'), change('2026AIB1099', 'ME')));
  await check('nobody slips a second change into the copy', false, both(REP, 'd', cse, cse, { c: cse }));
  await check('nor puts in one that does not exist', false, both(REP, 'e', null, cse));
  await check('nor rewrites only the copy', false, commit(REP, [{ update: { name: `${ROOT}/scheduleNow/now`, fields: fields({ last: 'c', docs: { c: cse } }) }, updateMask: { fieldPaths: ['last', 'docs.c'] } }]));
  await check('nor takes another branch\'s change out of it', false, commit(REP, [{ update: { name: `${ROOT}/scheduleNow/now`, fields: fields({ last: 'c' }) }, updateMask: { fieldPaths: ['last', 'docs.c'] } }]));
  await check('nobody removes the copy', false, del(CREATOR, 'scheduleNow/now'));
  await check('a rep cannot remove another branch\'s change', false, both(REP, 'c', null, null));
  await check('a removal that stays in the copy is refused', false, del(REP, 'scheduleOverlay/a'));
  await check('a rep removes their own', true, both(REP, 'a', null, null));
  await check('everyone reads the copy, signed out too', true, get(null, 'scheduleNow/now'));
  await check('everyone reads the changes', true, get(null, 'scheduleOverlay'));
  await check('Kaizen: own switch', true, put(OTHER, 'kaizenUsers/2026AIB1002', { on: true, t: 1 }));
  await check('Kaizen: not another\'s', false, put(OTHER, 'kaizenUsers/2026AIB1001', { on: true, t: 1 }));
  await check('Kaizen: private day stays private', false, get(REP, 'kaizenPrivate/2026AIB1002'));
  // the Android app's file: the team list, requests, the creator's answers and the switch
  const MATE = at('2026MCB1513'), slice = { b: 'x' }, now = { code: 2, name: '3.0', parts: { a: 'x' } }, ask = (more) => ({ state: 'asked', said: 'Goku', ...more });
  await check('app: creator puts the file up', true, put(CREATOR, 'appFiles/now', now, 't')); await check('app: and its slices', true, put(CREATOR, 'appFiles/abc-0', slice));
  await check('app: the team gets it', true, get(MATE, 'appFiles/now')); await check('app: with its slices', true, get(MATE, 'appFiles/abc-0'));
  await check('app: a student outside the team does not', false, get(OTHER, 'appFiles/now')); await check('app: nor a slice', false, get(OTHER, 'appFiles/abc-0')); await check('app: not even a rep', false, get(REP, 'appFiles/abc-0'));
  await check('app: signed out gets nothing', false, get(null, 'appFiles/abc-0')); await check('app: an outside account gets nothing', false, get(OUT, 'appFiles/abc-0')); await check('app: nor one that poses as a teammate', false, get('2026mcb1513@example.com', 'appFiles/abc-0'));
  await check('app: an address without Google behind it gets nothing', false, get({ email: MATE, firebase: { sign_in_provider: 'password' } }, 'appFiles/abc-0')); await check('app: nor an unverified one', false, get({ email: MATE, email_verified: false }, 'appFiles/abc-0'));
  await check('app: nobody else replaces the file', false, put(MATE, 'appFiles/abc-0', slice)); await check('app: or lists the slices', false, get(MATE, 'appFiles')); await check('app: or opens it to everyone', false, put(MATE, 'appFiles/open', { on: true }));
  await check('app: nobody approves themselves', false, put(OTHER, 'appAccess/2026AIB1002', ask({ state: 'yes' }), 't')); await check('app: or asks for somebody else', false, put(OTHER, 'appAccess/2026AIB1001', ask(), 't'));
  await check('app: or writes an essay', false, put(OTHER, 'appAccess/2026AIB1002', ask({ said: 'x'.repeat(61) }), 't')); await check('app: or makes up the time', false, put(OTHER, 'appAccess/2026AIB1002', ask({ t: 1 })));
  await check('app: a student asks', true, put(OTHER, 'appAccess/2026AIB1002', ask(), 't')); await check('app: sees their request', true, get(OTHER, 'appAccess/2026AIB1002')); await check('app: but not others', false, get(REP, 'appAccess/2026AIB1002'));
  await check('app: asking is not getting', false, get(OTHER, 'appFiles/now')); await check('app: and cannot be changed into a yes', false, put(OTHER, 'appAccess/2026AIB1002', ask({ state: 'yes' }), 't')); await check('app: or taken back and forth', false, del(OTHER, 'appAccess/2026AIB1002'));
  await check('app: the creator sees who asked', true, get(CREATOR, 'appAccess')); await check('app: others do not', false, get(MATE, 'appAccess')); await check('app: teammates cannot approve', false, put(MATE, 'appAccess/2026AIB1002', ask({ state: 'yes' }), 't'));
  await check('app: the creator approves', true, put(CREATOR, 'appAccess/2026AIB1002', ask({ state: 'yes' }), 't')); await check('app: who then gets it', true, get(OTHER, 'appFiles/abc-0'));
  await check('app: the creator takes a teammate off', true, put(CREATOR, 'appAccess/2026MCB1513', { state: 'no', said: '' }, 't')); await check('app: who then does not', false, get(MATE, 'appFiles/abc-0'));
  await check('app: the switch opens it', true, put(CREATOR, 'appFiles/open', { on: true })); await check('app: to every institute account', true, get(REP, 'appFiles/abc-0')); await check('app: and nobody else', false, get(OUT, 'appFiles/abc-0')); await check('app: still not signed out', false, get(null, 'appFiles/abc-0'));
  await check('app: the switch closes it again', true, put(CREATOR, 'appFiles/open', { on: false })); await check('app: for everyone outside', false, get(REP, 'appFiles/abc-0'));
  await check('phone: a student saves their own', true, put(OTHER, 'phones/2026AIB1002', { n: '+919876543210' }, 't')); await check('phone: and changes it', true, put(OTHER, 'phones/2026AIB1002', { n: '+919876543211' }, 't'));
  await check('phone: not somebody else\'s', false, put(OTHER, 'phones/2026AIB1001', { n: '+919876543210' }, 't')); await check('phone: not even the creator', false, put(CREATOR, 'phones/2026AIB1002', { n: '+919876543210' }, 't'));
  await check('phone: only a number', false, put(OTHER, 'phones/2026AIB1002', { n: 'call me' }, 't')); await check('phone: nothing else with it', false, put(OTHER, 'phones/2026AIB1002', { n: '+919876543210', x: 1 }, 't')); await check('phone: the time is the server\'s', false, put(OTHER, 'phones/2026AIB1002', { n: '+919876543210', t: 1 }));
  await check('phone: a student looks one up', true, get(REP, 'phones/2026AIB1002')); await check('phone: nobody gets the list', false, get(REP, 'phones')); await check('phone: not even the creator', false, get(CREATOR, 'phones'));
  await check('phone: signed out sees nothing', false, get(null, 'phones/2026AIB1002')); await check('phone: an outside account neither', false, get(OUT, 'phones/2026AIB1002'));
  await check('anything else is closed', false, put(CREATOR, 'other/x', { a: 1 }));
  console.log(bad ? `${bad} FAILED` : 'ALL RULES PASSED'); process.exit(bad ? 1 : 0);
})();

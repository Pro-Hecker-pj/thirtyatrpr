// Every name declared twice in one place, in the files given. A second `var` quietly replaces the first:
// two lists called SPOTS once took everybody off the grass and turned the campus black. Run with --expose-internals (Node's own parser).
const { parse } = require('internal/deps/acorn/acorn/dist/acorn'), fs = require('fs'); let bad = 0;
const names = (p, out) => { if (!p) return; if (p.type === 'Identifier') out.push(p); else if (p.type === 'ObjectPattern') p.properties.forEach(q => names(q.value || q.argument, out)); else if (p.type === 'ArrayPattern') p.elements.forEach(q => names(q, out)); else if (p.type === 'AssignmentPattern') names(p.left, out); else if (p.type === 'RestElement') names(p.argument, out); };
process.argv.slice(2).forEach(f => {
  const src = fs.readFileSync(f, 'utf8'), seen = {}, tree = parse(src, {  ecmaVersion: 'latest', sourceType: /^import /m.test(src) ? 'module' : 'script', allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true, locations: true });
  // only the file's outermost shared scopes: the script itself and any function wrapped round the whole of it
  const scope = (body, seen) => {
    const add = (id, set) => { if (id.name.length < 2) return; const k = '$' + id.name;   // i, k and the like are only ever counters
      if (seen[k] && (set || seen[k].set)) { console.log(`${f}:${id.loc.start.line} ${id.name} is already on line ${seen[k].line}`); bad++; } if (!seen[k]) seen[k] = { line: id.loc.start.line, set }; };
    const walk = n => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(walk);
      if (n.type === 'FunctionDeclaration') return add(n.id, true); if (/Function|Class/.test(n.type || '')) return;
      if (n.type === 'VariableDeclaration' && n.kind === 'var') n.declarations.forEach(d => { const o = []; names(d.id, o); o.forEach(i => add(i, !!d.init)); });
      Object.keys(n).forEach(k => { if (k !== 'loc') walk(n[k]); }); };
    walk(body);
  };
  const outer = body => { scope(body, {}); const look = n => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(look); if (/^(Arrow)?Function/.test(n.type) && n.body.type === 'BlockStatement') { if (n.end - n.start > src.length * .2 || n.end - n.start > 8000) outer(n.body.body); return; } Object.keys(n).forEach(k => { if (k !== 'loc') look(n[k]); }); }; look(body); };
  outer(tree.body);
});
process.exit(bad ? 1 : 0);

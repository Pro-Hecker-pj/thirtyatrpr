// How each tree on the block campus is cut (see treeSizes in world.js), worked out once here so phones don't have to. Run by blockworld.py.
var fs = require('fs'), path = require('path'), at = path.join(__dirname, '../public/home/campus.json'), src = fs.readFileSync(path.join(__dirname, 'world.js'), 'utf8'), D = JSON.parse(fs.readFileSync(at, 'utf8'));
var a = src.indexOf('function treeCut('), b = src.indexOf('function mesh()'), f = new Function(src.slice(a, b) + ';return treeSizes;')();
var slow = f(D.trees); D.cut = f.pick; if(JSON.stringify(f(D.trees, D.cut)) !== JSON.stringify(slow)) throw Error('the short way cuts the trees differently');
fs.writeFileSync(at, JSON.stringify(D)); console.log('tree cuts', D.cut.length);

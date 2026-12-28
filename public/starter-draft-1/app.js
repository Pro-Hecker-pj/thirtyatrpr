/* An example feature: lending things. Copy this folder, then change this file into yours.
   The kit saves, loads and signs in. You decide what an item is and how it looks. */
var KINDS = ['Study', 'Sports', 'Room', 'Other'];
var all = [], me = null, kind = '', editing = null;
var $ = function(id){ return document.getElementById(id); }, form = $('form');

/* 1. Start. "app" is your feature's own name: small letters only, and nobody else's. */
form.elements.kind.innerHTML = KINDS.map(function(k){ return '<option>' + k + '</option>'; }).join('');
Kit.start({
  app: 'starter',
  title: 'Lend and borrow',
  samples: [   // made-up items to practise with
    { title: 'Scientific calculator', kind: 'Study', until: '2027-02-20', note: 'Needed back before the exams.', lent: false },
    { title: 'Badminton racket', kind: 'Sports', until: '2027-01-31', note: 'Two shuttles with it.', lent: false },
    { title: 'Extension cord, 4 m', kind: 'Room', until: '2027-01-15', note: '', lent: true }
  ],
  draw: function(items, user){ all = items; me = user; draw(); }   // runs again whenever anything changes
});

/* 2. Show the items. Everything a person typed goes through Kit.esc. */
function draw(){
  var q = $('search').value.trim().toLowerCase();
  var list = all.filter(function(x){ return (!kind || x.kind === kind) && (x.title + ' ' + x.note).toLowerCase().indexOf(q) !== -1; });
  list.sort(function(a, b){ return (a.lent - b.lent) || (a.until < b.until ? -1 : 1); });   // free things first, then by date
  $('kinds').innerHTML = [''].concat(KINDS).map(function(k){ return '<button class="chip" data-kind="' + k + '" aria-pressed="' + (k === kind) + '">' + (k || 'All') + '</button>'; }).join('');
  $('list').innerHTML = list.map(card).join('') || '<p>' + (!me ? 'Sign in to see what people are lending.' : q || kind ? 'Nothing matches.' : 'Nothing to lend yet. Add the first one below.') + '</p>';
  $('save').disabled = !me;
}
function card(x){
  return '<article class="card' + (x.lent ? ' done' : '') + '">' + Kit.img(x.photo, x.title) +
    '<span class="tag' + (x.lent ? '' : ' ok') + '">' + (x.lent ? 'Lent out' : 'Free') + '</span>' +
    '<h3>' + Kit.esc(x.title) + '</h3>' +
    '<p>Until ' + Kit.esc(Kit.day(x.until)) + '</p>' +
    (x.note ? '<p>' + Kit.esc(x.note) + '</p>' : '') +
    '<small>' + Kit.esc(x.byName) + ', ' + Kit.ago(x.at) + '</small>' +
    '<div class="acts">' + (x.mine
      ? '<button class="btn" data-lent="' + x.id + '">' + (x.lent ? 'It\'s back' : 'Lent out') + '</button><button class="link" data-edit="' + x.id + '">Edit</button><button class="link bad" data-remove="' + x.id + '">Remove</button>'
      : x.lent ? '' : Kit.mail(x, 'Can I borrow: ' + x.title)) + '</div></article>';
}

/* 3. Buttons */
$('search').addEventListener('input', draw);
$('kinds').addEventListener('click', function(e){ var b = e.target.closest('button'); if(b){ kind = b.dataset.kind; draw(); } });
$('list').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return;
  var x = all.filter(function(y){ return y.id === (b.dataset.lent || b.dataset.edit || b.dataset.remove); })[0];
  if(b.dataset.lent) Kit.edit(x.id, { lent: !x.lent }).catch(oops);
  if(b.dataset.edit) openForm(x);
  if(b.dataset.remove && confirm('Remove "' + x.title + '"?')) Kit.remove(x.id).then(function(){ if(editing === x.id) openForm(null); Kit.say('Removed.'); }, oops);
});
function oops(e){ Kit.say(e.message); }

/* 4. The form, for a new item and for editing one */
function openForm(x){
  editing = x && x.id; form.reset(); $('formErr').textContent = '';
  if(x) ['title', 'kind', 'until', 'note'].forEach(function(k){ form.elements[k].value = x[k]; });
  $('formTitle').textContent = x ? 'Edit' : 'Lend something'; $('save').textContent = x ? 'Save' : 'Add it'; $('cancel').hidden = !x;
  if(x) form.elements.title.focus();
}
$('cancel').addEventListener('click', function(){ openForm(null); });
form.addEventListener('submit', function(e){
  e.preventDefault(); var f = form.elements, file = f.photo.files[0], d = { title: f.title.value.trim(), kind: f.kind.value, until: f.until.value, note: f.note.value.trim() };
  $('save').disabled = true; $('formErr').textContent = '';
  (file ? Kit.photo(file) : Promise.resolve(null)).then(function(p){
    if(p) d.photo = p; if(!editing) d.lent = false;
    return editing ? Kit.edit(editing, d) : Kit.add(d);
  }).then(function(){ Kit.say(editing ? 'Saved.' : 'Added.'); openForm(null); }, function(e){ $('formErr').textContent = e.message; }).then(function(){ $('save').disabled = !me; });
});

# Starter kit

Build a new feature for THIRTY@RPR without writing sign-in or saving yourself. Copy one folder, change it into your feature, and send a pull request.

**See it working:** https://thirtyatrpr.web.app/starter-draft-1

It's a small example for lending things. You can add, search, edit, remove, attach a photo and email the owner.

## Start in five steps

1. **Say in the WhatsApp group which feature you're taking,** so two people don't build the same thing.
2. **Get the code.** Fork the repository, then clone your fork. [CONTRIBUTING.md](CONTRIBUTING.md) shows how.
3. **Copy the folder** `public/starter-draft-1` and rename the copy, like `public/marketplace-draft-1`.
4. **Open `index.html`** from your folder by double-clicking it. It works straight away. Nothing to install.
5. **Change `app.js` and `index.html`** into your feature. Set `app` in `Kit.start` to your feature's own name first, like `'marketplace'`.

When it works, commit your folder and open a pull request. We put it online, connect it to the real app and match the design. Rough looks are fine.

## Two places to save

| | Practice | Together |
|---|---|---|
| Saved in | Your browser only | A shared test area online |
| Who sees it | You | Any signed-in IIT Ropar account that opens your draft |
| Sign-in | None. Switch between four made-up students at the top | Your IIT Ropar Google account |
| Works | Anywhere, even without internet | On thirtyatrpr.web.app, after your pull request is merged |

Every draft starts in Practice. **Test together** at the top of the page switches over. Your code is the same for both.

The test area can be emptied at any time, so don't put anything important or private in it.

## What the kit gives you

```js
Kit.start({
  app: 'marketplace',            // small letters only
  title: 'Marketplace',
  samples: [ { title: 'Lab coat, size M', price: 200 } ],
  draw: function(items, me){ }   // runs whenever anything changes; show the items here
});
```

| Call | What it does |
|---|---|
| `Kit.add({ title: 'Lab coat', price: 200 })` | Saves a new item. Use any fields you like |
| `Kit.edit(id, { sold: true })` | Changes some fields. Only the person who added it can |
| `Kit.remove(id)` | Deletes it. Only the person who added it can |
| `Kit.photo(file)` | Shrinks a photo and gives you text to save in an item. One photo per item |
| `Kit.img(item.photo, 'Lab coat')` | Shows that photo |
| `Kit.mail(item, 'Is this still for sale?')` | A button that emails the owner, so nobody shares a phone number |
| `Kit.esc(text)` | Makes typed text safe to show |
| `Kit.ago(item.at)`, `Kit.day('2027-01-05')`, `Kit.rupees(200)` | "2 hours ago", "Tue, 5 Jan", "₹200" |
| `Kit.say('Saved.')` | A short message at the bottom of the screen |

`add`, `edit`, `remove` and `photo` take a moment, so use `.then(...)` for what comes next and `.catch(...)` for errors. The error's `message` is ready to show.

Every item also has `id`, `by` (entry number), `byName`, `at` (when it was added) and `mine` (true if you added it).

For the look, use the classes in `public/kit/kit.css`: `btn`, `btn go`, `btn red`, `link`, `input`, `chip`, `card`, `cards`, `stack`, `acts`. They handle light, dark and phones.

## Three rules

1. **Put everything a person typed through `Kit.esc()`** before it goes into HTML. Without it, one person can break the page for everybody.
2. **Change only your own folder.** Everyone's draft shares `public/kit`. If you need something added there, ask in the group.
3. **Don't collect private things** like phone numbers, room numbers or ID cards. `Kit.mail` is enough for people to reach each other.

## Features to pick from

| Feature | `app` | It's ready when |
|---|---|---|
| Marketplace | `marketplace` | You can sell something with a price, type and photo, search and filter by type, and mark it reserved or sold. Sold items move out of the way |
| Lost and found | `lostfound` | Lost and found are separate lists with place and date, and an item stays until its owner marks it returned |
| Events | `events` | Events are in order of date, not of posting, each with place and organiser, and past ones disappear |
| Cab sharing | `cabs` | You enter date, time, route and free seats, and see who leaves around the same time |
| Food outlets | `outlets` | It says "Nescafe is open. Closed?", and shows how old the last answer is. Save each tap as a new item, because people can't edit each other's items |
| What's new | `whatsnew` | It shows a short list of changes, once after each update |

Have a different idea? Say it in the group and take that.

## Using Gemini or another AI

Give it the three files from your folder (`index.html`, `app.js`, `style.css`) and `public/kit/kit.js`, then paste this. Change the first line.

```text
Turn this example into: a marketplace where students sell notes, lab coats and study material, with price, type and photo, and a way to mark things reserved or sold.

Rules:
- Change only index.html, app.js and style.css. Never change kit.js.
- Plain HTML, CSS and JavaScript. No frameworks, no libraries, nothing to install.
- Keep the meta tags and the first script in index.html, the kitBar div, and the kit.js and kit.css links as they are.
- Save only with Kit.add, Kit.edit and Kit.remove. Don't use localStorage or Firebase directly.
- Put everything a person typed through Kit.esc() before it goes into HTML.
- Use the classes in the example (btn, input, chip, card, stack, acts) and colours like var(--ink), so light and dark both work.
- It must work on a phone 360 pixels wide.
- Use short, plain English on the page. Don't ask for phone numbers.
- Give me the three complete files.
```

## Before you open a pull request

- Add, edit, remove and search all work.
- Switch to another student at the top. You can't edit the first one's items.
- It fits on a phone, in light and dark.
- Your folder is the only thing you changed.

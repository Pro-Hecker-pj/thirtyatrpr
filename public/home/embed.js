var EMBED = {"css": {"spectate": "*{box-sizing:border-box; -webkit-tap-highlight-color:transparent;}\n[hidden]{display:none !important;}\nbutton,input,select,textarea{font-family:inherit;}\n.topbar{position:sticky; top:0; z-index:30; background:var(--bg2);\n    border-bottom:1px solid var(--line); padding:12px 16px 10px;}\n.topbar-inner{max-width:1100px; margin:0 auto; display:flex; align-items:center; gap:12px; flex-wrap:wrap;}\n.home-btn{display:inline-flex; align-items:center; gap:5px; height:30px; padding:0 11px; border-radius:99px;\n    border:1px solid transparent; background:var(--card2); color:var(--ink-soft); text-decoration:none;\n    font-size:14.2px; font-weight:700; white-space:nowrap;}\n.home-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.prompt{font-weight:700; font-size:16.5px; color:var(--ink); white-space:nowrap;}\n.prompt::before{content:'$ '; color:var(--gold);}\n.prompt .ok{color:var(--ok);}\n.topbar-spacer{flex:1;}\n.theme-switch{display:flex; align-items:center; gap:5px;}\n.theme-ab{margin-left:3px; height:20px; min-width:22px; border-radius:6px; border:1px solid transparent;\n    background:var(--card2); color:var(--ink-soft); font-size:12.4px; font-weight:700; cursor:pointer;}\n.tabs{display:flex; gap:4px; background:var(--card2); border:1px solid transparent; border-radius:99px; padding:3px;}\n.tab{border:none; background:none; color:var(--ink-soft); font-size:14.2px; font-weight:600;\n    padding:6px 13px; border-radius:99px; cursor:pointer; white-space:nowrap;}\n.tab.active{background:var(--gold); color:var(--bg);}\n.wrap{max-width:1100px; margin:0 auto; padding:16px 16px 60px;}\n.panel{background:var(--card); border:1px solid transparent; border-radius:14px;\n    padding:16px; margin-bottom:14px;\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7);}\n.panel-head{font-weight:700; font-size:14.8px; color:var(--ink); margin-bottom:4px;}\n.panel-head::before{content:'$ '; color:var(--gold);}\n.panel-sub{color:var(--ink-faint); font-size:13.6px; margin-bottom:12px;}\n.eyebrow{font-size:12.4px; letter-spacing:.08em; text-transform:uppercase; color:var(--gold); margin-bottom:4px;}\n.empty-hint{color:var(--ink-faint); font-size:13.6px; padding:6px 0;}\n.muted{color:var(--ink-faint);}\n.chips{display:flex; flex-wrap:wrap; gap:6px;}\n.chip{display:inline-flex; align-items:center; gap:6px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); font-size:13.6px; font-weight:600; padding:5px 10px; border-radius:99px; cursor:pointer;\n    transition:border-color .15s, background .15s;}\n.chip:hover{border-color:var(--ink-faint);}\n.chip .n{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip .sub{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip.on{border-color:transparent; background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.chip.on .n,.chip.on .sub{color:color-mix(in srgb, #fff 72%, var(--ok));}\n.chip.part{border-color:color-mix(in srgb, var(--ok) 45%, var(--line)); border-style:dashed; color:var(--ink);}\n.chip.ghost{background:none;}\n.seg{display:inline-flex; border:1px solid transparent; border-radius:9px; overflow:hidden;}\n.seg button{border:none; background:var(--card2); color:var(--ink-soft); font-size:13px; font-weight:700; padding:6px 10px; cursor:pointer;}\n.seg button + button{border-left:1px solid var(--line);}\n.seg button.on{background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.btn{border-radius:9px; padding:8px 13px; font-size:14.2px; font-weight:700; cursor:pointer;\n    border:1px solid transparent; background:var(--card2); color:var(--ink);}\n.btn:hover{border-color:var(--ink-faint);}\n.btn:disabled{opacity:.4; cursor:not-allowed;}\n.btn-primary{background:color-mix(in srgb, var(--ok) 62%, #000); color:#fff; border-color:transparent;}\n.btn-primary:hover{filter:brightness(1.08); border-color:transparent;}\n.btn-danger{background:var(--rose-soft); color:var(--rose); border-color:transparent;}\n.btn-sm{padding:5px 9px; font-size:13px; border-radius:7px;}\n.icon-btn{width:26px; height:26px; border-radius:7px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); cursor:pointer; font-size:14.2px; line-height:1; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;}\n.icon-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.icon-btn.danger:hover{color:var(--rose); border-color:var(--rose);}\n.input{background:var(--card2); border:1px solid transparent; color:var(--ink); border-radius:9px;\n    padding:8px 10px; font-size:14.8px; width:100%;}\n.input:focus{outline:none; border-color:var(--ok);}\n.daynav{display:flex; align-items:center; gap:8px; margin-bottom:12px;}\n.daynav-date{font-weight:700; font-size:15.9px; flex:1; text-align:center;}\n.daynav-date .muted{font-weight:500; font-size:13px;}\n.day-in-next{animation:day-in-next .16s cubic-bezier(.2,.7,.3,1);}\n.day-in-prev{animation:day-in-prev .16s cubic-bezier(.2,.7,.3,1);}\n@keyframes day-in-next{ from{ opacity:0; transform:translateX(14px); } to{ opacity:1; transform:none; } }\n@keyframes day-in-prev{ from{ opacity:0; transform:translateX(-14px); } to{ opacity:1; transform:none; } }\n@media (prefers-reduced-motion: reduce){.day-in-next,.day-in-prev,.mp-pop{animation:none;}}\n.together{background:color-mix(in srgb, var(--ok) 9%, var(--card2)); border:1px solid color-mix(in srgb, var(--ok) 25%, var(--line));\n    border-radius:10px; padding:9px 12px; font-size:13.6px; margin-bottom:12px; line-height:1.6;}\n.together b{color:var(--ok);}\n.day-note{background:var(--amber-soft); color:var(--amber); border-radius:8px; padding:7px 11px; font-size:13.6px; margin-bottom:10px;}\n.slot{display:grid; grid-template-columns:72px 1fr; gap:10px; padding:9px 0; border-top:1px dashed var(--line);}\n.slot:first-of-type{border-top:none;}\n.slot-time{font-weight:700; font-size:13.6px; color:var(--gold); padding-top:2px;}\n.slot-rows{display:flex; flex-direction:column; gap:6px; min-width:0;}\n.row{display:flex; align-items:flex-start; gap:8px;}\n.row-main{flex:1; min-width:0; line-height:1.55;}\n.row-who{font-weight:700; color:var(--ink); margin-right:6px;}\n.row-who.all{color:var(--ink-faint); font-weight:600;}\n.row-what{font-weight:600;}\n.row-code{font-size:12px; color:var(--ink-faint); margin-left:4px;}\n.row-where{color:var(--ink-soft); margin-left:6px; white-space:normal; overflow-wrap:break-word;}\n.row-where .nw{white-space:nowrap;}\n.row-where.link{cursor:pointer; text-decoration:underline dotted; text-underline-offset:3px;}\n.row-till{color:var(--ink-faint); font-size:13px; margin-left:6px; white-space:nowrap;}\n.row-moved{display:block; font-size:12px; color:var(--amber);}\n.seat-list{margin-top:6px; font-size:13.6px;}\n.seat-list > summary{cursor:pointer; color:var(--ink-soft); font-weight:700; list-style:none;}\n.seat-list > summary::-webkit-details-marker{display:none;}\n.seat-list > summary::before{content:'\\25B8  ';}\n.seat-list[open] > summary::before{content:'\\25BE  ';}\n.seat-search{display:block; width:100%; box-sizing:border-box; margin:6px 0; padding:7px 10px; font:inherit; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.06)); border:none; border-radius:8px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.seat-rooms{display:flex; flex-wrap:wrap; gap:5px; margin:6px 0 2px;}\n.seat-chip{font:inherit; font-size:12.4px; font-weight:700; color:var(--ink); background:var(--card2, rgba(255,255,255,.08)); border:none; border-radius:999px; padding:3px 9px; cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,.3);}\n.seat-chip i{font-style:normal; color:var(--ink-faint); margin-left:3px;}\n.seat-rows{max-height:240px; overflow-y:auto; overflow-x:hidden; border-radius:8px;}\n.seat-row{display:flex; gap:10px; align-items:baseline; padding:3px 6px;}\n.seat-row:nth-child(odd){background:rgba(255,255,255,.04);}\n.seat-who{flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}\n.seat-entry{color:var(--ink-faint); font-size:12.4px;}\n.seat-room{color:var(--ink-soft); font-size:12.4px; white-space:nowrap;}\n.seat-no{min-width:44px; text-align:right;}\n.seat-none{padding:6px; color:var(--ink-faint);}\n.row-badge{display:inline-block; font-size:12px; font-weight:700; padding:1px 6px; border-radius:99px; margin-left:6px; vertical-align:1px;}\n.row-badge.live{background:var(--violet-soft); color:var(--violet);}\n.row-badge.override{background:var(--teal-soft); color:var(--teal);}\n.row-badge.removed{background:var(--rose-soft); color:var(--rose);}\n.row.removed .row-what,.row.removed .row-who{text-decoration:line-through; opacity:.6;}\n.free-line{font-size:13px; color:var(--ok);}\n.free-line span{color:var(--ink-faint);}\n.tl{position:relative; height:9px; border-radius:5px; background:color-mix(in srgb, var(--ok) 22%, var(--bg2)); border:1px solid transparent; overflow:hidden;}\n.tl.mini{height:6px; border-radius:4px;}\n.tl-block{position:absolute; top:0; bottom:0; background:var(--rose); opacity:.85;}\n.tl-block.other{background:color-mix(in srgb, var(--rose) 60%, var(--bg2));}\n.tl-now{position:absolute; top:-2px; bottom:-2px; width:2px; background:var(--ink); z-index:2;}\n.tl-ticks{display:flex; justify-content:space-between; font-size:12px; color:var(--ink-faint); margin:3px 0 0;}\n.toast{position:fixed; bottom:18px; left:50%; transform:translateX(-50%); z-index:60;\n    background:var(--card2); color:var(--ink); border:1px solid transparent; box-shadow:0 10px 30px rgba(0,0,0,.4);\n    font-size:14.2px; font-weight:600; padding:9px 10px 9px 16px; border-radius:99px; display:none; align-items:center; gap:10px;\n    max-width:calc(100vw - 32px);}\n.toast.show{display:flex; animation:toastIn .2s ease;}\n@keyframes toastIn{ from{opacity:0; transform:translate(-50%,8px);} to{opacity:1; transform:translate(-50%,0);} }\n@container (max-width:600px){.slot{grid-template-columns:58px 1fr; gap:8px;}\n.topbar{padding:10px 12px 8px;}\n.wrap{padding:12px 12px 60px;}}\n.tab,.chip,.btn,.icon-btn{box-shadow:0 1px 3px rgba(0,0,0,.32), 0 2px 6px -2px rgba(0,0,0,.28);}\n.tab:hover,.chip:hover,.btn:hover,.icon-btn:hover{box-shadow:0 2px 5px rgba(0,0,0,.36), 0 4px 10px -3px rgba(0,0,0,.32);}\n.tab:active,.chip:active,.btn:active,.icon-btn:active{box-shadow:0 1px 1px rgba(0,0,0,.3); transform:translateY(1px);}\n.pq-expr{display:flex; flex-wrap:wrap; align-items:center; gap:5px; min-height:38px; padding:8px 10px; margin:2px 0 8px; border-radius:10px;\n    background:var(--card2, rgba(255,255,255,.05)); box-shadow:inset 0 1px 3px rgba(0,0,0,.3); font-size:14.2px;}\n.pq-tok{padding:3px 9px; border-radius:99px; background:color-mix(in srgb, var(--ok) 18%, transparent); color:var(--ink); font-weight:700;}\n.pq-sym{font-weight:800; color:var(--ok); font-size:16.5px; padding:0 2px;}\n.pq-expr,.pq-expr button{cursor:text;}\n.pq-expr button{font:inherit; border:none;}\n.pq-expr .pq-sym{background:none;}\n.pq-start{background:none; width:10px; height:22px; padding:0;}\n.pq-caret{display:inline-block; width:2px; height:18px; border-radius:1px; background:var(--ok); vertical-align:middle; animation:pq-blink 1s steps(1) infinite;}\n@keyframes pq-blink{ 50%{ opacity:0; } }\n.pq-ops{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;}\n.pq-b[disabled]{opacity:.35;}\n.pq-result{font-size:14.2px; color:var(--ink-soft); margin:2px 0 10px; line-height:1.5;}\n.pq-result b{color:var(--ok); font-size:16.5px;}\n.pq-err{color:var(--rose, #f97583);}\n.pq-search{display:block; width:100%; box-sizing:border-box; margin:0 0 8px; padding:8px 11px; font:inherit; font-size:14.2px; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.05)); border:none; border-radius:9px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.pq-sugg{max-height:150px; overflow-y:auto; margin-bottom:10px;}\n.pq-hint{font-size:13.6px; color:var(--ink-faint); line-height:1.5; margin:2px 0 8px;}\n.pq-read{font-size:14.2px; color:var(--ink-soft); line-height:1.6; margin:-2px 0 8px;}\n.pq-read b{color:var(--ink);}\n.pq-title{font-size:14.2px; font-weight:800; color:var(--ink);}\n.pk-adv.on{background:color-mix(in srgb, var(--ok) 22%, transparent); color:var(--ink);}\n.pq-expr .pq-inline{display:inline-block; flex:0 0 auto; width:auto; min-width:2px; max-width:100%; margin:0; padding:2px 1px; background:transparent; border:none; outline:none; box-shadow:none; font:inherit; font-size:14.2px; color:var(--ink); caret-color:var(--ok); field-sizing:content; -webkit-appearance:none; appearance:none; border-radius:0;}\n.pq-expr .pq-inline:focus,.pq-expr .pq-inline:focus-visible{outline:none !important; box-shadow:none !important; border:none !important;}\n.person-note .contributor-name-link{color:var(--violet); font-weight:600;}\n.contributor-name-link{background:none; border:none; padding:0; margin:0; cursor:pointer;\n    color:var(--teal); font-weight:600; font:inherit;\n    text-decoration:underline; text-decoration-style:dotted; text-underline-offset:3px;}\n.contributor-name-link:hover{color:var(--gold);}\n@keyframes dw-sway{ 0%,100%{ transform:rotate(-2.5deg); } 50%{ transform:rotate(2.5deg); } }\n@keyframes dw-flicker{ 0%,100%{ transform:scale(1,1); } 30%{ transform:scale(.93,1.08); } 60%{ transform:scale(1.04,.95); } 80%{ transform:scale(.97,1.05); } }\n@keyframes dw-twinkle{ 0%,100%{ opacity:1; } 50%{ opacity:.35; } }\n@keyframes dwDiyaBurst{\n  0%{ transform:scale(1); }\n  25%{ transform:scale(1.36) translateY(-6px); filter:drop-shadow(0 0 16px var(--dw-warmc)) drop-shadow(0 0 32px #f43f5e); }\n  60%{ transform:scale(1.08) translateY(-2px); filter:drop-shadow(0 0 14px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:none; }\n}\n@keyframes dwFlameFlare{\n  0%{ transform:scale(1); }\n  35%{ transform:scale(2.1) translateY(-6px); filter:brightness(2) drop-shadow(0 0 8px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:brightness(1); }\n}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.boot-log{position:relative !important;}\n@container (min-width:960px){#searchBtn,.search-toggle{position:relative !important;\n    right:auto !important;\n    left:auto !important;\n    top:auto !important;}}\n@container (max-width:959px){#searchBtn{position:absolute !important;\n    top:24px !important;\n    right:66px !important;\n    left:auto !important;\n    display:flex !important;}}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.check-box.mess-dot{font-size:0;}\n.check-box.mess-dot::before{content:\"\\273F\"; font-size:14.8px; color:var(--dw-m2); display:inline-block; vertical-align:middle; filter:drop-shadow(0 0 3px rgba(var(--dw-warm), 0.45));}\n#calPanel.open{box-shadow:0 24px 60px rgba(var(--dw-warm), 0.22), 0 10px 30px rgba(0,0,0,0.45) !important;\n  border-color:rgba(var(--dw-warm), 0.28) !important;}\n#calMonthLabel{color:var(--dw-text) !important;\n  text-shadow:0 0 10px rgba(var(--dw-warm), 0.35);}\n.cal-nav{transition:all .18s ease;}\n.cal-nav:hover{background:color-mix(in srgb, var(--dw-m1) 22%, var(--card)) !important;\n  color:var(--dw-m1) !important;\n  transform:translateY(-1px);}\n#groupsPanel .settings-inner{position:relative;}\n#groupsPanel .settings-inner{padding-top:26px;}\n.festive-greet{display:inline-flex;\n  align-items:center;\n  gap:8px;\n  vertical-align:middle;}\n.festive-greet .festive-icon{flex-shrink:0;\n  display:inline-block;\n  vertical-align:middle;\n  filter:drop-shadow(0 2px 6px rgba(var(--dw-warm), .4));}\n.festive-text{display:inline-block;}\n@keyframes dwGreetFlow{ from{ background-position:0% 0; } to{ background-position:150% 0; } }\n.festive-text{white-space:nowrap;}\n@container (min-width:960px){.festive-text .greet-name{display:block;}}\n#dwFxCanvas{position:fixed;\n  top:0;\n  left:0;\n  width:100vw;\n  height:100vh;\n  pointer-events:none;\n  z-index:999999;\n  display:none;}\n@keyframes dw-ladi-breathe{\n  0%, 100%{ opacity:1; }\n  50%{ opacity:.42; }\n}\n@media (prefers-reduced-motion: reduce){.greet-text{animation:none !important;}}\n.mp-anchor{cursor:pointer; border-radius:10px; padding:4px 6px; transition:background .15s;}\n.mp-anchor:hover,.mp-anchor.open{background:color-mix(in srgb, var(--gold) 10%, transparent);}\n.mp-caret{font-size:12px; color:var(--ink-faint); margin-left:2px;}\n.mp-pop{margin:-4px 0 14px; padding:14px; border-radius:14px; background:var(--card2);\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7); animation:mp-in .14s ease-out;}\n@keyframes mp-in{ from{ opacity:0; transform:translateY(-4px); } to{ opacity:1; transform:none; } }\n.mp-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; font-size:14.8px;}\n.mp-nav,.mp-today-btn{font:inherit; color:var(--ink); background:var(--card); border:none; cursor:pointer;\n    border-radius:9px; padding:5px 11px; box-shadow:0 2px 6px rgba(0,0,0,.45);}\n.mp-grid{display:grid; grid-template-columns:repeat(7, 1fr); gap:6px;}\n.mp-dow{text-align:center; font-size:12px; font-weight:700; color:var(--ink-faint); padding-bottom:2px;}\n.mp-cell{font:inherit; font-size:14.2px; font-weight:600; aspect-ratio:1; display:flex; align-items:center; justify-content:center;\n    border:none; border-radius:10px; color:var(--ink); background:var(--card); cursor:pointer;\n    box-shadow:0 1px 2px rgba(0,0,0,.5), 0 5px 12px -3px rgba(0,0,0,.6); transition:transform .1s, box-shadow .15s, background .15s;}\n.mp-cell:hover{transform:translateY(-1px); box-shadow:0 2px 3px rgba(0,0,0,.5), 0 8px 16px -4px rgba(0,0,0,.7);}\n.mp-cell:active{transform:translateY(0);}\n.mp-blank{background:none; box-shadow:none; cursor:default;}\n.mp-sun{color:var(--ink-soft);}\n.mp-off{color:var(--rose); background:color-mix(in srgb, var(--rose) 10%, var(--card));}\n.mp-out{opacity:.3; cursor:default; box-shadow:none;}\n.mp-today{color:var(--gold); box-shadow:inset 0 0 0 2px color-mix(in srgb, var(--gold) 55%, transparent), 0 5px 12px -3px rgba(0,0,0,.6);}\n.mp-sel{color:var(--bg); background:var(--gold); box-shadow:0 4px 14px -2px color-mix(in srgb, var(--gold) 60%, transparent);}\n.mp-foot{display:flex; align-items:center; justify-content:space-between; margin-top:12px; font-size:12.4px; color:var(--ink-faint);}\n.mp-key{display:inline-block; width:9px; height:9px; border-radius:3px; vertical-align:-1px; margin-right:4px;}\n.mp-key-off{background:color-mix(in srgb, var(--rose) 35%, var(--card));}\n.layout{display:grid; grid-template-columns:minmax(300px, 380px) minmax(0, 1fr); gap:14px; align-items:start;}\n.layout > .side{position:sticky; top:74px; max-height:calc(100vh - 90px); overflow:auto;}\n@container (max-width:880px){.layout{grid-template-columns:minmax(0, 1fr);}\n.layout > .side{position:relative; top:auto; max-height:none;}}\n.view[hidden]{display:none;}\n.view-title{display:flex; align-items:center; gap:10px; margin-bottom:12px; padding-bottom:10px; border-bottom:1px dashed var(--line);}\n.view-title.standalone{background:var(--card); border:1px solid transparent; border-radius:14px; padding:12px 16px; margin-bottom:14px;}\n.view-icon{font-size:23.6px; width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; background:color-mix(in srgb, var(--ok) 14%, transparent); flex-shrink:0;}\n.view-title b{display:block; font-size:17.7px;}\n.view-title span{font-size:13px; color:var(--ink-faint);}\n.view.enter,#view-day.enter{animation:viewIn .6s var(--spring-soft, ease) both;}\n@keyframes viewIn{ from{ opacity:0; transform:translateY(8px); } to{ opacity:1; transform:none; } }\n.who-bar{display:flex; align-items:center; gap:10px;}\n.who-summary{flex:1; min-width:0; font-size:14.2px; color:var(--ink-soft); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n.who-summary b{color:var(--ink);}\n.who-toggle{display:none;}\n@container (max-width:880px){.who-toggle{display:inline-block;}\n#whoPanel.collapsed .who-body{display:none;}\n#whoPanel.collapsed{padding:10px 14px;}}\n@container (min-width:881px){.who-summary{display:none;}}\n.pk-top{display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:10px;}\n.pk-top .pk-mode{margin-right:auto;}\n.pk-summary{font-size:14.2px; color:var(--ink-soft); margin-bottom:8px; line-height:1.6;}\n.pk-summary b{color:var(--ink);}\n.pk-count{font-weight:800; color:var(--ok); font-size:17.7px;}\n.pk-nav{display:flex; gap:8px; align-items:flex-start; margin:6px 0;}\n.pk-nav-label{font-size:12px; text-transform:uppercase; letter-spacing:.05em; color:var(--ink-faint); padding-top:6px; white-space:nowrap; width:70px; flex-shrink:0;}\n.pk-sec{border-top:1px dashed var(--line); padding:8px 0 4px;}\n.pk-sec summary{cursor:pointer; font-size:13.6px; font-weight:700; color:var(--ink); margin-bottom:6px; list-style:none;}\n.pk-sec summary::-webkit-details-marker{display:none;}\n.pk-sec summary::before{content:'▸ '; color:var(--ink-faint);}\n.pk-sec[open] summary::before{content:'▾ ';}\n.pk-sec summary .muted{font-weight:500; font-size:12.4px;}\n.pk-family{margin-bottom:8px;}\n.pk-family-name{display:block; font-size:12px; text-transform:uppercase; letter-spacing:.05em; color:var(--ink-faint); margin-bottom:4px;}\n.cohort-head{font-size:14.2px; color:var(--ink-soft); margin-bottom:10px; line-height:1.6;}\n.cohort-head b{color:var(--ink);}\n.contacts{font-size:13px; color:var(--ink-faint); margin:-4px 0 12px; line-height:1.6;}\n.contacts b{color:var(--ink-soft); font-weight:600;}\n.controls-row{display:flex; flex-wrap:wrap; gap:14px; margin-bottom:12px; align-items:flex-end;}\n.control-field{display:flex; flex-direction:column; gap:4px;}\n.control-field label{font-size:12.4px; color:var(--ink-faint);}\n.control-field .input{width:auto; min-width:90px;}\n.control-check{display:flex; align-items:center; gap:6px; font-size:13.6px; color:var(--ink-soft);}\n.heat-scroll-wrap{overflow-x:auto; -webkit-overflow-scrolling:touch; margin:0 -16px; padding:0 16px;}\n.heat-row{display:flex; align-items:center; gap:1px; margin-bottom:3px; width:max-content;}\n.heat-row-label{width:86px; flex-shrink:0; font-size:12.4px; color:var(--ink-soft);}\n.heat-row-cells{display:flex; gap:2px;}\n.heat-axis-cell{width:20px; text-align:center; font-size:12px; color:var(--ink-faint); flex-shrink:0;}\n.heat-cell{width:20px; height:20px; border-radius:4px; background:color-mix(in srgb, var(--ink) 7%, var(--card)); display:inline-block;\n    cursor:pointer; border:1.5px solid transparent; flex-shrink:0; position:relative;}\n.heat-cell:hover{border-color:var(--ink-faint);}\n.heat-cell.sel{border-color:var(--ink);}\n.heat-cell.h1{background:color-mix(in srgb, var(--ok) 22%, var(--bg2));}\n.heat-cell.h2{background:color-mix(in srgb, var(--ok) 42%, var(--bg2));}\n.heat-cell.h3{background:color-mix(in srgb, var(--ok) 68%, var(--bg2));}\n.heat-cell.h4{background:var(--ok);}\n.heat-cell.meal::after{content:''; position:absolute; left:3px; right:3px; bottom:2px; height:2px; border-radius:2px; background:var(--amber);}\n.heat-legend{display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-top:10px; font-size:12px; color:var(--ink-faint);}\n.heat-legend .heat-cell{width:11px; height:11px; border-radius:2px; cursor:default;}\n.heat-legend-scale{display:flex; align-items:center; gap:3px;}\n.slot-row{display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:7px 0; border-bottom:1px dashed var(--line); font-size:14.2px;}\n.slot-row:last-child{border-bottom:none;}\n.slot-date{font-weight:700; min-width:96px;}\n.pct{margin-left:auto; font-weight:700; padding:2px 8px; border-radius:999px; font-size:13px;}\n.pct-hi{background:color-mix(in srgb, var(--ok) 16%, transparent); color:var(--ok);}\n.pct-mid{background:var(--amber-soft); color:var(--amber);}\n.pct-lo{background:var(--rose-soft); color:var(--rose);}\n#heatDetail{margin-top:12px; font-size:14.2px; line-height:1.7;}\n#copyHint{display:none; margin-top:10px; padding:10px; background:var(--card2); border-radius:8px; font-size:13.6px; color:var(--ink-soft); white-space:pre-wrap;}\n.rooms-controls{display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:10px;}\n.rooms-controls .input{width:auto;}\n.rooms-controls .search{flex:1; min-width:180px;}\n.rooms-summary{font-size:14.2px; color:var(--ink-soft); margin-bottom:12px;}\n.rooms-summary b{color:var(--ok);}\n.room-grid{display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:10px;}\n.room-card{padding:12px 14px 10px; border-radius:12px; border:1px solid transparent; background:var(--card2);\n    cursor:pointer; animation:cardIn .3s ease both;}\n.room-card.expanded{border-color:var(--ok); grid-column:1 / -1;}\n@keyframes cardIn{ from{ opacity:0; transform:translateY(5px); } to{ opacity:1; transform:none; } }\n.room-top{display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:4px;}\n.room-name{font-size:16.5px; font-weight:700;}\n.room-desc{font-size:12px; color:var(--ink-faint); margin-bottom:6px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n.pill{font-size:12px; font-weight:800; letter-spacing:.04em; text-transform:uppercase; padding:3px 9px; border-radius:99px; flex-shrink:0;}\n.pill.free{background:color-mix(in srgb, var(--ok) 16%, transparent); color:var(--ok);}\n.pill.busy{background:var(--rose-soft); color:var(--rose);}\n.room-line{font-size:13.6px; color:var(--ink-soft); margin-bottom:8px; line-height:1.55;}\n.room-line b{color:var(--ink); font-weight:600;}\n.room-detail{display:none; margin-top:10px; border-top:1px dashed var(--line); padding-top:10px;}\n.room-card.expanded .room-detail{display:block;}\n.room-book{display:grid; grid-template-columns:150px 1fr; gap:8px; font-size:13.6px; padding:3px 0;}\n.room-book .t{color:var(--ink-faint); white-space:nowrap;}\n.room-book.past{opacity:.45;}\n.room-week{display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:10px; margin-top:12px;}\n.room-week-day{font-size:12.4px; color:var(--ink-soft); margin-bottom:3px;}\n.legend-dot{display:inline-block; width:9px; height:9px; border-radius:2px; vertical-align:-1px; margin:0 3px 0 8px;}\n.course-list{display:grid; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)); gap:10px;}\n.course-card{padding:12px 14px; border-radius:12px; border:1px solid transparent; background:var(--card2); cursor:pointer; animation:cardIn .3s ease both; min-width:0;}\n.course-card.expanded{border-color:var(--ok); grid-column:1 / -1; cursor:default;}\n.course-top{display:flex; align-items:baseline; gap:8px; justify-content:space-between;}\n.course-code{font-weight:800; font-size:16.5px;}\n.course-title{font-size:14.2px; color:var(--ink-soft); margin:2px 0 4px;}\n.course-meta{font-size:12.4px; color:var(--ink-faint); margin-bottom:6px;}\n.course-next{font-size:13.6px; color:var(--ink-soft);}\n.course-next b{color:var(--ok); font-weight:700;}\n.course-next.now b{color:var(--rose);}\n.tag-batch{font-size:12px; font-weight:700; padding:2px 7px; border-radius:99px; white-space:nowrap; background:var(--teal-soft); color:var(--teal);}\n.tag-batch.fresher{background:color-mix(in srgb, var(--ok) 14%, transparent); color:var(--ok);}\n.course-pattern{display:flex; flex-wrap:wrap; gap:4px; margin-top:8px;}\n.course-pattern span{font-size:12px; color:var(--ink-faint); border:1px solid transparent; border-radius:6px; padding:1px 6px;}\n.course-detail{margin-top:10px; border-top:1px dashed var(--line); padding-top:10px;}\n.course-day{margin-bottom:8px;}\n.course-day-head{font-size:12.4px; color:var(--gold); font-weight:700; text-transform:uppercase; letter-spacing:.04em; margin-bottom:3px;}\n.course-sess{display:grid; grid-template-columns:150px 1fr; gap:8px; font-size:13.6px; padding:2px 0;}\n.course-sess .t{color:var(--ink-faint); white-space:nowrap;}\n.course-actions{display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;}\ndetails.lb summary{cursor:pointer; font-size:13.6px; color:var(--ink-soft);}\n.lb-row{display:flex; align-items:center; gap:8px; padding:4px 0;}\n.lb-name{width:110px; flex-shrink:0; font-size:13px; color:var(--ink-soft);}\n.lb-track{flex:1; height:7px; background:var(--bg2); border-radius:4px; overflow:hidden;}\n.lb-bar{display:block; height:100%; background:var(--rose);}\n.lb-hrs{width:42px; text-align:right; font-size:13px; color:var(--ink-faint);}\n/* Spectate and BR Tools inside the block home page: their own markup and rules, in its colours and shapes. */\n:host{ display:block; container-type:inline-size; color-scheme:var(--scheme); color:var(--ink); font:500 14px/1.45 Figtree, system-ui, sans-serif;\n  --s-MA:var(--t-MA); --s-CY:var(--t-CY); --s-PH:var(--t-PH); --s-CS:var(--t-CS); --s-AI:var(--t-AI); --s-AI111:var(--t-AI111); --s-HS110:var(--t-HS110); --s-HS111:var(--t-HS111); --s-HS112:var(--t-HS112); --s-HS113:var(--t-HS113); --s-IK:var(--t-IK); --s-NO:var(--t-NO); --s-TL:var(--t-TL); --s-WP:var(--t-WP); --s-NCC:var(--t-NCC); --s-f0:var(--t-f0); --s-f1:var(--t-f1); --s-f2:var(--t-f2); --s-f3:var(--t-f3); --s-f4:var(--t-f4); --s-f5:var(--t-f5); --s-f6:var(--t-f6); --s-f7:var(--t-f7); --s-f8:var(--t-f8); }\n:host(.loading)::before{ content:'Opening BR Tools\\2026'; } :host(.loading) > *{ display:none; }\nbutton, input, select, textarea{ font-family:inherit; } :focus{ outline:none; } :focus-visible{ outline:3px solid var(--focus); outline-offset:-3px; }\n.topbar-inner{ max-width:none; margin:0 0 16px; justify-content:space-between; } .wrap{ max-width:none; padding:0; }\n.tabs{ background:none; border-radius:0; padding:0; gap:6px; flex-wrap:wrap; }\n.tab, .seg button, .chip, .btn, .icon-btn{ border:0; border-radius:0; box-shadow:none !important; clip-path:var(--notch); }\n.tab{ font:400 20px/1 var(--pix); padding:9px 14px 11px; background:var(--bg2); color:var(--ink); } .tab:hover{ background:var(--tip); color:var(--tip-ink); } .tab.active{ background:var(--on); color:var(--on-ink); }\n.btn{ font:400 18px/1 var(--pix); padding:9px 13px 12px; background:var(--btn); color:#fff; } .btn-sm{ font-size:17px; padding:7px 11px 10px; } .btn-primary{ background:var(--go); } .btn-danger{ background:var(--bad); color:#fff; } .btn:hover{ filter:brightness(1.12); }\n.icon-btn{ width:34px; height:34px; background:var(--bg2); color:var(--ink); font-size:17px; } .icon-btn:hover{ background:#ffd21f; color:var(--deep); } .icon-btn.danger:hover{ background:var(--bad); color:#fff; }\n.panel{ background:none; border:0; border-radius:0; box-shadow:none; padding:0; margin-bottom:26px; } .gate{ margin:10px 0; }\n.panel-head, .view-title b{ font:400 25px/1.15 var(--pix); } .panel-head::before{ content:none; } .panel-head::first-letter{ text-transform:uppercase; } .view-title{ border:0; padding:0; } .view-title.standalone{ background:none; padding:0; } .view-icon{ display:none; } .view-title span{ font-size:13px; }\n.layout{ grid-template-columns:minmax(250px, 340px) minmax(0, 1fr); gap:32px; } .layout > .side{ position:static; max-height:none; overflow:visible; }\n.seg{ border-radius:0; gap:4px; overflow:visible; } .seg button{ font-size:13px; padding:9px 12px; } .seg button + button{ border:0; }\n.chip{ background:var(--bg2); color:var(--ink); padding:7px 11px; } .chip:hover{ background:var(--tip); color:var(--tip-ink); } .chip.part{ background:var(--b1); } .chip.ghost{ background:none; }\n.seg button.on, .chip.on{ background:var(--go); color:#fff; } .chip.on .n, .chip.on .sub{ color:#e4f4e2; }\n.input, .seat-search, .pq-search, .pq-expr{ background:var(--bg2); border:0; border-radius:0; box-shadow:none; font-size:16px; min-height:42px; } .input:focus{ box-shadow:inset 0 0 0 3px var(--focus); }\n.pq-expr .pq-inline{ font-size:16px; min-height:0; } .pq-tok{ border-radius:0; } .pk-adv.on{ background:var(--go); color:#fff; }\n.room-card, .course-card, .change-row, .editor, .together, .day-note, #copyHint, .mp-pop, .seat-rows{ border:0 !important; border-radius:0; } .room-card, .course-card{ background:var(--card2); } .room-card:hover, .course-card:not(.expanded):hover{ background:var(--card2h); } .mp-pop{ box-shadow:none; }\n.course-pattern span{ background:var(--bg2); border-radius:0; } .pill, .tag-batch, .row-badge, .same-badge, .pct, .me-badge{ border-radius:0; letter-spacing:0; text-transform:none; }\n.tl, .tl.mini, .lb-track, .heat-cell{ border-radius:0; } .tl{ height:11px; border:0; } .tl-now{ width:3px; } .heat-cell{ border-color:#0000; } .mp-cell, .mp-nav, .mp-today-btn{ box-shadow:none; border-radius:0; } .mp-cell{ background:var(--bg2); } .mp-nav, .mp-today-btn{ background:var(--bg2); } .mp-sel{ background:var(--btn); color:#fff; } .mp-pop{ max-width:360px; }\n.heat-scroll-wrap{ margin:0; padding:0; } .slot-time{ color:var(--ink); font-size:13px; } .slot{ grid-template-columns:78px 1fr; border-top:2px solid var(--line); } .pk-sec{ border-top:2px solid var(--line); } .pk-nav-label, .pk-family-name, .ed-field label, .course-day-head{ text-transform:none; letter-spacing:0; font-size:13px; }\n.google-btn{ background:#1c1b3a; color:#fff; border-radius:0; clip-path:var(--notch); font-size:15px; padding:14px; } .google-btn svg{ background:#fff; padding:2px; width:22px; height:22px; }\n.toast{ position:sticky; bottom:0; left:auto; transform:none; border-radius:0; background:#1c1b3a; color:#fff; width:max-content; margin:0 auto; } @keyframes toastIn{ from{ opacity:0; } to{ opacity:1; } }\n.row-actions{ opacity:1; } .panel-sub{ font-size:13px; max-width:68ch; }\n@container (max-width:880px){ .layout{ grid-template-columns:minmax(0, 1fr); gap:18px; } #whoPanel.collapsed{ padding:0; } }\n@container (max-width:600px){ .slot{ grid-template-columns:66px 1fr; } .room-grid, .course-list{ grid-template-columns:minmax(0, 1fr); } .room-book, .course-sess{ grid-template-columns:118px 1fr; } }\n@media (prefers-reduced-motion:reduce){ *, *::before, *::after{ animation:none !important; transition:none !important; } }\n", "br": "*{box-sizing:border-box; -webkit-tap-highlight-color:transparent;}\n[hidden]{display:none !important;}\nbutton,input,select,textarea{font-family:inherit;}\n.topbar{position:sticky; top:0; z-index:30; background:var(--bg2);\n    border-bottom:1px solid var(--line); padding:12px 16px 10px;}\n.topbar-inner{max-width:1100px; margin:0 auto; display:flex; align-items:center; gap:12px; flex-wrap:wrap;}\n.home-btn{display:inline-flex; align-items:center; gap:5px; height:30px; padding:0 11px; border-radius:99px;\n    border:1px solid transparent; background:var(--card2); color:var(--ink-soft); text-decoration:none;\n    font-size:14.2px; font-weight:700; white-space:nowrap;}\n.home-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.prompt{font-weight:700; font-size:16.5px; color:var(--ink); white-space:nowrap;}\n.prompt::before{content:'$ '; color:var(--gold);}\n.prompt .ok{color:var(--ok);}\n.topbar-spacer{flex:1;}\n.theme-switch{display:flex; align-items:center; gap:5px;}\n.theme-ab{margin-left:3px; height:20px; min-width:22px; border-radius:6px; border:1px solid transparent;\n    background:var(--card2); color:var(--ink-soft); font-size:12.4px; font-weight:700; cursor:pointer;}\n.tabs{display:flex; gap:4px; background:var(--card2); border:1px solid transparent; border-radius:99px; padding:3px;}\n.tab{border:none; background:none; color:var(--ink-soft); font-size:14.2px; font-weight:600;\n    padding:6px 13px; border-radius:99px; cursor:pointer; white-space:nowrap;}\n.tab.active{background:var(--gold); color:var(--bg);}\n.wrap{max-width:1100px; margin:0 auto; padding:16px 16px 60px;}\n.panel{background:var(--card); border:1px solid transparent; border-radius:14px;\n    padding:16px; margin-bottom:14px;\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7);}\n.panel-head{font-weight:700; font-size:14.8px; color:var(--ink); margin-bottom:4px;}\n.panel-head::before{content:'$ '; color:var(--gold);}\n.panel-sub{color:var(--ink-faint); font-size:13.6px; margin-bottom:12px;}\n.eyebrow{font-size:12.4px; letter-spacing:.08em; text-transform:uppercase; color:var(--gold); margin-bottom:4px;}\n.empty-hint{color:var(--ink-faint); font-size:13.6px; padding:6px 0;}\n.muted{color:var(--ink-faint);}\n.chips{display:flex; flex-wrap:wrap; gap:6px;}\n.chip{display:inline-flex; align-items:center; gap:6px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); font-size:13.6px; font-weight:600; padding:5px 10px; border-radius:99px; cursor:pointer;\n    transition:border-color .15s, background .15s;}\n.chip:hover{border-color:var(--ink-faint);}\n.chip .n{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip .sub{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip.on{border-color:transparent; background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.chip.on .n,.chip.on .sub{color:color-mix(in srgb, #fff 72%, var(--ok));}\n.chip.part{border-color:color-mix(in srgb, var(--ok) 45%, var(--line)); border-style:dashed; color:var(--ink);}\n.chip.ghost{background:none;}\n.seg{display:inline-flex; border:1px solid transparent; border-radius:9px; overflow:hidden;}\n.seg button{border:none; background:var(--card2); color:var(--ink-soft); font-size:13px; font-weight:700; padding:6px 10px; cursor:pointer;}\n.seg button + button{border-left:1px solid var(--line);}\n.seg button.on{background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.btn{border-radius:9px; padding:8px 13px; font-size:14.2px; font-weight:700; cursor:pointer;\n    border:1px solid transparent; background:var(--card2); color:var(--ink);}\n.btn:hover{border-color:var(--ink-faint);}\n.btn:disabled{opacity:.4; cursor:not-allowed;}\n.btn-primary{background:color-mix(in srgb, var(--ok) 62%, #000); color:#fff; border-color:transparent;}\n.btn-primary:hover{filter:brightness(1.08); border-color:transparent;}\n.btn-danger{background:var(--rose-soft); color:var(--rose); border-color:transparent;}\n.btn-sm{padding:5px 9px; font-size:13px; border-radius:7px;}\n.icon-btn{width:26px; height:26px; border-radius:7px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); cursor:pointer; font-size:14.2px; line-height:1; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;}\n.icon-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.icon-btn.danger:hover{color:var(--rose); border-color:var(--rose);}\n.input{background:var(--card2); border:1px solid transparent; color:var(--ink); border-radius:9px;\n    padding:8px 10px; font-size:14.8px; width:100%;}\n.input:focus{outline:none; border-color:var(--ok);}\n.daynav{display:flex; align-items:center; gap:8px; margin-bottom:12px;}\n.daynav-date{font-weight:700; font-size:15.9px; flex:1; text-align:center;}\n.daynav-date .muted{font-weight:500; font-size:13px;}\n.day-in-next{animation:day-in-next .16s cubic-bezier(.2,.7,.3,1);}\n.day-in-prev{animation:day-in-prev .16s cubic-bezier(.2,.7,.3,1);}\n@keyframes day-in-next{ from{ opacity:0; transform:translateX(14px); } to{ opacity:1; transform:none; } }\n@keyframes day-in-prev{ from{ opacity:0; transform:translateX(-14px); } to{ opacity:1; transform:none; } }\n@media (prefers-reduced-motion: reduce){.day-in-next,.day-in-prev,.mp-pop{animation:none;}}\n.together{background:color-mix(in srgb, var(--ok) 9%, var(--card2)); border:1px solid color-mix(in srgb, var(--ok) 25%, var(--line));\n    border-radius:10px; padding:9px 12px; font-size:13.6px; margin-bottom:12px; line-height:1.6;}\n.together b{color:var(--ok);}\n.day-note{background:var(--amber-soft); color:var(--amber); border-radius:8px; padding:7px 11px; font-size:13.6px; margin-bottom:10px;}\n.slot{display:grid; grid-template-columns:72px 1fr; gap:10px; padding:9px 0; border-top:1px dashed var(--line);}\n.slot:first-of-type{border-top:none;}\n.slot-time{font-weight:700; font-size:13.6px; color:var(--gold); padding-top:2px;}\n.slot-rows{display:flex; flex-direction:column; gap:6px; min-width:0;}\n.row{display:flex; align-items:flex-start; gap:8px;}\n.row-main{flex:1; min-width:0; line-height:1.55;}\n.row-who{font-weight:700; color:var(--ink); margin-right:6px;}\n.row-who.all{color:var(--ink-faint); font-weight:600;}\n.row-what{font-weight:600;}\n.row-code{font-size:12px; color:var(--ink-faint); margin-left:4px;}\n.row-where{color:var(--ink-soft); margin-left:6px; white-space:normal; overflow-wrap:break-word;}\n.row-where .nw{white-space:nowrap;}\n.row-where.link{cursor:pointer; text-decoration:underline dotted; text-underline-offset:3px;}\n.row-till{color:var(--ink-faint); font-size:13px; margin-left:6px; white-space:nowrap;}\n.row-moved{display:block; font-size:12px; color:var(--amber);}\n.seat-list{margin-top:6px; font-size:13.6px;}\n.seat-list > summary{cursor:pointer; color:var(--ink-soft); font-weight:700; list-style:none;}\n.seat-list > summary::-webkit-details-marker{display:none;}\n.seat-list > summary::before{content:'\\25B8  ';}\n.seat-list[open] > summary::before{content:'\\25BE  ';}\n.seat-search{display:block; width:100%; box-sizing:border-box; margin:6px 0; padding:7px 10px; font:inherit; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.06)); border:none; border-radius:8px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.seat-rooms{display:flex; flex-wrap:wrap; gap:5px; margin:6px 0 2px;}\n.seat-chip{font:inherit; font-size:12.4px; font-weight:700; color:var(--ink); background:var(--card2, rgba(255,255,255,.08)); border:none; border-radius:999px; padding:3px 9px; cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,.3);}\n.seat-chip i{font-style:normal; color:var(--ink-faint); margin-left:3px;}\n.seat-rows{max-height:240px; overflow-y:auto; overflow-x:hidden; border-radius:8px;}\n.seat-row{display:flex; gap:10px; align-items:baseline; padding:3px 6px;}\n.seat-row:nth-child(odd){background:rgba(255,255,255,.04);}\n.seat-who{flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}\n.seat-entry{color:var(--ink-faint); font-size:12.4px;}\n.seat-room{color:var(--ink-soft); font-size:12.4px; white-space:nowrap;}\n.seat-no{min-width:44px; text-align:right;}\n.seat-none{padding:6px; color:var(--ink-faint);}\n.row-badge{display:inline-block; font-size:12px; font-weight:700; padding:1px 6px; border-radius:99px; margin-left:6px; vertical-align:1px;}\n.row-badge.live{background:var(--violet-soft); color:var(--violet);}\n.row-badge.override{background:var(--teal-soft); color:var(--teal);}\n.row-badge.removed{background:var(--rose-soft); color:var(--rose);}\n.row.removed .row-what,.row.removed .row-who{text-decoration:line-through; opacity:.6;}\n.free-line{font-size:13px; color:var(--ok);}\n.free-line span{color:var(--ink-faint);}\n.tl{position:relative; height:9px; border-radius:5px; background:color-mix(in srgb, var(--ok) 22%, var(--bg2)); border:1px solid transparent; overflow:hidden;}\n.tl.mini{height:6px; border-radius:4px;}\n.tl-block{position:absolute; top:0; bottom:0; background:var(--rose); opacity:.85;}\n.tl-block.other{background:color-mix(in srgb, var(--rose) 60%, var(--bg2));}\n.tl-now{position:absolute; top:-2px; bottom:-2px; width:2px; background:var(--ink); z-index:2;}\n.tl-ticks{display:flex; justify-content:space-between; font-size:12px; color:var(--ink-faint); margin:3px 0 0;}\n.toast{position:fixed; bottom:18px; left:50%; transform:translateX(-50%); z-index:60;\n    background:var(--card2); color:var(--ink); border:1px solid transparent; box-shadow:0 10px 30px rgba(0,0,0,.4);\n    font-size:14.2px; font-weight:600; padding:9px 10px 9px 16px; border-radius:99px; display:none; align-items:center; gap:10px;\n    max-width:calc(100vw - 32px);}\n.toast.show{display:flex; animation:toastIn .2s ease;}\n@keyframes toastIn{ from{opacity:0; transform:translate(-50%,8px);} to{opacity:1; transform:translate(-50%,0);} }\n@container (max-width:600px){.slot{grid-template-columns:58px 1fr; gap:8px;}\n.topbar{padding:10px 12px 8px;}\n.wrap{padding:12px 12px 60px;}}\n.tab,.chip,.btn,.icon-btn{box-shadow:0 1px 3px rgba(0,0,0,.32), 0 2px 6px -2px rgba(0,0,0,.28);}\n.tab:hover,.chip:hover,.btn:hover,.icon-btn:hover{box-shadow:0 2px 5px rgba(0,0,0,.36), 0 4px 10px -3px rgba(0,0,0,.32);}\n.tab:active,.chip:active,.btn:active,.icon-btn:active{box-shadow:0 1px 1px rgba(0,0,0,.3); transform:translateY(1px);}\n.pq-expr{display:flex; flex-wrap:wrap; align-items:center; gap:5px; min-height:38px; padding:8px 10px; margin:2px 0 8px; border-radius:10px;\n    background:var(--card2, rgba(255,255,255,.05)); box-shadow:inset 0 1px 3px rgba(0,0,0,.3); font-size:14.2px;}\n.pq-tok{padding:3px 9px; border-radius:99px; background:color-mix(in srgb, var(--ok) 18%, transparent); color:var(--ink); font-weight:700;}\n.pq-sym{font-weight:800; color:var(--ok); font-size:16.5px; padding:0 2px;}\n.pq-expr,.pq-expr button{cursor:text;}\n.pq-expr button{font:inherit; border:none;}\n.pq-expr .pq-sym{background:none;}\n.pq-start{background:none; width:10px; height:22px; padding:0;}\n.pq-caret{display:inline-block; width:2px; height:18px; border-radius:1px; background:var(--ok); vertical-align:middle; animation:pq-blink 1s steps(1) infinite;}\n@keyframes pq-blink{ 50%{ opacity:0; } }\n.pq-ops{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;}\n.pq-b[disabled]{opacity:.35;}\n.pq-result{font-size:14.2px; color:var(--ink-soft); margin:2px 0 10px; line-height:1.5;}\n.pq-result b{color:var(--ok); font-size:16.5px;}\n.pq-err{color:var(--rose, #f97583);}\n.pq-search{display:block; width:100%; box-sizing:border-box; margin:0 0 8px; padding:8px 11px; font:inherit; font-size:14.2px; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.05)); border:none; border-radius:9px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.pq-sugg{max-height:150px; overflow-y:auto; margin-bottom:10px;}\n.pq-hint{font-size:13.6px; color:var(--ink-faint); line-height:1.5; margin:2px 0 8px;}\n.pq-read{font-size:14.2px; color:var(--ink-soft); line-height:1.6; margin:-2px 0 8px;}\n.pq-read b{color:var(--ink);}\n.pq-title{font-size:14.2px; font-weight:800; color:var(--ink);}\n.pk-adv.on{background:color-mix(in srgb, var(--ok) 22%, transparent); color:var(--ink);}\n.pq-expr .pq-inline{display:inline-block; flex:0 0 auto; width:auto; min-width:2px; max-width:100%; margin:0; padding:2px 1px; background:transparent; border:none; outline:none; box-shadow:none; font:inherit; font-size:14.2px; color:var(--ink); caret-color:var(--ok); field-sizing:content; -webkit-appearance:none; appearance:none; border-radius:0;}\n.pq-expr .pq-inline:focus,.pq-expr .pq-inline:focus-visible{outline:none !important; box-shadow:none !important; border:none !important;}\n.person-note .contributor-name-link{color:var(--violet); font-weight:600;}\n.contributor-name-link{background:none; border:none; padding:0; margin:0; cursor:pointer;\n    color:var(--teal); font-weight:600; font:inherit;\n    text-decoration:underline; text-decoration-style:dotted; text-underline-offset:3px;}\n.contributor-name-link:hover{color:var(--gold);}\n@keyframes dw-sway{ 0%,100%{ transform:rotate(-2.5deg); } 50%{ transform:rotate(2.5deg); } }\n@keyframes dw-flicker{ 0%,100%{ transform:scale(1,1); } 30%{ transform:scale(.93,1.08); } 60%{ transform:scale(1.04,.95); } 80%{ transform:scale(.97,1.05); } }\n@keyframes dw-twinkle{ 0%,100%{ opacity:1; } 50%{ opacity:.35; } }\n@keyframes dwDiyaBurst{\n  0%{ transform:scale(1); }\n  25%{ transform:scale(1.36) translateY(-6px); filter:drop-shadow(0 0 16px var(--dw-warmc)) drop-shadow(0 0 32px #f43f5e); }\n  60%{ transform:scale(1.08) translateY(-2px); filter:drop-shadow(0 0 14px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:none; }\n}\n@keyframes dwFlameFlare{\n  0%{ transform:scale(1); }\n  35%{ transform:scale(2.1) translateY(-6px); filter:brightness(2) drop-shadow(0 0 8px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:brightness(1); }\n}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.boot-log{position:relative !important;}\n@container (min-width:960px){#searchBtn,.search-toggle{position:relative !important;\n    right:auto !important;\n    left:auto !important;\n    top:auto !important;}}\n@container (max-width:959px){#searchBtn{position:absolute !important;\n    top:24px !important;\n    right:66px !important;\n    left:auto !important;\n    display:flex !important;}}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.check-box.mess-dot{font-size:0;}\n.check-box.mess-dot::before{content:\"\\273F\"; font-size:14.8px; color:var(--dw-m2); display:inline-block; vertical-align:middle; filter:drop-shadow(0 0 3px rgba(var(--dw-warm), 0.45));}\n#calPanel.open{box-shadow:0 24px 60px rgba(var(--dw-warm), 0.22), 0 10px 30px rgba(0,0,0,0.45) !important;\n  border-color:rgba(var(--dw-warm), 0.28) !important;}\n#calMonthLabel{color:var(--dw-text) !important;\n  text-shadow:0 0 10px rgba(var(--dw-warm), 0.35);}\n.cal-nav{transition:all .18s ease;}\n.cal-nav:hover{background:color-mix(in srgb, var(--dw-m1) 22%, var(--card)) !important;\n  color:var(--dw-m1) !important;\n  transform:translateY(-1px);}\n#groupsPanel .settings-inner{position:relative;}\n#groupsPanel .settings-inner{padding-top:26px;}\n.festive-greet{display:inline-flex;\n  align-items:center;\n  gap:8px;\n  vertical-align:middle;}\n.festive-greet .festive-icon{flex-shrink:0;\n  display:inline-block;\n  vertical-align:middle;\n  filter:drop-shadow(0 2px 6px rgba(var(--dw-warm), .4));}\n.festive-text{display:inline-block;}\n@keyframes dwGreetFlow{ from{ background-position:0% 0; } to{ background-position:150% 0; } }\n.festive-text{white-space:nowrap;}\n@container (min-width:960px){.festive-text .greet-name{display:block;}}\n#dwFxCanvas{position:fixed;\n  top:0;\n  left:0;\n  width:100vw;\n  height:100vh;\n  pointer-events:none;\n  z-index:999999;\n  display:none;}\n@keyframes dw-ladi-breathe{\n  0%, 100%{ opacity:1; }\n  50%{ opacity:.42; }\n}\n@media (prefers-reduced-motion: reduce){.greet-text{animation:none !important;}}\n.mp-anchor{cursor:pointer; border-radius:10px; padding:4px 6px; transition:background .15s;}\n.mp-anchor:hover,.mp-anchor.open{background:color-mix(in srgb, var(--gold) 10%, transparent);}\n.mp-caret{font-size:12px; color:var(--ink-faint); margin-left:2px;}\n.mp-pop{margin:-4px 0 14px; padding:14px; border-radius:14px; background:var(--card2);\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7); animation:mp-in .14s ease-out;}\n@keyframes mp-in{ from{ opacity:0; transform:translateY(-4px); } to{ opacity:1; transform:none; } }\n.mp-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; font-size:14.8px;}\n.mp-nav,.mp-today-btn{font:inherit; color:var(--ink); background:var(--card); border:none; cursor:pointer;\n    border-radius:9px; padding:5px 11px; box-shadow:0 2px 6px rgba(0,0,0,.45);}\n.mp-grid{display:grid; grid-template-columns:repeat(7, 1fr); gap:6px;}\n.mp-dow{text-align:center; font-size:12px; font-weight:700; color:var(--ink-faint); padding-bottom:2px;}\n.mp-cell{font:inherit; font-size:14.2px; font-weight:600; aspect-ratio:1; display:flex; align-items:center; justify-content:center;\n    border:none; border-radius:10px; color:var(--ink); background:var(--card); cursor:pointer;\n    box-shadow:0 1px 2px rgba(0,0,0,.5), 0 5px 12px -3px rgba(0,0,0,.6); transition:transform .1s, box-shadow .15s, background .15s;}\n.mp-cell:hover{transform:translateY(-1px); box-shadow:0 2px 3px rgba(0,0,0,.5), 0 8px 16px -4px rgba(0,0,0,.7);}\n.mp-cell:active{transform:translateY(0);}\n.mp-blank{background:none; box-shadow:none; cursor:default;}\n.mp-sun{color:var(--ink-soft);}\n.mp-off{color:var(--rose); background:color-mix(in srgb, var(--rose) 10%, var(--card));}\n.mp-out{opacity:.3; cursor:default; box-shadow:none;}\n.mp-today{color:var(--gold); box-shadow:inset 0 0 0 2px color-mix(in srgb, var(--gold) 55%, transparent), 0 5px 12px -3px rgba(0,0,0,.6);}\n.mp-sel{color:var(--bg); background:var(--gold); box-shadow:0 4px 14px -2px color-mix(in srgb, var(--gold) 60%, transparent);}\n.mp-foot{display:flex; align-items:center; justify-content:space-between; margin-top:12px; font-size:12.4px; color:var(--ink-faint);}\n.mp-key{display:inline-block; width:9px; height:9px; border-radius:3px; vertical-align:-1px; margin-right:4px;}\n.mp-key-off{background:color-mix(in srgb, var(--rose) 35%, var(--card));}\n.layout{display:grid; grid-template-columns:minmax(300px, 380px) minmax(0, 1fr); gap:14px; align-items:start;}\n.layout > .side{position:sticky; top:74px; max-height:calc(100vh - 90px); overflow:auto;}\n@container (max-width:880px){.layout{grid-template-columns:minmax(0, 1fr);}\n.layout > .side{position:static; max-height:none;}}\n.screen{display:none;}\n.screen.active{display:block; animation:screenIn .25s ease both;}\n@keyframes screenIn{ from{ opacity:0; transform:translateY(6px); } to{ opacity:1; transform:none; } }\n.gate{max-width:440px; margin:40px auto;}\n.google-btn{display:flex; align-items:center; justify-content:center; gap:10px; width:100%;\n    background:#fff; color:#1f1f1f; border:none; border-radius:10px; padding:12px 20px; font-size:15.3px; font-weight:700; cursor:pointer;}\n.google-btn svg{width:18px; height:18px;}\n.err-text{color:var(--rose); font-size:13.6px; margin-top:10px; min-height:1em;}\n.me-badge{font-size:12.4px; font-weight:700; color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, transparent); border-radius:99px; padding:3px 10px; white-space:nowrap;}\n.link-btn{background:none; border:none; color:var(--ink-faint); font-size:13px; text-decoration:underline; cursor:pointer; padding:0;}\n.history{display:flex; gap:4px;}\n.pk-top{display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:10px;}\n.pk-top .pk-mode{margin-right:auto;}\n.pk-summary{font-size:14.2px; color:var(--ink-soft); margin-bottom:8px; line-height:1.6;}\n.pk-summary b{color:var(--ink);}\n.pk-count{font-weight:800; color:var(--ok); font-size:17.7px;}\n.pk-nav{display:flex; gap:8px; align-items:flex-start; margin:6px 0;}\n.pk-nav-label{font-size:12px; text-transform:uppercase; letter-spacing:.05em; color:var(--ink-faint); padding-top:6px; white-space:nowrap; width:70px; flex-shrink:0;}\n.pk-sec{border-top:1px dashed var(--line); padding:8px 0 4px;}\n.pk-sec summary{cursor:pointer; font-size:13.6px; font-weight:700; color:var(--ink); margin-bottom:6px; list-style:none;}\n.pk-sec summary::-webkit-details-marker{display:none;}\n.pk-sec summary::before{content:'▸ '; color:var(--ink-faint);}\n.pk-sec[open] summary::before{content:'▾ ';}\n.pk-sec summary .muted{font-weight:500; font-size:12.4px;}\n.pk-family{margin-bottom:8px;}\n.pk-family-name{display:block; font-size:12px; text-transform:uppercase; letter-spacing:.05em; color:var(--ink-faint); margin-bottom:4px;}\n.view-head{font-size:14.2px; color:var(--ink-soft); margin-bottom:10px; line-height:1.6;}\n.view-head b{color:var(--ink);}\n.same-badge{display:inline-block; font-size:12px; font-weight:700; padding:2px 8px; border-radius:99px; margin-left:4px;}\n.same-badge.same{background:color-mix(in srgb, var(--ok) 14%, transparent); color:var(--ok);}\n.same-badge.mixed{background:var(--amber-soft); color:var(--amber);}\n.row-actions{display:flex; gap:4px; flex-shrink:0; opacity:.75;}\n.row:hover .row-actions{opacity:1;}\n.row{padding:2px 0;}\n.row.editing{background:color-mix(in srgb, var(--ok) 6%, transparent); border-radius:8px;}\n.add-bar{display:flex; gap:8px; margin-top:12px;}\n.editor{border:1px solid color-mix(in srgb, var(--ok) 40%, var(--line)); background:var(--card2);\n    border-radius:12px; padding:12px; margin:8px 0 10px; animation:screenIn .2s ease both;}\n.editor-title{font-weight:700; font-size:14.2px; margin-bottom:10px;}\n.editor-title .muted{font-weight:500;}\n.ed-grid{display:grid; grid-template-columns:1fr 1fr; gap:8px 10px;}\n.ed-grid .full{grid-column:1 / -1;}\n.ed-field label{display:block; font-size:12px; text-transform:uppercase; letter-spacing:.04em; color:var(--ink-faint); margin-bottom:3px;}\n.ed-hint{font-size:12.4px; color:var(--ink-faint); margin-top:4px;}\n.ed-rooms{display:flex; flex-wrap:wrap; gap:4px; margin-top:6px;}\n.ed-rooms .chip{padding:3px 8px; font-size:12.4px;}\n.ed-actions{display:flex; gap:8px; justify-content:flex-end; margin-top:12px; flex-wrap:wrap;}\n.ed-actions .grow{margin-right:auto;}\n@container (max-width:600px){.ed-grid{grid-template-columns:1fr;}}\n.change-row{background:var(--card2); border:1px solid transparent; border-radius:10px; padding:10px 12px; margin-bottom:8px;}\n.change-sum{font-size:14.2px; font-weight:600; line-height:1.55;}\n.change-meta{font-size:12.4px; color:var(--ink-faint); margin:4px 0 8px;}\n.change-actions{display:flex; gap:6px;}\n.toast .btn{padding:4px 10px; font-size:13px;}\n/* Spectate and BR Tools inside the block home page: their own markup and rules, in its colours and shapes. */\n:host{ display:block; container-type:inline-size; color-scheme:var(--scheme); color:var(--ink); font:500 14px/1.45 Figtree, system-ui, sans-serif;\n  --s-MA:var(--t-MA); --s-CY:var(--t-CY); --s-PH:var(--t-PH); --s-CS:var(--t-CS); --s-AI:var(--t-AI); --s-AI111:var(--t-AI111); --s-HS110:var(--t-HS110); --s-HS111:var(--t-HS111); --s-HS112:var(--t-HS112); --s-HS113:var(--t-HS113); --s-IK:var(--t-IK); --s-NO:var(--t-NO); --s-TL:var(--t-TL); --s-WP:var(--t-WP); --s-NCC:var(--t-NCC); --s-f0:var(--t-f0); --s-f1:var(--t-f1); --s-f2:var(--t-f2); --s-f3:var(--t-f3); --s-f4:var(--t-f4); --s-f5:var(--t-f5); --s-f6:var(--t-f6); --s-f7:var(--t-f7); --s-f8:var(--t-f8); }\n:host(.loading)::before{ content:'Opening BR Tools\\2026'; } :host(.loading) > *{ display:none; }\nbutton, input, select, textarea{ font-family:inherit; } :focus{ outline:none; } :focus-visible{ outline:3px solid var(--focus); outline-offset:-3px; }\n.topbar-inner{ max-width:none; margin:0 0 16px; justify-content:space-between; } .wrap{ max-width:none; padding:0; }\n.tabs{ background:none; border-radius:0; padding:0; gap:6px; flex-wrap:wrap; }\n.tab, .seg button, .chip, .btn, .icon-btn{ border:0; border-radius:0; box-shadow:none !important; clip-path:var(--notch); }\n.tab{ font:400 20px/1 var(--pix); padding:9px 14px 11px; background:var(--bg2); color:var(--ink); } .tab:hover{ background:var(--tip); color:var(--tip-ink); } .tab.active{ background:var(--on); color:var(--on-ink); }\n.btn{ font:400 18px/1 var(--pix); padding:9px 13px 12px; background:var(--btn); color:#fff; } .btn-sm{ font-size:17px; padding:7px 11px 10px; } .btn-primary{ background:var(--go); } .btn-danger{ background:var(--bad); color:#fff; } .btn:hover{ filter:brightness(1.12); }\n.icon-btn{ width:34px; height:34px; background:var(--bg2); color:var(--ink); font-size:17px; } .icon-btn:hover{ background:#ffd21f; color:var(--deep); } .icon-btn.danger:hover{ background:var(--bad); color:#fff; }\n.panel{ background:none; border:0; border-radius:0; box-shadow:none; padding:0; margin-bottom:26px; } .gate{ margin:10px 0; }\n.panel-head, .view-title b{ font:400 25px/1.15 var(--pix); } .panel-head::before{ content:none; } .panel-head::first-letter{ text-transform:uppercase; } .view-title{ border:0; padding:0; } .view-title.standalone{ background:none; padding:0; } .view-icon{ display:none; } .view-title span{ font-size:13px; }\n.layout{ grid-template-columns:minmax(250px, 340px) minmax(0, 1fr); gap:32px; } .layout > .side{ position:static; max-height:none; overflow:visible; }\n.seg{ border-radius:0; gap:4px; overflow:visible; } .seg button{ font-size:13px; padding:9px 12px; } .seg button + button{ border:0; }\n.chip{ background:var(--bg2); color:var(--ink); padding:7px 11px; } .chip:hover{ background:var(--tip); color:var(--tip-ink); } .chip.part{ background:var(--b1); } .chip.ghost{ background:none; }\n.seg button.on, .chip.on{ background:var(--go); color:#fff; } .chip.on .n, .chip.on .sub{ color:#e4f4e2; }\n.input, .seat-search, .pq-search, .pq-expr{ background:var(--bg2); border:0; border-radius:0; box-shadow:none; font-size:16px; min-height:42px; } .input:focus{ box-shadow:inset 0 0 0 3px var(--focus); }\n.pq-expr .pq-inline{ font-size:16px; min-height:0; } .pq-tok{ border-radius:0; } .pk-adv.on{ background:var(--go); color:#fff; }\n.room-card, .course-card, .change-row, .editor, .together, .day-note, #copyHint, .mp-pop, .seat-rows{ border:0 !important; border-radius:0; } .room-card, .course-card{ background:var(--card2); } .room-card:hover, .course-card:not(.expanded):hover{ background:var(--card2h); } .mp-pop{ box-shadow:none; }\n.course-pattern span{ background:var(--bg2); border-radius:0; } .pill, .tag-batch, .row-badge, .same-badge, .pct, .me-badge{ border-radius:0; letter-spacing:0; text-transform:none; }\n.tl, .tl.mini, .lb-track, .heat-cell{ border-radius:0; } .tl{ height:11px; border:0; } .tl-now{ width:3px; } .heat-cell{ border-color:#0000; } .mp-cell, .mp-nav, .mp-today-btn{ box-shadow:none; border-radius:0; } .mp-cell{ background:var(--bg2); } .mp-nav, .mp-today-btn{ background:var(--bg2); } .mp-sel{ background:var(--btn); color:#fff; } .mp-pop{ max-width:360px; }\n.heat-scroll-wrap{ margin:0; padding:0; } .slot-time{ color:var(--ink); font-size:13px; } .slot{ grid-template-columns:78px 1fr; border-top:2px solid var(--line); } .pk-sec{ border-top:2px solid var(--line); } .pk-nav-label, .pk-family-name, .ed-field label, .course-day-head{ text-transform:none; letter-spacing:0; font-size:13px; }\n.google-btn{ background:#1c1b3a; color:#fff; border-radius:0; clip-path:var(--notch); font-size:15px; padding:14px; } .google-btn svg{ background:#fff; padding:2px; width:22px; height:22px; }\n.toast{ position:sticky; bottom:0; left:auto; transform:none; border-radius:0; background:#1c1b3a; color:#fff; width:max-content; margin:0 auto; } @keyframes toastIn{ from{ opacity:0; } to{ opacity:1; } }\n.row-actions{ opacity:1; } .panel-sub{ font-size:13px; max-width:68ch; }\n@container (max-width:880px){ .layout{ grid-template-columns:minmax(0, 1fr); gap:18px; } #whoPanel.collapsed{ padding:0; } }\n@container (max-width:600px){ .slot{ grid-template-columns:66px 1fr; } .room-grid, .course-list{ grid-template-columns:minmax(0, 1fr); } .room-book, .course-sess{ grid-template-columns:118px 1fr; } }\n@media (prefers-reduced-motion:reduce){ *, *::before, *::after{ animation:none !important; transition:none !important; } }\n"}, "html": {"spectate": "<div class=\"topbar-inner\">\n    \n    \n    <div class=\"tabs\" id=\"tabs\">\n      <button class=\"tab\" data-tab=\"day\">Day<\/button>\n      <button class=\"tab\" data-tab=\"courses\">Courses<\/button>\n      <button class=\"tab\" data-tab=\"rooms\">Rooms<\/button>\n      <button class=\"tab\" data-tab=\"time\">Find a time<\/button>\n    <\/div>\n    \n    \n  <\/div><div class=\"wrap\">\n  <div class=\"layout\" id=\"cohortLayout\">\n    <div class=\"side panel\" id=\"whoPanel\">\n      <div class=\"who-bar\">\n        <div class=\"panel-head\" style=\"margin:0;\">who<\/div>\n        <div class=\"who-summary\" id=\"whoSummary\"><\/div>\n        <button class=\"btn btn-sm who-toggle\" id=\"whoToggle\">Change<\/button>\n      <\/div>\n      <div class=\"who-body\">\n        <div class=\"panel-sub\" style=\"margin-top:4px;\">Tap the students you want to see. No entry number needed.<\/div>\n        <div id=\"picker\"><\/div>\n      <\/div>\n    <\/div>\n\n    <div>\n      <div class=\"view panel\" id=\"view-day\">\n        <div class=\"view-title\"><span class=\"view-icon\">&#128197;<\/span><div><b>Day<\/b><span>what each of them is doing, hour by hour<\/span><\/div><\/div>\n        <div class=\"daynav\">\n          <button class=\"icon-btn\" data-day=\"-1\" aria-label=\"Previous day\">&#8249;<\/button>\n          <div class=\"daynav-date\" id=\"dayDate\"><\/div>\n          <button class=\"icon-btn\" data-day=\"1\" aria-label=\"Next day\">&#8250;<\/button>\n          <button class=\"btn btn-sm\" data-day=\"today\">Today<\/button>\n        <\/div>\n        <div id=\"dayView\"><\/div>\n      <\/div>\n\n      <div class=\"view\" id=\"view-time\" hidden>\n        <div class=\"view-title standalone\"><span class=\"view-icon\">&#9201;&#65039;<\/span><div><b>Find a time<\/b><span>when the most of them are free — next two weeks<\/span><\/div><\/div>\n        <div class=\"panel\">\n          <div class=\"panel-head\">busy heat-strip<\/div>\n          <div class=\"panel-sub\">Each cell is one hour; the deeper the green, the more of the selection is busy. Tap a cell for who's free and which rooms are open then.<\/div>\n          <div class=\"heat-scroll-wrap\"><div id=\"heatAxis\"><\/div><div id=\"heatStrip\"><\/div><\/div>\n          <div class=\"heat-legend\">\n            <span class=\"heat-legend-scale\">quieter <span class=\"heat-cell\"><\/span><span class=\"heat-cell h1\"><\/span><span class=\"heat-cell h2\"><\/span><span class=\"heat-cell h3\"><\/span><span class=\"heat-cell h4\"><\/span> busier<\/span>\n            <span><span class=\"heat-cell meal\" style=\"vertical-align:-2px\"><\/span> mess hour<\/span>\n          <\/div>\n          <div id=\"heatDetail\"><\/div>\n        <\/div>\n        <div class=\"panel\">\n          <div class=\"panel-head\">best slots<\/div>\n          <div class=\"controls-row\">\n            <div class=\"control-field\"><label>Duration (min)<\/label><input class=\"input\" type=\"number\" id=\"durationInput\" value=\"60\" min=\"15\" max=\"240\" step=\"15\"><\/div>\n            <div class=\"control-field\"><label>Look ahead (days)<\/label><input class=\"input\" type=\"number\" id=\"daysInput\" value=\"14\" min=\"1\" max=\"60\"><\/div>\n            <label class=\"control-check\"><input type=\"checkbox\" id=\"require100Input\"> everyone free (100%)<\/label>\n          <\/div>\n          <div id=\"slotResults\"><\/div>\n          <button class=\"btn\" id=\"copySummaryBtn\" style=\"margin-top:12px;\">Copy the best time as text<\/button>\n          <div id=\"copyHint\"><\/div>\n        <\/div>\n        <div class=\"panel\">\n          <div class=\"panel-head\">fully free days<\/div>\n          <div id=\"bestDays\"><\/div>\n        <\/div>\n      <\/div>\n    <\/div>\n  <\/div>\n\n  <div class=\"view\" id=\"view-courses\" hidden>\n    <div class=\"panel\">\n      <div class=\"panel-head\">courses<\/div>\n      <div class=\"panel-sub\">Every course running this semester, every batch — when it meets next, where, who's in it. Sorted by what's on soonest.<\/div>\n      <div class=\"rooms-controls\">\n        <input class=\"input search\" id=\"courseSearch\" type=\"search\" placeholder=\"Search a course, title or instructor — MA101, Operating Systems, Gagan…\" autocomplete=\"off\">\n        <div class=\"seg\" id=\"courseFilter\"><button data-f=\"all\" class=\"on\">All<\/button><button data-f=\"fresher\">2026 batch<\/button><button data-f=\"other\">Other batches<\/button><\/div>\n      <\/div>\n      <div class=\"rooms-summary\" id=\"coursesSummary\"><\/div>\n      <div class=\"course-list\" id=\"courseList\"><\/div>\n      <div style=\"text-align:center; margin-top:12px;\"><button class=\"btn btn-sm\" id=\"courseMore\" hidden>Show more<\/button><\/div>\n      <div style=\"margin-top:14px; font-size:10.5px; color:var(--ink-faint);\">\n        2026 batch sessions follow every override, cancellation, room change and live BR update — the same as each student's dashboard.\n        Other batches' come from the institute's semester timetable; titles, instructors and enrolment from the Academic Section's course list.\n      <\/div>\n    <\/div>\n  <\/div>\n\n  <div class=\"view\" id=\"view-rooms\" hidden>\n    <div class=\"panel\">\n      <div class=\"panel-head\">rooms<\/div>\n      <div class=\"panel-sub\">Every room on campus, every batch's classes — not just freshers'. Free now, until when, and who has it next.<\/div>\n      <div class=\"rooms-controls\">\n        <input class=\"input search\" id=\"roomSearch\" type=\"search\" placeholder=\"Search a room — SRC-107, Senate, CS-1…\" autocomplete=\"off\">\n        <div class=\"seg\" id=\"roomFilter\"><button data-f=\"free\" class=\"on\">Free<\/button><button data-f=\"all\">All<\/button><\/div>\n        <select class=\"input\" id=\"roomSort\" aria-label=\"Sort rooms\">\n          <option value=\"free-long\">Free first · longest free<\/option>\n          <option value=\"free-short\">Free first · shortest free<\/option>\n          <option value=\"busy-soon\">Busy first · frees soonest<\/option>\n          <option value=\"busy-long\">Busy first · busy longest<\/option>\n          <option value=\"name\">Name A–Z<\/option>\n        <\/select>\n        <button class=\"btn btn-sm\" id=\"roomNowBtn\">Now<\/button>\n        <input class=\"input\" type=\"date\" id=\"roomDate\">\n        <select class=\"input\" id=\"roomTime\"><\/select>\n      <\/div>\n      <div class=\"rooms-summary\" id=\"roomsSummary\"><\/div>\n      <div class=\"room-grid\" id=\"roomGrid\"><\/div>\n      <div style=\"margin-top:14px; font-size:10.5px; color:var(--ink-faint);\">\n        Bar = 8 AM – 9 PM. <span class=\"legend-dot\" style=\"background:var(--rose)\"><\/span>2026 batch class\n        <span class=\"legend-dot\" style=\"background:color-mix(in srgb, var(--rose) 60%, var(--bg2))\"><\/span>other batches\n        <span class=\"legend-dot\" style=\"background:color-mix(in srgb, var(--ok) 22%, var(--bg2))\"><\/span>free.\n        Other batches' rooms come from the institute's semester timetable — a room can still have an\n        unlisted one-off booking.\n      <\/div>\n      <details class=\"lb\" style=\"margin-top:12px;\"><summary>Busiest rooms, next 7 days<\/summary><div id=\"leaderboard\" style=\"margin-top:8px;\"><\/div><\/details>\n    <\/div>\n  <\/div>\n\n  <\/div>", "br": "<div class=\"topbar-inner\">\n    \n    \n    <div class=\"tabs\" id=\"tabs\" style=\"display:none;\">\n      <button class=\"tab active\" data-tab=\"tt\">Timetable<\/button>\n      <button class=\"tab\" data-tab=\"changes\">All live changes<\/button>\n    <\/div>\n    \n    <div class=\"history\" id=\"historyBtns\" style=\"display:none;\">\n      <button class=\"btn btn-sm\" id=\"undoBtn\" title=\"Undo (Ctrl/⌘ Z)\" disabled>↶ Undo<\/button>\n      <button class=\"btn btn-sm\" id=\"redoBtn\" title=\"Redo (Ctrl/⌘ Shift Z)\" disabled>↷<\/button>\n    <\/div>\n    <span class=\"me-badge\" id=\"meBadge\" style=\"display:none;\"><\/span>\n    \n  <\/div><div class=\"wrap\">\n  <div class=\"screen active\" id=\"screen-signin\">\n    <div class=\"panel gate\">\n      <div class=\"panel-head\">sign in<\/div>\n      <div class=\"panel-sub\">Branch Reps only. Use your IIT Ropar Google account (@iitrpr.ac.in).<\/div>\n      <button class=\"google-btn\" id=\"googleBtn\">\n        <svg viewBox=\"0 0 48 48\"><path fill=\"#FFC107\" d=\"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z\"/><path fill=\"#FF3D00\" d=\"M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4c-7.4 0-13.8 4.1-17.1 10.1-.2.1-.4.4-.6.6z\"/><path fill=\"#4CAF50\" d=\"M24 44c5.5 0 10.4-1.9 14.3-5.1l-6.6-5.6c-2 1.4-4.6 2.3-7.7 2.3-5.3 0-9.7-3.3-11.3-8l-6.6 5.1C9.9 39.9 16.4 44 24 44z\"/><path fill=\"#1976D2\" d=\"M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.6 5.6C40.7 36.8 44 30.9 44 24c0-1.3-.1-2.7-.4-3.5z\"/><\/svg>\n        Sign in with Google\n      <\/button>\n      <div class=\"err-text\" id=\"signinErr\"><\/div>\n    <\/div>\n  <\/div>\n\n  <div class=\"screen\" id=\"screen-denied\">\n    <div class=\"panel gate\">\n      <div class=\"panel-head\">not authorized<\/div>\n      <div class=\"panel-sub\" id=\"deniedText\"><\/div>\n      <button class=\"btn\" id=\"deniedSignOutBtn\" style=\"width:100%;\">Sign out<\/button>\n    <\/div>\n  <\/div>\n\n  <div class=\"screen\" id=\"screen-tt\">\n    <div class=\"layout\">\n      <div class=\"side panel\">\n        <div class=\"panel-head\">whose timetable?<\/div>\n        <div class=\"panel-sub\" id=\"pickerSub\">Tap a kind of student — a division, a group, a lab batch, an HS section — or combine them.<\/div>\n        <div id=\"picker\"><\/div>\n      <\/div>\n      <div class=\"panel\">\n        <div class=\"daynav\">\n          <button class=\"icon-btn\" data-day=\"-1\" aria-label=\"Previous day\">&#8249;<\/button>\n          <div class=\"daynav-date\" id=\"dayDate\"><\/div>\n          <button class=\"icon-btn\" data-day=\"1\" aria-label=\"Next day\">&#8250;<\/button>\n          <button class=\"btn btn-sm\" data-day=\"today\">Today<\/button>\n        <\/div>\n        <div id=\"studentView\"><\/div>\n      <\/div>\n    <\/div>\n  <\/div>\n\n  <div class=\"screen\" id=\"screen-changes\">\n    <div class=\"panel\">\n      <div class=\"panel-head\">all live changes<\/div>\n      <div class=\"panel-sub\">Everything added, moved or removed through this tool that you can edit. Changes apply instantly for every student; Undo (top right) reverses your own last steps.<\/div>\n      <div id=\"changesList\"><\/div>\n    <\/div>\n  <\/div>\n\n  <div style=\"text-align:center; margin-top:10px;\"><button class=\"link-btn\" id=\"signOutBtn\" style=\"display:none;\">Sign out<\/button><\/div>\n  <\/div><div class=\"toast\" id=\"toast\"><span id=\"toastText\"><\/span><\/div>\n<datalist id=\"venueList\"><\/datalist>\n<datalist id=\"subjectList\"><\/datalist>\n"}, firebase: {
  projectId: "thirtyatrpr",
  appId: "1:179913818545:web:5b9ac08846032badbafd90",
  storageBucket: "thirtyatrpr.firebasestorage.app",
  apiKey: atob("QUl6YVN5QWhCVHNmdVV6X0htc1FJMGl5blVQRVhhbGdTbEJ0c1p3"),
  authDomain: "thirtyatrpr.firebaseapp.com",
  messagingSenderId: "179913818545"
}, run: {
spectate: function(document, window, history, location, ENGINE, MODS){
'use strict';
/* Cohort picker shared by /spectate and /br (spliced in after build/engine.js). Nothing to type:
   every choice is a chip built from the data itself — divisions, groups, branches, branch-qualified
   groups (only for the group labels two branches share), the finest entry ranges the timetable
   actually uses, and "kinds" (HS/IKS sections, NSO, NSS, Life Skills slots, lab batches). A mode
   switch decides what a tap does — Add (∪), Narrow (∩), Remove (−) — so "CSE ∩ HS110" or
   "D1 − G2" are two taps, and the widen/narrow rows jump to the selection's supersets/subsets.
   Exposes PICKER.mount(el, opts). */
var PICKER = (function(){
'use strict';
var E = ENGINE;
var esc = E.escapeHtml;

function mount(el, opts){
  opts = opts || {};
  var universe = opts.universe || null;         // idxs a BR is limited to (their branch), or null
  var uniMask = universe ? E.maskOf(universe) : null;
  var state = { ops: (opts.initial || []).slice(), mode: 'add', past: [], q: [], qCur: 0, qSearch: '' };   // qCur: cursor position in the query (0 = before the first piece)   // q: the set query being built (opts.query)
  var openSections = { div: true, grp: true };
  // Advanced mode (opts.query): the set-query builder instead of the chip sections; off by default, remembered per device
  try { state.adv = !!opts.query && localStorage.getItem('thirtyatrpr_picker_adv') === '1'; } catch(e){ state.adv = false; }

  function partOf(u){ return uniMask ? E.intersect(u.idxs, uniMask) : u.idxs; }
  function visible(u){ return partOf(u).length > 0; }
  function selection(){ return E.evalSelection(state.ops, universe); }
  function label(idxs){
    if(!idxs.length) return 'nobody yet';
    if(state.ops.length === 1 && state.ops[0].op === 'expr'){
      var solved = E.describe(idxs, universe).join(' + ');
      var raw = E.queryText(state.ops[0].tokens);
      return solved && solved !== raw ? raw + ' (= ' + solved + ')' : raw;
    }
    return E.describe(idxs, universe).join(' + ');
  }

  /* ---- set query builder (opts.query): built only with buttons; the search box just finds a set to add ---- */
  // everything works at the cursor (state.qCur), so a "(" can go in front of what is already there and a ")" after it
  function qBefore(){ return state.q[state.qCur - 1]; }
  function qAfter(){ return state.q[state.qCur]; }
  function isOperand(t){ return !!t && (t.t === 'set' || t.t === ')'); }
  function startsOperand(t){ return !!t && (t.t === 'set' || t.t === '(' || t.t === 'not'); }
  function qOpenParens(){ var n = 0; state.q.forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qOpenBeforeCursor(){ var n = 0; state.q.slice(0, state.qCur).forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qEndsOperand(){ return isOperand(qBefore()); }
  function qPut(list){ state.q.splice.apply(state.q, [state.qCur, 0].concat(list)); state.qCur += list.length; }
  // a set (or a "(" / "¬") placed next to another operand gets joined with ∪ on that side — visible, ⌫ removes it
  function qInsertOperandStart(tk, closesItself){
    var list = [];
    if(qEndsOperand()) list.push({ t: 'op', v: '∪' });
    list.push(tk);
    qPut(list);
    if(closesItself && startsOperand(qAfter())){ state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
  }
  function qInsertSet(id){ qInsertOperandStart({ t: 'set', id: id }, true); }
  // the selection follows the query by itself: whenever it is complete and valid it becomes the selection (cleared query -> nobody)
  function qChanged(){
    var r = E.queryEval(state.q, universe);
    if(!state.q.length){ if(state.ops.length){ state.ops = []; changed(); return; } render(); return; }
    if(!r.error && qOpenParens() === 0){ state.ops = [{ op: 'expr', tokens: state.q.slice() }]; changed(); return; }
    render();
  }
  function qSuggest(){
    var term = state.qSearch.trim().toLowerCase();
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    var list = term
      ? pool.filter(function(u){ return (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(term) !== -1; }).slice(0, 24)
      : pool.filter(function(u){ return u.level === 'all' || u.level === 'division' || u.level === 'group' || u.level === 'branch'; });
    if(!list.length) return '<span class="muted">no set matches “' + esc(state.qSearch) + '”</span>';
    return list.map(function(u){ return '<button class="chip" data-qset="' + u.id + '">' + esc(u.label) + ' <span class="n">' + partOf(u).length + '</span></button>'; }).join('');
  }
  function qWords(tokens){
    return tokens.map(function(t){
      if(t.t === 'set'){ var u = E.UNIT_BY_ID[t.id]; return '<b>' + esc(u ? u.label : '?') + '</b>'; }
      if(t.t === 'op') return t.v === '∪' ? ' or ' : t.v === '∩' ? ' and also in ' : ' but not in ';
      if(t.t === 'not') return universe ? 'everyone in your branch except ' : 'everyone except ';
      return t.t === '(' ? '(' : ')';
    }).join('');
  }
  function queryHtml(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe), ends = isOperand(effectiveQ[effectiveQ.length - 1]), open = qOpenParens();
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;
    // the set search lives inside the equation, at the cursor: type a name right where the set will go
    var w = state.qSearch ? (state.qSearch.length + 0.5) + 'ch' : '2px';
    var caret = '<input class="pq-search pq-inline" type="text" value="' + esc(state.qSearch) + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:' + w + ';">';
    var expr = state.q.length
      ? (state.qCur === 0 ? caret : '<button class="pq-start" data-qat="0" title="put the cursor at the start"></button>') +
        state.q.map(function(t, i){
          var inner = t.t === 'set' ? esc((E.UNIT_BY_ID[t.id] || {}).label || '?') : (t.t === 'op' ? t.v : t.t === 'not' ? '¬' : t.t);
          return '<button class="' + (t.t === 'set' ? 'pq-tok' : 'pq-sym') + '" data-qidx="' + i + '" title="tap left or right side to place cursor">' + inner + '</button>' + (state.qCur === i + 1 ? caret : '');
        }).join('')
      : caret;
    var btn = function(attr, label, on, title){ return '<button class="btn btn-sm pq-b" ' + attr + (on ? '' : ' disabled') + ' title="' + title + '">' + label + '</button>'; };
    // unfinished is not wrong: while a set or a ")" is still to come, prompt the next step instead of flagging an error
    var pending = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
    var solved = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
    var isComplex = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
    var solvedHtml = isComplex && !r.error && !pending ? ' · solves to <b>' + esc(solved) + '</b>' : '';
    var result = !effectiveQ.length ? '' : pending
      ? '<div class="pq-result">next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below') + '</div>'
      : r.error
      ? '<div class="pq-result pq-err">' + esc(r.error) + '</div>'
      : '<div class="pq-result"><b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComplex ? ' · solved: <b>' + esc(solved) + '</b>' : (r.idxs.length ? ' · ' + esc(solved) : '')) + '</div>';
    return '<div class="pq">' +
      '<div class="pq-hint">Build a group of students: pick a set, then choose how the next one combines with it. Brackets group parts together.</div>' +
      '<div class="pq-expr">' + expr + '</div>' +
      (state.q.length ? '<div class="pq-read">Students in ' + qWords(state.q) + solvedHtml + '</div>' : '') +
      '<div class="pq-ops">' +
        btn('data-qop="∪"', '∪ or', canOp, 'union: in either set') + btn('data-qop="∩"', '∩ and', canOp, 'intersection: in both sets') +
        btn('data-qop="−"', '− not in', canOp, 'difference: in the first, not the second') + btn('data-qop="not"', '¬ all but', canOpen, 'complement: everyone except the next set') +
        btn('data-qop="("', '(', canOpen, 'open a bracket') + btn('data-qop=")"', ')', canClose, 'close a bracket') +
        btn('data-qact="left"', '◀', state.qCur > 0, 'move the cursor left') + btn('data-qact="right"', '▶', state.qCur < state.q.length, 'move the cursor right') +
        btn('data-qact="back"', '⌫', state.qCur > 0, 'remove the piece before the cursor') + btn('data-qact="clear"', 'Clear', state.q.length, 'start over') +
      '</div>' + result +
      '<div class="chips pq-sugg">' + qSuggest() + '</div>' +
    '</div>';
  }
  function apply(op, id){
    state.past.push(state.ops.slice());
    if(op === 'set') state.ops = [{ op: 'add', id: id }];
    else state.ops.push({ op: op, id: id });
    changed();
  }
  function changed(){ render(); if(opts.onChange) opts.onChange(api.get()); }

  function chip(u, selMask){
    var part = partOf(u);
    var inCount = 0;
    for(var i=0;i<part.length;i++) if(selMask[part[i]]) inCount++;
    var cls = inCount === part.length && part.length ? ' on' : (inCount ? ' part' : '');
    return '<button class="chip'+cls+'" data-unit="'+u.id+'" title="'+esc(u.sub || '')+'">'+esc(u.label)+
      (u.sub && u.level !== 'branch' && u.level !== 'atom' && u.level !== 'kind' ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      (u.level === 'kind' && u.sub ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      ' <span class="n">'+part.length+'</span></button>';
  }
  function section(key, title, hint, units, selMask){
    units = units.filter(visible);
    if(!units.length) return '';
    var open = !!openSections[key];
    return '<details class="pk-sec" data-sec="'+key+'"'+(open ? ' open' : '')+'><summary>'+title+
      (hint ? ' <span class="muted">'+hint+'</span>' : '')+'</summary><div class="chips">'+
      units.map(function(u){ return chip(u, selMask); }).join('')+'</div></details>';
  }

  function focusInput(){
    var inp = el.querySelector('.pq-inline');
    if(inp){
      try {
        inp.focus({ preventScroll: true });
        if(typeof inp.setSelectionRange === 'function'){
          var len = (inp.value || '').length;
          inp.setSelectionRange(len, len);
        }
      } catch(x){ inp.focus(); }
    }
  }

  function render(){
    var hadFocus = false;
    if(state.adv){
      var curInp = el.querySelector('.pq-inline');
      hadFocus = curInp && (document.activeElement === curInp);
    }
    var idxs = selection();
    var selMask = E.maskOf(idxs);
    var byLevel = function(l){ return E.UNITS.filter(function(u){ return u.level === l; }); };
    var families = {};
    E.KINDS.forEach(function(k){ (families[k.family] = families[k.family] || []).push(k); });
    var kindHtml = Object.keys(families).map(function(f){
      var list = families[f].filter(visible);
      if(!list.length) return '';
      return '<div class="pk-family"><span class="pk-family-name">'+esc(f)+'</span><div class="chips">'+list.map(function(u){ return chip(u, selMask); }).join('')+'</div></div>';
    }).join('');

    // Several units can be the very same students once limited to a BR's branch (CSE = D3 =
    // Everyone there) — offer each distinct set once, under its first (most natural) name.
    function distinct(list){
      var seen = {};
      return list.filter(function(u){ var k = partOf(u).join(','); if(seen[k]) return false; seen[k] = 1; return true; });
    }
    var supers = idxs.length ? distinct(E.supersetsOf(idxs, universe).filter(visible)).slice(0, 5) : [];
    var subs = idxs.length ? distinct(E.subsetsOf(idxs, universe).filter(function(u){ return partOf(u).length; })).slice(0, 14) : [];

    var everyone = E.UNIT_BY_ID['all'];
    var html =
      '<div class="pk-top">'+
        (state.adv ? '<span class="pk-mode pq-title">Advanced query</span>' : '<div class="seg pk-mode">'+
          ['add','narrow','remove'].map(function(m){
            var t = m === 'add' ? '＋ Add' : m === 'narrow' ? '∩ Narrow' : '− Remove';
            return '<button data-mode="'+m+'" class="'+(state.mode === m ? 'on' : '')+'" title="'+
              (m === 'add' ? 'tap a chip to include those students' : m === 'narrow' ? 'tap a chip to keep only selected students who are also in it' : 'tap a chip to take those students out')+'">'+t+'</button>';
          }).join('')+
        '</div>')+
        (opts.query ? '<button class="btn btn-sm pk-adv'+(state.adv ? ' on' : '')+'" data-act="adv" title="switch between tapping chips and building a set query">'+(state.adv ? 'Simple' : 'Advanced')+'</button>' : '')+
        '<button class="btn btn-sm" data-act="undo"'+(state.past.length ? '' : ' disabled')+'>↶</button>'+
        '<button class="btn btn-sm" data-act="clear"'+(state.ops.length ? '' : ' disabled')+'>Clear</button>'+
      '</div>'+
      '<div class="pk-summary"><span class="pk-count">'+idxs.length+'</span> student'+(idxs.length === 1 ? '' : 's')+
        (idxs.length ? ' · <b>'+esc(label(idxs))+'</b>' : ' — tap any chip below')+'</div>'+
      (!state.adv && supers.length ? '<div class="pk-nav"><span class="pk-nav-label">widen to</span><div class="chips">'+supers.map(function(u){ return '<button class="chip ghost" data-jump="'+u.id+'">'+esc(u.label)+' <span class="n">'+partOf(u).length+'</span></button>'; }).join('')+'</div></div>' : '')+
      (!state.adv && subs.length ? '<div class="pk-nav"><span class="pk-nav-label">narrow to</span><div class="chips">'+subs.map(function(u){ return '<button class="chip ghost" data-jump="'+u.id+'">'+esc(u.label)+' <span class="n">'+partOf(u).length+'</span></button>'; }).join('')+'</div></div>' : '')+
      (state.adv ? queryHtml() : (
      (universe ? '' : '<div class="chips" style="margin:10px 0 2px;">'+chip(everyone, selMask)+'</div>')+
      section('div', 'Divisions', '', byLevel('division'), selMask)+
      section('grp', 'Groups', 'shared labels list both branches', byLevel('group'), selMask)+
      section('br', 'Branches', '', byLevel('branch'), selMask)+
      section('bg', 'One branch of a shared group', 'when only part of a group is meant', byLevel('bgroup'), selMask)+
      section('atom', 'Finest ranges', 'the smallest blocks the timetable splits students into', E.ATOMS, selMask)+
      (kindHtml ? '<details class="pk-sec" data-sec="kind"'+(openSections.kind ? ' open' : '')+'><summary>Kinds <span class="muted">HSS · IKS · NSO · NSS · Life Skills · lab batches</span></summary>'+kindHtml+'</details>' : '')));
    el.innerHTML = html;
    if(state.adv && hadFocus){
      focusInput();
    }
  }

  var OP_WORDS = { 'in': 1, 'and': 1, 'or': 1, 'not': 1, 'minus': 1, 'plus': 1, 'except': 1, 'also': 1, 'of': 1, 'from': 1, 'students': 1 };

  function qBestMatch(term){
    term = (term || '').trim().toLowerCase();
    if(!term || OP_WORDS[term]) return null;
    if(term === 'all' || term === '*' || term === 'everyone') return E.UNIT_BY_ID['all'];
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    // Exact label match (e.g. "g2", "d1", "nso", "hs111", "cse", "aide")
    var exact = pool.find(function(u){ return u.label.toLowerCase() === term; });
    if(exact) return exact;
    // Match ID suffix (e.g. "grp:G2" -> "g2", "br:CSE" -> "cse", "br:MCB" -> "mcb")
    var idMatch = pool.find(function(u){
      var idParts = u.id.toLowerCase().split(':');
      return idParts[idParts.length - 1] === term;
    });
    if(idMatch) return idMatch;
    // Common synonyms
    if(term === 'mnc') return E.UNIT_BY_ID['br:MCB'];
    if(term === 'aide') return E.UNIT_BY_ID['br:AIDE'];
    return null;
  }

  function parseTextToTokens(raw){
    var s = raw.replace(/\b(and\s+)?also(\s+in)?\b/gi, ' & ')
               .replace(/\bnot\s+in\b/gi, ' - ')
               .replace(/\ball\s+but\b/gi, ' ! ')
               .replace(/\bexcept\b/gi, ' - ')
               .replace(/\bminus\b/gi, ' - ')
               .replace(/\bplus\b/gi, ' + ')
               .replace(/\bor\b/gi, ' + ')
               .replace(/\bin\b/gi, ' & ')
               .replace(/\band\b/gi, ' & ')
               .replace(/\bnot\b/gi, ' ! ')
               .replace(/\b(all|everyone)\b/gi, ' * ');

    var regex = /\(|\)|\+|&|\-|!|\*|[a-zA-Z0-9·_:]+/g;
    var m;
    var tokens = [];
    var trailing = '';
    var allMatches = [];
    while((m = regex.exec(s)) !== null){
      allMatches.push({ tok: m[0], end: regex.lastIndex });
    }

    for(var i=0; i<allMatches.length; i++){
      var tok = allMatches[i].tok;
      if(tok === '(') tokens.push({ t: '(' });
      else if(tok === ')') tokens.push({ t: ')' });
      else if(tok === '+' || tok === '∪') tokens.push({ t: 'op', v: '∪' });
      else if(tok === '&' || tok === '∩') tokens.push({ t: 'op', v: '∩' });
      else if(tok === '-' || tok === '−') tokens.push({ t: 'op', v: '−' });
      else if(tok === '!' || tok === '¬') tokens.push({ t: 'not' });
      else if(tok === '*') tokens.push({ t: 'set', id: 'all' });
      else {
        var match = qBestMatch(tok);
        if(match){
          tokens.push({ t: 'set', id: match.id });
        } else {
          trailing = tok;
        }
      }
    }
    return { tokens: tokens, trailing: trailing };
  }

  function handleOpChar(char, pendingSearch){
    var term = typeof pendingSearch === 'string' ? pendingSearch : state.qSearch;
    if(term && term.trim()){
      var match = qBestMatch(term);
      if(match){
        qInsertSet(match.id);
      }
      state.qSearch = '';
    }
    var curInp = el.querySelector('.pq-inline');
    if(curInp){ curInp.value = ''; curInp.style.width = '2px'; }
    if(char === '*'){
      qInsertSet('all');
    } else if(char === '!'){
      qInsertOperandStart({ t: 'not' }, false);
    } else if(char === '+' || char === '|' || char === '∪'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∪' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∪';
      }
    } else if(char === '&' || char === '∩'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∩' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∩';
      }
    } else if(char === '-' || char === '−'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '−' }]);
      } else {
        qInsertOperandStart({ t: 'not' }, false);
      }
    } else if(char === '('){
      qInsertOperandStart({ t: '(' }, false);
    } else if(char === ')'){
      if(qOpenBeforeCursor() > 0 && qEndsOperand()){
        qPut([{ t: ')' }]);
        if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' });
      }
    }
    state.qSearch = '';
    qChanged();
    focusInput();
  }

  var lastHandled = { t: 0, k: '' };
  function guardedOp(char, pending){
    var now = Date.now();
    if(lastHandled.k === char && (now - lastHandled.t) < 60) return;
    lastHandled = { t: now, k: char };
    handleOpChar(char, pending);
  }

  function updateQueryDisplay(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe);
    var ends = isOperand(effectiveQ[effectiveQ.length - 1]);
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;

    if(!r.error && qOpenParens() === 0){
      state.ops = effectiveQ.length ? [{ op: 'expr', tokens: effectiveQ.slice() }] : [];
      if(opts.onChange) opts.onChange(api.get());
    } else if(!state.q.length && !pendingMatch){
      if(state.ops.length){
        state.ops = [];
        if(opts.onChange) opts.onChange(api.get());
      }
    }

    var resEl = el.querySelector('.pq-result');
    if(resEl){
      var isComp = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
      var solvedStr = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
      var pend = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
      if(pend){
        resEl.className = 'pq-result';
        resEl.innerHTML = 'next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below');
      } else if(r.error){
        resEl.className = 'pq-result pq-err';
        resEl.textContent = r.error;
      } else {
        resEl.className = 'pq-result';
        resEl.innerHTML = '<b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComp ? ' · solved: <b>' + esc(solvedStr) + '</b>' : (r.idxs.length ? ' · ' + esc(solvedStr) : ''));
      }
    }

    var sumEl = el.querySelector('.pk-summary');
    if(sumEl){
      if(!r.error && qOpenParens() === 0 && effectiveQ.length){
        var slv = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var rawT = E.queryText(effectiveQ);
        var lbl = slv && slv !== rawT ? rawT + ' (= ' + slv + ')' : rawT;
        sumEl.innerHTML = '<span class="pk-count">' + r.idxs.length + '</span> student' + (r.idxs.length === 1 ? '' : 's') + ' · <b>' + esc(lbl) + '</b>';
      } else if(!state.q.length && !pendingMatch){
        sumEl.innerHTML = '<span class="pk-count">0</span> students — tap any chip below';
      }
    }

    var readEl = el.querySelector('.pq-read');
    if(readEl){
      if(state.q.length){
        var isCompR = state.q.filter(function(t){ return t.t === 'set'; }).length > 1 || state.q.some(function(t){ return t.t === 'not' || t.t === '('; });
        var slvR = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var pendR = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
        var solvedHtmlR = isCompR && !r.error && !pendR ? ' · solves to <b>' + esc(slvR) + '</b>' : '';
        readEl.innerHTML = 'Students in ' + qWords(state.q) + solvedHtmlR;
        readEl.style.display = '';
      } else {
        readEl.style.display = 'none';
      }
    }

    var ops = el.querySelector('.pq-ops');
    if(ops){
      var setDis = function(sel, on){ var b = ops.querySelector(sel); if(b) b.disabled = !on; };
      setDis('[data-qop="∪"]', canOp);
      setDis('[data-qop="∩"]', canOp);
      setDis('[data-qop="−"]', canOp);
      setDis('[data-qop="not"]', canOpen);
      setDis('[data-qop="("]', canOpen);
      setDis('[data-qop=")"]', canClose);
      setDis('[data-qact="left"]', state.qCur > 0);
      setDis('[data-qact="right"]', state.qCur < state.q.length);
      setDis('[data-qact="back"]', state.qCur > 0);
      setDis('[data-qact="clear"]', state.q.length > 0);
    }

    var box = el.querySelector('.pq-sugg');
    if(box) box.innerHTML = qSuggest();
  }

  var lastDeleteTime = 0;
  function deleteTokenBeforeInput(){
    var now = Date.now();
    if(now - lastDeleteTime < 15) return;
    lastDeleteTime = now;

    if(state.qCur <= 0) return;
    state.q.splice(state.qCur - 1, 1);
    state.qCur--;

    var inp = el.querySelector('.pq-inline');
    if(!inp){ qChanged(); return; }

    var prevNode = inp.previousElementSibling;
    if(prevNode && !prevNode.classList.contains('pq-start')){
      prevNode.remove();
    }
    var exprEl = el.querySelector('.pq-expr');
    if(exprEl){
      var btns = exprEl.querySelectorAll('button[data-qidx]');
      for(var i=0; i<btns.length; i++){ btns[i].setAttribute('data-qidx', i); }
    }
    updateQueryDisplay();
  }

  function preventBlur(e){
    if(e.target.classList && e.target.classList.contains('pq-search')) return;
    var btn = e.target.closest && e.target.closest('.pq-sugg button, .pq-ops button, .pq-expr button, .pq-expr, .pq-start');
    if(btn){
      e.preventDefault();
    }
  }
  el.addEventListener('pointerdown', preventBlur);
  el.addEventListener('mousedown', preventBlur);

  el.addEventListener('click', function(e){
    // a click in the query box but not on a piece (the empty space after it) puts the cursor at the end, like a text field
    var box = e.target.closest && e.target.closest('.pq-expr');
    if(box && !e.target.closest('button')){
      if(e.target.classList && e.target.classList.contains('pq-search')) return;   // typing in the inline search
      state.qCur = state.q.length; render(); focusInput(); return;
    }
    var t = e.target.closest && e.target.closest('button');
    if(!t || !el.contains(t)) return;
    if(t.hasAttribute('data-mode')){ state.mode = t.getAttribute('data-mode'); render(); return; }
    if(t.hasAttribute('data-qset')){ qInsertSet(t.getAttribute('data-qset')); state.qSearch = ''; qChanged(); focusInput(); return; }
    if(t.hasAttribute('data-qop')){
      var v = t.getAttribute('data-qop');
      if(v === '(' || v === 'not') qInsertOperandStart(v === 'not' ? { t: 'not' } : { t: '(' }, false);
      else if(v === ')'){ qPut([{ t: ')' }]); if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
      else qPut([{ t: 'op', v: v }]);
      qChanged(); focusInput(); return;
    }
    var qa = t.getAttribute('data-qact');
    if(t.hasAttribute('data-qidx')){
      var idx = +t.getAttribute('data-qidx');
      var rect = t.getBoundingClientRect();
      var isLeft = false;
      if(typeof e.clientX === 'number' && e.clientX > 0 && rect.width > 0){
        var mid = rect.left + rect.width / 2;
        isLeft = (e.clientX < mid);
      }
      state.qCur = isLeft ? idx : (idx + 1);
      render();
      focusInput();
      return;
    }
    if(t.hasAttribute('data-qat')){
      state.qCur = Math.max(0, Math.min(state.q.length, +t.getAttribute('data-qat')));
      render();
      focusInput();
      return;
    }
    if(qa === 'left'){ if(state.qCur > 0) state.qCur--; render(); focusInput(); return; }
    if(qa === 'right'){ if(state.qCur < state.q.length) state.qCur++; render(); focusInput(); return; }
    if(qa === 'back'){ deleteTokenBeforeInput(); return; }
    if(qa === 'clear'){ state.q = []; state.qCur = 0; qChanged(); focusInput(); return; }
    var act = t.getAttribute('data-act');
    if(act === 'adv'){ state.adv = !state.adv; try { localStorage.setItem('thirtyatrpr_picker_adv', state.adv ? '1' : '0'); } catch(x){} render(); return; }
    if(act === 'undo'){ if(state.past.length){ state.ops = state.past.pop(); changed(); } return; }
    if(act === 'clear'){ state.past.push(state.ops.slice()); state.ops = []; changed(); return; }
    if(t.hasAttribute('data-jump')){ apply('set', t.getAttribute('data-jump')); return; }
    var id = t.getAttribute('data-unit');
    if(!id) return;
    var mode = state.mode;
    // In Add mode, tapping a chip that's already fully in takes it back out — a plain toggle.
    if(mode === 'add' && t.classList.contains('on')) mode = 'remove';
    // The very first tap always starts a selection, whatever the mode.
    if(!state.ops.length) mode = 'add';
    apply(mode, id);
  });
  // the set search only refreshes its own suggestions (a full re-render would drop the keyboard focus)
  el.addEventListener('input', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = e.target.value;
    var hasOp = /[+&*!(\)\-∪∩−¬]/.test(val) || /\b(in|and|or|not|minus|plus|except|all|everyone|also)\b/i.test(val);
    if(hasOp){
      var parsed = parseTextToTokens(val);
      if(parsed.tokens.length){
        qPut(parsed.tokens);
        state.qSearch = parsed.trailing;
        e.target.value = parsed.trailing;
        e.target.style.width = parsed.trailing ? (parsed.trailing.length + 0.5) + 'ch' : '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    // Space after a valid set name immediately turns it into a pill
    if(/\s+$/.test(val)){
      var trimmed = val.trim();
      var match = qBestMatch(trimmed);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    state.qSearch = val;
    e.target.style.width = val ? (val.length + 0.5) + 'ch' : '2px';
    updateQueryDisplay();
  });
  el.addEventListener('focusout', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = (e.target.value || state.qSearch || '').trim();
    if(val){
      var match = qBestMatch(val);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
      }
    }
  });
  el.addEventListener('beforeinput', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.inputType === 'deleteContentBackward' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    var d = e.data;
    if(d && (d === '+' || d === '&' || d === '-' || d === '*' || d === '!' || d === '(' || d === ')')){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(d, pending);
      return;
    }
  });
  el.addEventListener('keydown', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.key === 'Enter'){
      e.preventDefault();
      var val = (e.target.value || state.qSearch).trim();
      if(val){
        var parsed = parseTextToTokens(val);
        if(parsed.tokens.length){
          qPut(parsed.tokens);
          state.qSearch = parsed.trailing;
          e.target.value = parsed.trailing;
          qChanged();
          focusInput();
          return;
        }
        var match = qBestMatch(val);
        if(match){
          qInsertSet(match.id);
          state.qSearch = '';
          e.target.value = '';
          e.target.style.width = '2px';
          qChanged();
          focusInput();
          return;
        }
      }
      return;
    }
    if((e.key === 'Backspace' || e.keyCode === 8) && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    if(e.key === 'ArrowLeft' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      state.qCur--;
      render();
      focusInput();
      return;
    }
    if(e.key === 'ArrowRight' && !e.target.value && state.qCur < state.q.length){
      e.preventDefault();
      state.qCur++;
      render();
      focusInput();
      return;
    }
    var ch = e.key;
    if(ch === '+' || ch === '&' || ch === '-' || ch === '*' || ch === '!' || ch === '(' || ch === ')'){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(ch, pending);
      return;
    }
  });
  el.addEventListener('toggle', function(e){
    var d = e.target;
    if(d && d.getAttribute && d.getAttribute('data-sec')) openSections[d.getAttribute('data-sec')] = d.open;
  }, true);

  var api = {
    get: function(){ var idxs = selection(); return { ops: state.ops.slice(), idxs: idxs, label: label(idxs) }; },
    set: function(ops){ state.past.push(state.ops.slice()); state.ops = ops.slice(); changed(); },
    refresh: render
  };
  render();
  return api;
}

return { mount: mount };
})();

/* Month date picker + day-switch slide, shared by /spectate, /br and the dashboard's Squads panel (spliced in by
   build/splice.py; its styles are build/monthpick.css). Tapping the day bar's date opens a month grid — today ringed, the chosen day filled, holidays and
   no-class days marked, Sunday-first like the dashboard's Month panel — and picking a date jumps there.

   MonthPick.attach({ anchor, getIso, onPick, after })   anchor: the date element; the popup goes right after
                                                        `after` (default: the anchor's .daynav, else its parent).
   Safe to call again on a freshly re-rendered anchor: the page-wide listeners are shared, and pickers whose
   elements have left the page are dropped.
   MonthPick.slide(el, prevIso, iso)              the dashboard's quick day-switch slide (only when the day changed)
*/
(function(){
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(iso){ var p = iso.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function today(){ return isoOf(new Date()); }
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var live = [];                                           // open-able pickers: {pop, anchor, close}
  function prune(){ live = live.filter(function(p){ return p.pop.isConnected; }); }
  document.addEventListener('click', function(e){
    prune();
    live.forEach(function(p){
      if(!p.pop.hidden && e.target.isConnected && !p.pop.contains(e.target) && !p.anchor.contains(e.target)) p.close();
    });
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ prune(); live.forEach(function(p){ if(!p.pop.hidden) p.close(); }); } });

  function attach(opts){
    var anchor = opts.anchor, nav = opts.after || anchor.closest('.daynav') || anchor.parentNode;
    var pop = document.createElement('div');
    pop.className = 'mp-pop'; pop.hidden = true;
    nav.parentNode.insertBefore(pop, nav.nextSibling);
    anchor.classList.add('mp-anchor');
    anchor.setAttribute('role', 'button'); anchor.setAttribute('tabindex', '0');
    anchor.setAttribute('aria-label', 'Pick a date');
    var view = null;                                       // first day of the month on show

    function render(){
      // the page-wide data bundle (engine.js keeps its own DATA private)
      var cal = (typeof THIRTY_DATA !== 'undefined' && THIRTY_DATA.calendar) || {};
      var sel = opts.getIso(), t = today();
      var y = view.getFullYear(), m = view.getMonth();
      var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
      var cells = '';
      for(var i = 0; i < first.getDay(); i++) cells += '<span class="mp-cell mp-blank"></span>';
      for(var d = 1; d <= days; d++){
        var iso = y + '-' + pad(m + 1) + '-' + pad(d);
        var off = (cal.holidays && cal.holidays[iso]) || (cal.noClassDays && cal.noClassDays[iso]);
        var out = (cal.rangeStart && iso < cal.rangeStart) || (cal.rangeEnd && iso > cal.rangeEnd);
        var cls = 'mp-cell' + (iso === t ? ' mp-today' : '') + (iso === sel ? ' mp-sel' : '') + (off ? ' mp-off' : '') +
          (new Date(y, m, d).getDay() === 0 ? ' mp-sun' : '');
        cells += out ? '<span class="' + cls + ' mp-out">' + d + '</span>'
          : '<button type="button" class="' + cls + '" data-mp="' + iso + '"' + (off ? ' title="' + String(off).replace(/"/g, '&quot;') + '"' : '') + '>' + d + '</button>';
      }
      pop.innerHTML =
        '<div class="mp-head"><button type="button" class="mp-nav" data-mp-month="-1" aria-label="Previous month">&#8249;</button>' +
        '<b>' + MONTHS[m] + ' ' + y + '</b>' +
        '<button type="button" class="mp-nav" data-mp-month="1" aria-label="Next month">&#8250;</button></div>' +
        '<div class="mp-grid">' + ['S','M','T','W','T','F','S'].map(function(w){ return '<span class="mp-dow">' + w + '</span>'; }).join('') + cells + '</div>' +
        '<div class="mp-foot"><span><i class="mp-key mp-key-off"></i> no classes</span><button type="button" class="mp-today-btn" data-mp="' + t + '">today</button></div>';
    }
    function open(){ var s = parse(opts.getIso()); view = new Date(s.getFullYear(), s.getMonth(), 1); render(); pop.hidden = false; anchor.classList.add('open'); }
    function close(){ pop.hidden = true; anchor.classList.remove('open'); }

    anchor.addEventListener('click', function(){ pop.hidden ? open() : close(); });
    anchor.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pop.hidden ? open() : close(); } });
    pop.addEventListener('click', function(e){
      // Clicks inside never count as "outside" — a month change re-renders the grid, detaching the button that
      // was clicked, which the document-level handler below would otherwise read as a click outside.
      e.stopPropagation();
      var mv = e.target.closest('[data-mp-month]');
      if(mv){ view = new Date(view.getFullYear(), view.getMonth() + Number(mv.getAttribute('data-mp-month')), 1); render(); return; }
      var b = e.target.closest('[data-mp]');
      if(b){ close(); opts.onPick(b.getAttribute('data-mp')); }
    });
    prune();
    live.push({ pop: pop, anchor: anchor, close: close });
    return { open: open, close: close, refresh: function(){ if(!pop.hidden) render(); } };
  }

  // Same quick slide as the dashboard's day switch: from the right going forward, the left going back.
  function slide(el, prevIso, iso){
    if(!el || !prevIso || prevIso === iso) return;
    el.classList.remove('day-in-next', 'day-in-prev');
    void el.offsetWidth;
    el.classList.add(iso > prevIso ? 'day-in-next' : 'day-in-prev');
  }

  window.MonthPick = { attach: attach, slide: slide };
})();

var MonthPick = window.MonthPick;
/* /spectate — no login. Three views over the shared engine (build/engine.js):
   - Day: any cohort's day the way the dashboard's Squads panel shows friends — per start time, one
     line per distinct activity, "who · what · @where · till", where "who" is named by division,
     then group, then branch-qualified group, and entry ranges only when nothing coarser fits.
   - Find a time: the busy heat-strip, best slots, fully-free days for the same cohort.
   - Rooms: every room on campus (all batches), study-rooms style — free/busy now, until when,
     who's next, the day's timeline; search a room to see its whole schedule. */
(function(){
'use strict';
var E = ENGINE;
var esc = E.escapeHtml;
E.applyTheme();

var state = {
  tab: 'day',
  iso: E.todayISO(),
  sel: { idxs: [], ops: [], label: '' },
  durationMin: 60, days: 14, require100: false, heatSel: null, lastSlots: null,
  room: { live: true, iso: E.todayISO(), t: null, q: '', filter: 'free', open: null, sort: 'free-long' },
  course: { q: '', filter: 'all', open: null, limit: 40 }
};
var picker;

/* ================= tabs ================= */
function setTab(tab, fromUser){
  var changed = state.tab !== tab;
  state.tab = tab;
  Array.prototype.forEach.call(document.querySelectorAll('#tabs .tab'), function(b){ b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
  document.getElementById('cohortLayout').hidden = tab === 'rooms' || tab === 'courses';
  document.getElementById('view-day').hidden = tab !== 'day';
  document.getElementById('view-time').hidden = tab !== 'time';
  document.getElementById('view-courses').hidden = tab !== 'courses';
  document.getElementById('view-rooms').hidden = tab !== 'rooms';
  try { history.replaceState(null, '', '#' + tab); } catch(e){}
  renderActive();
  if(fromUser && changed){
    // On a phone the picker sits above the view: fold it to one line so the new view shows right
    // under it (no page scrolling — the folded picker is enough to make the switch visible).
    var phone = window.matchMedia && window.matchMedia('(max-width:880px)').matches;
    if(phone && state.sel.idxs.length) setWhoCollapsed(true);
    var view = document.getElementById('view-' + tab);
    if(view){ view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); }
  }
}
function setWhoCollapsed(on){
  document.getElementById('whoPanel').classList.toggle('collapsed', on);
  document.getElementById('whoToggle').textContent = on ? 'Change' : 'Done';
}
function renderWhoSummary(){
  var idxs = state.sel.idxs;
  document.getElementById('whoSummary').innerHTML = idxs.length
    ? '<b>' + esc(state.sel.label) + '</b> · ' + idxs.length + ' student' + (idxs.length === 1 ? '' : 's')
    : 'nobody picked yet';
}
function renderActive(){
  if(state.tab === 'day') renderDay();
  else if(state.tab === 'time') renderTime();
  else if(state.tab === 'courses') renderCourses();
  else renderRooms();
}

/* ================= Day ================= */
function renderDay(){
  var iso = state.iso;
  document.getElementById('dayDate').innerHTML = esc(E.dateLabel(iso)) + (iso === E.todayISO() ? ' <span class="muted">· today</span>' : '') + ' <span class="mp-caret">&#9662;</span>';
  var box = document.getElementById('dayView');
  MonthPick.slide(box, renderDay.lastIso, iso); renderDay.lastIso = iso;
  var idxs = state.sel.idxs;
  if(!idxs.length){
    box.innerHTML = '<div class="empty-hint">Pick students in “who” — a division, a group, an HS section, a lab batch — and their whole day appears here, laid out like the dashboard’s Squads panel.</div>';
    return;
  }
  var d = E.cohortDay(idxs, iso);
  var html = '<div class="cohort-head"><b>' + esc(state.sel.label) + '</b> · ' + idxs.length + ' student' + (idxs.length === 1 ? '' : 's') + '</div>';
  var c = E.contactsFor(idxs);
  if(c.brs.length && c.brs.length <= 8){
    html += '<div class="contacts">BRs: ' + c.brs.map(function(b){ return E.bshort(b.branch) + '/' + b.group + ' <b>' + esc(b.reps.map(function(r){ return r.name; }).join(', ')) + '</b>'; }).join(' · ') +
      (c.verifiers.length && c.verifiers.length <= 6 ? '<br>schedule checked by ' + c.verifiers.map(function(v){ return '<b>' + esc(v.name) + '</b> (' + E.bshort(v.branch) + (v.group ? '/' + v.group : '') + ')'; }).join(', ') : '') + '</div>';
  }
  d.notes.forEach(function(n){ html += '<div class="day-note">' + esc(n) + '</div>'; });
  html += '<div class="together"><b>' + (idxs.length === 1 ? 'Free' : 'Everyone free') + '</b> ' +
    (d.together.length ? d.together.map(function(w){ return E.toHHMM(w[0]) + ' – ' + E.toHHMM(w[1]); }).join(' · ') : 'no common gap of 30+ min between 8 AM and 9 PM') + '</div>';
  if(!d.timeline.length && !d.untimed.length) html += '<div class="empty-hint">Nothing scheduled.</div>';
  d.timeline.forEach(function(slot){
    html += '<div class="slot"><div class="slot-time">' + E.toHHMM(slot.sMin) + '</div><div class="slot-rows">';
    slot.rows.forEach(function(r){ html += rowHtml(r, idxs.length > 1); });
    if(slot.free.length && slot.free.length < idxs.length){
      html += '<div class="free-line">free: ' + esc(slot.freeLabel.join(' + ')) + ' <span>(' + slot.free.length + ')</span></div>';
    }
    html += '</div></div>';
  });
  if(d.untimed.length){
    html += '<div class="slot"><div class="slot-time">time tbc</div><div class="slot-rows">';
    d.untimed.forEach(function(r){ html += rowHtml(r, idxs.length > 1); });
    html += '</div></div>';
  }
  box.innerHTML = html;
}
// A line everyone in the selection shares just says "all" (quietly) — the who-label is there to
// point out the lines that DIFFER between the students picked.
// A room name may wrap between words, never inside one ("SRC-005" stays whole; the browser would
// otherwise break it at the hyphen), and the "@" stays glued to the room.
function venueHtml(v){
  return '@\u00a0' + esc(v).split(' ').map(function(w){ return '<span class="nw">' + w + '</span>'; }).join(' ');
}
function whoHtml(label){
  var t = label.join(' + ');
  return t === 'everyone selected' ? '<span class="row-who all">all</span>' : '<span class="row-who">' + esc(t) + '</span>';
}
function rowHtml(r, showWho){
  var it = r.item;
  return '<div class="row"><div class="row-main">' +
    (showWho ? whoHtml(r.label) : '') +
    '<span class="row-what" style="color:' + it.color + '">' + esc(it.title) + '</span>' +
    (it.code && it.code !== it.title ? '<span class="row-code">' + esc(it.code) + '</span>' : '') +
    (it.source === 'overlay' ? '<span class="row-badge live">live update</span>' : '') +
    (it.venue ? '<span class="row-where link" data-room="' + esc(it.venue) + '">' + venueHtml(it.venue) + '</span>' : '') +
    (it.eMin != null ? '<span class="row-till">till ' + E.toHHMM(it.eMin) + '</span>' : (it.rawTime ? '<span class="row-till">' + esc(it.rawTime) + '</span>' : '')) +
    (it.venueMovedFrom ? '<span class="row-moved">moved from ' + esc(it.venueMovedFrom) + '</span>' : '') +
    E.seatListHtml(r, esc) + '</div></div>';
}

/* ================= Find a time ================= */
var HOUR_START = E.HOUR_START, HOUR_END = E.HOUR_END;
function isoRange(){
  var out = [];
  for(var i=0;i<state.days;i++) out.push(E.addDaysISO(E.todayISO(), i));
  return out;
}
function mealAt(iso, h){ return E.mealTagForHour(iso, h); }
function busyCount(students, iso, ws, we){
  var n = 0;
  students.forEach(function(s){ if(E.overlaps(E.busyIntervals(s, iso), ws, we)) n++; });
  return n;
}
function renderTime(){
  var idxs = state.sel.idxs;
  var strip = document.getElementById('heatStrip'), axis = document.getElementById('heatAxis');
  if(!idxs.length){
    strip.innerHTML = '<div class="empty-hint">Pick students in “who” to light this up.</div>';
    axis.innerHTML = ''; document.getElementById('heatDetail').innerHTML = '';
    document.getElementById('slotResults').innerHTML = ''; document.getElementById('bestDays').innerHTML = '';
    return;
  }
  var students = idxs.map(function(i){ return E.ROSTER[i]; });
  var isoList = isoRange();
  var labels = [];
  for(var h=HOUR_START; h<HOUR_END; h++) labels.push('<span class="heat-axis-cell">' + (h > 12 ? h - 12 : h) + '</span>');
  axis.innerHTML = '<div class="heat-row"><span class="heat-row-label"></span><span class="heat-row-cells">' + labels.join('') + '</span></div>';
  strip.innerHTML = isoList.map(function(iso){
    var cells = [];
    for(var h=HOUR_START; h<HOUR_END; h++){
      var pct = students.length ? busyCount(students, iso, h*60, h*60+60) / students.length : 0;
      var lvl = pct === 0 ? 0 : pct < 0.25 ? 1 : pct < 0.5 ? 2 : pct < 0.75 ? 3 : 4;
      var meal = mealAt(iso, h);
      var sel = state.heatSel && state.heatSel.iso === iso && state.heatSel.hour === h;
      cells.push('<span class="heat-cell h' + lvl + (meal ? ' meal' : '') + (sel ? ' sel' : '') + '" data-iso="' + iso + '" data-hour="' + h + '" title="' +
        E.dateLabel(iso) + ' ' + E.toHHMM(h*60) + ' · ' + Math.round(pct*100) + '% busy' + (meal ? ' · ' + meal : '') + '"></span>');
    }
    return '<div class="heat-row"><span class="heat-row-label">' + E.dateLabel(iso) + '</span><span class="heat-row-cells">' + cells.join('') + '</span></div>';
  }).join('');
  renderHeatDetail(students);
  renderSlots(students, isoList);
  renderBestDays(students, isoList);
}
function renderHeatDetail(students){
  var el = document.getElementById('heatDetail');
  if(!state.heatSel){ el.innerHTML = ''; return; }
  var iso = state.heatSel.iso, ws = state.heatSel.hour*60, we = ws + 60;
  var busy = busyCount(students, iso, ws, we), free = students.length - busy;
  var pct = students.length ? Math.round(free/students.length*100) : 0;
  var freeRooms = E.ALL_VENUES.filter(function(v){ var st = E.venueStatus(v.key, iso, ws); return st.free && (st.until == null || st.until >= we); });
  el.innerHTML = '<b>' + esc(E.dateLabel(iso)) + ', ' + E.toHHMM(ws) + ' – ' + E.toHHMM(we) + '</b><br>' +
    '<span class="pct pct-' + (pct >= 90 ? 'hi' : pct >= 60 ? 'mid' : 'lo') + '" style="margin-left:0">' + free + '/' + students.length + ' free · ' + pct + '%</span> ' +
    (mealAt(iso, state.heatSel.hour) ? '<span class="muted">· ' + mealAt(iso, state.heatSel.hour) + ' hour</span>' : '') + '<br>' +
    freeRooms.length + ' rooms free the whole hour: ' + freeRooms.slice(0, 8).map(function(v){ return '<span class="row-where link" style="margin-left:0;margin-right:8px;white-space:normal" data-room-at="' + esc(v.name) + '">' + esc(v.name) + '</span>'; }).join(' ') +
    (freeRooms.length > 8 ? '<a href="#rooms" class="muted" data-rooms-at="1">+' + (freeRooms.length - 8) + ' more →</a>' : '');
}
function renderSlots(students, isoList){
  var el = document.getElementById('slotResults');
  // 8 AM – 9 PM, and among equally-free slots prefer ones that don't eat into a mess meal.
  var results = E.findSlots(students, isoList, state.durationMin, 8*60, 21*60, 15);
  var mealHit = function(r){ return E.mealWindows(r.iso).some(function(w){ return Math.max(w.s, r.ws) < Math.min(w.e, r.we); }) ? 1 : 0; };
  results.forEach(function(r){ r.meal = mealHit(r); });
  results.sort(function(a, b){ return (b.pct - a.pct) || (a.meal - b.meal) || (a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : a.ws - b.ws); });
  if(state.require100) results = results.filter(function(r){ return r.free === r.total; });
  var out = E.diversifySlots(results, 10, 2);
  state.lastSlots = out;
  if(!out.length){ el.innerHTML = '<div class="empty-hint">No slot found — try a shorter duration or a longer look-ahead.</div>'; return; }
  el.innerHTML = out.map(function(s){
    var pct = Math.round(s.pct*100);
    return '<div class="slot-row"><span class="slot-date">' + E.dateLabel(s.iso) + '</span><span class="time-label">' + E.toHHMM(s.ws) + ' – ' + E.toHHMM(s.we) + '</span>' +
      '<span class="pct pct-' + (pct >= 90 ? 'hi' : pct >= 60 ? 'mid' : 'lo') + '">' + s.free + '/' + s.total + ' · ' + pct + '%</span></div>';
  }).join('');
}
function renderBestDays(students, isoList){
  var el = document.getElementById('bestDays');
  var cal = E.DATA.calendar;
  var days = isoList.filter(function(iso){ return !students.some(function(s){ return E.busyIntervals(s, iso).length; }); });
  if(!days.length){ el.innerHTML = '<div class="empty-hint">No fully free day for this selection in range.</div>'; return; }
  el.innerHTML = days.map(function(iso){
    var label = (cal.holidays && cal.holidays[iso]) || (cal.noClassDays && cal.noClassDays[iso]) || 'nothing scheduled';
    return '<div class="slot-row"><span class="slot-date">' + E.dateLabel(iso) + '</span><span class="muted">' + esc(label) + '</span></div>';
  }).join('');
}

/* ================= Rooms ================= */
function roomTime(){
  if(state.room.live){ state.room.iso = E.todayISO(); state.room.t = E.nowMinutes(); }
  return { iso: state.room.iso, t: state.room.t };
}
function syncRoomInputs(){
  var at = roomTime();
  document.getElementById('roomDate').value = at.iso;
  var sel = document.getElementById('roomTime');
  var rounded = Math.floor(at.t / 30) * 30;
  if(!sel.querySelector('option[value="' + rounded + '"]')) rounded = 480;
  sel.value = String(state.room.live ? rounded : at.t);
  document.getElementById('roomNowBtn').classList.toggle('btn-primary', state.room.live);
}
// Free/busy ordering, either way round. "Until" for a free room = when it next gets booked (end of
// day if never); for a busy room = when it frees up.
function roomComparator(mode){
  function freeUntil(st){ return st.until == null ? 9999 : st.until; }
  var byName = function(a, b){ return a.v.name.localeCompare(b.v.name, 'en', { numeric: true }); };
  if(mode === 'name') return byName;
  var freeFirst = mode === 'free-long' || mode === 'free-short';
  return function(a, b){
    if(a.st.free !== b.st.free) return (a.st.free ? -1 : 1) * (freeFirst ? 1 : -1);
    var d;
    if(a.st.free) d = mode === 'free-short' ? freeUntil(a.st) - freeUntil(b.st) : freeUntil(b.st) - freeUntil(a.st);
    else d = mode === 'busy-long' ? b.st.until - a.st.until : a.st.until - b.st.until;
    return d || byName(a, b);
  };
}
function describeStatus(st, t){
  if(st.free){
    if(!st.next) return { pill: 'free', line: 'Free for the rest of the day' };
    var nb = st.next.bookings[0];
    return { pill: 'free', line: 'Free till <b>' + E.toHHMM(st.until) + '</b> · then ' + esc(nb.code) + ' <span class="muted">(' + esc(nb.who) + ')</span>' };
  }
  var cur = st.current[0];
  var rest = st.next ? ' · free ' + E.toHHMM(st.until) + '–' + E.toHHMM(st.next.s) : ' · free after';
  return { pill: 'busy', line: '<b>' + esc(cur.code) + '</b> ' + esc(cur.title !== cur.code ? cur.title : '') + ' <span class="muted">(' + esc(cur.who) + ')</span><br>till <b>' + E.toHHMM(st.until) + '</b>' + (st.next ? rest : '') };
}
function renderRooms(){
  var at = roomTime();
  syncRoomInputs();
  var q = state.room.q.trim().toLowerCase();
  var rows = E.ALL_VENUES.map(function(v){ return { v: v, st: E.venueStatus(v.key, at.iso, at.t) }; });
  var freeCount = rows.filter(function(r){ return r.st.free; }).length;
  var list = rows.filter(function(r){
    if(q) return (r.v.name + ' ' + r.v.desc + ' ' + r.v.key).toLowerCase().indexOf(q) !== -1;
    return state.room.filter === 'all' || r.st.free;
  });
  list.sort(roomComparator(state.room.sort));
  if(q && list.length === 1) state.room.open = list[0].v.key;
  document.getElementById('roomsSummary').innerHTML = '<b>' + freeCount + '</b> of ' + rows.length + ' rooms free · ' +
    esc(E.dateLabel(at.iso)) + ', ' + E.toHHMM(at.t) + (state.room.live ? ' (now)' : '') + (q ? ' · ' + list.length + ' match' + (list.length === 1 ? '' : 'es') : '');
  var ticks = '<div class="tl-ticks"><span>8 AM</span><span>11</span><span>2 PM</span><span>5</span><span>9 PM</span></div>';
  document.getElementById('roomGrid').innerHTML = list.length ? list.map(function(r){
    var d = describeStatus(r.st, at.t);
    var open = state.room.open === r.v.key;
    var html = '<div class="room-card' + (open ? ' expanded' : '') + '" data-key="' + r.v.key + '">' +
      '<div class="room-top"><span class="room-name">' + esc(r.v.name) + '</span><span class="pill ' + d.pill + '">' + d.pill + '</span></div>' +
      (r.v.desc ? '<div class="room-desc">' + esc(r.v.desc) + '</div>' : '') +
      '<div class="room-line">' + d.line + '</div>' +
      E.timelineBar(r.st.blocks, { at: at.t, from: 480, to: 1260, blockClass: function(b){ return b.bookings.every(function(x){ return x.batch === 'other'; }) ? 'other' : ''; } }) + ticks;
    if(open) html += '<div class="room-detail">' + roomDetail(r.v, at) + '</div>';
    return html + '</div>';
  }).join('') : '<div class="empty-hint">' + (q ? 'No room matches “' + esc(state.room.q) + '”.' : 'Every room is booked at this time.') + '</div>';
  renderLeaderboard();
}
function roomDetail(v, at){
  var bookings = E.venueOccupancy(at.iso)[v.key] || [];
  var html = '<div class="eyebrow">' + esc(E.dateLabel(at.iso)) + '</div>';
  html += bookings.length ? bookings.map(function(b){
    return '<div class="room-book' + (at.iso === E.todayISO() && b.e <= E.nowMinutes() ? ' past' : '') + '"><span class="t">' + E.toHHMM(b.s) + ' – ' + E.toHHMM(b.e) + '</span>' +
      '<span><b>' + esc(b.code) + '</b> ' + esc(b.title !== b.code ? b.title : '') + ' <span class="muted">· ' + esc(b.who) + '</span>' + (b.movedFrom ? ' <span class="muted">(moved here from ' + esc(b.movedFrom) + ')</span>' : '') + '</span></div>';
  }).join('') : '<div class="empty-hint">Nothing booked this day.</div>';
  html += '<div class="room-week">';
  for(var i=1;i<=6;i++){
    var iso = E.addDaysISO(at.iso, i);
    html += '<div><div class="room-week-day">' + esc(E.dateLabel(iso)) + '</div>' + E.timelineBar(E.venueBlocks(v.key, iso), { mini: true, from: 480, to: 1260 }) + '</div>';
  }
  return html + '</div>';
}
function renderLeaderboard(){
  var el = document.getElementById('leaderboard');
  if(!el.closest('details').open) return;
  var isoList = [];
  for(var i=0;i<7;i++) isoList.push(E.addDaysISO(E.todayISO(), i));
  var board = E.venueLoadLeaderboard(isoList).slice(0, 10);
  var max = board.length ? board[0].minutes : 1;
  el.innerHTML = board.map(function(b){
    return '<div class="lb-row"><span class="lb-name">' + esc(b.venue.name) + '</span><span class="lb-track"><span class="lb-bar" style="width:' + Math.max(4, Math.round(b.minutes/max*100)) + '%"></span></span><span class="lb-hrs">' + (b.minutes/60).toFixed(1) + 'h</span></div>';
  }).join('');
}
function openRoomsAt(name, iso, t){
  state.room.live = false; state.room.iso = iso; state.room.t = t;
  state.room.q = name || ''; document.getElementById('roomSearch').value = state.room.q;
  state.room.open = name ? E.venueKey(name) : null;
  setTab('rooms');
}

/* ================= Courses ================= */
// "Next" for every course, sorted soonest-first — courses meeting right now on top. Computed once
// per render; the engine caches each date's per-student days, so this stays quick.
function courseRows(){
  var today = E.todayISO(), now = E.nowMinutes();
  return E.COURSES.map(function(c){
    var nx = E.nextCourseSession(c.code, today, now, 14);
    var key = nx ? (nx.ongoing ? -1 : (E.isoToDate(nx.iso) - E.isoToDate(today)) / 864e5 * 1440 + nx.session.s) : 1e9;
    return { c: c, next: nx, key: key };
  }).sort(function(a, b){ return a.key - b.key || (a.c.code < b.c.code ? -1 : 1); });
}
function relDay(iso){
  var d = Math.round((E.isoToDate(iso) - E.isoToDate(E.todayISO())) / 864e5);
  return d === 0 ? 'today' : d === 1 ? 'tomorrow' : E.dateLabel(iso);
}
function renderCourses(){
  var cs = state.course;
  var q = cs.q.trim().toLowerCase();
  var rows = courseRows().filter(function(r){
    var c = r.c;
    if(cs.filter === 'fresher' && !c.fresher) return false;
    if(cs.filter === 'other' && !c.other) return false;
    if(!q) return true;
    return (c.code + ' ' + (c.title || '') + ' ' + (c.instructor || '')).toLowerCase().indexOf(q) !== -1;
  });
  if(q && rows.length === 1) cs.open = rows[0].c.code;
  var ongoing = rows.filter(function(r){ return r.next && r.next.ongoing; }).length;
  document.getElementById('coursesSummary').innerHTML = '<b>' + rows.length + '</b> course' + (rows.length === 1 ? '' : 's') +
    (ongoing ? ' · <b>' + ongoing + '</b> in session right now' : '');
  var shown = rows.slice(0, cs.limit);
  document.getElementById('courseMore').hidden = rows.length <= cs.limit;
  document.getElementById('courseList').innerHTML = shown.length ? shown.map(courseCardHtml).join('') :
    '<div class="empty-hint">No course matches “' + esc(cs.q) + '”.</div>';
}
function courseCardHtml(r){
  var c = r.c, nx = r.next, open = state.course.open === c.code;
  var tag = c.fresher && c.other ? '<span class="tag-batch fresher">2026 + others</span>' : c.fresher ? '<span class="tag-batch fresher">2026 batch</span>' : '<span class="tag-batch">other batches</span>';
  var next = '';
  if(nx){
    var ss = nx.session;
    next = '<div class="course-next' + (nx.ongoing ? ' now' : '') + '">' + (nx.ongoing ? '<b>On now</b> till ' + E.toHHMM(ss.e) : 'Next <b>' + esc(relDay(nx.iso)) + ' ' + E.toHHMM(ss.s) + '</b>') +
      (ss.venue ? ' @ ' + esc(ss.venue) : '') + (ss.label ? ' <span class="muted">· ' + esc(ss.label) + '</span>' : '') + '</div>';
  } else next = '<div class="course-next muted">No session in the next two weeks' + (c.floated ? '' : ' — not floated') + '</div>';
  var meta = [c.instructor, c.students ? c.students + ' students' : null].filter(Boolean).join(' · ');
  var html = '<div class="course-card' + (open ? ' expanded' : '') + '" data-course="' + c.code + '">' +
    '<div class="course-top"><span class="course-code">' + esc(c.code) + '</span>' + tag + '</div>' +
    (c.title ? '<div class="course-title">' + esc(c.title) + '</div>' : '') +
    (meta ? '<div class="course-meta">' + esc(meta) + '</div>' : '') + next;
  if(open) html += courseDetailHtml(c);
  return html + '</div>';
}
function courseDetailHtml(c){
  var pattern = E.courseWeekPattern(c.code);
  var html = '<div class="course-detail">';
  if(pattern.length){
    html += '<div class="eyebrow">usual week</div><div class="course-pattern" style="margin:0 0 10px;">' + pattern.map(function(p){
      return '<span>' + p.wd.slice(0, 3) + ' ' + E.toHHMM(p.s) + (p.kind ? ' ' + p.kind : '') + (p.venues.length ? ' · ' + esc(p.venues.slice(0, 3).join(', ')) + (p.venues.length > 3 ? ' +' + (p.venues.length - 3) : '') : '') + '</span>';
    }).join('') + '</div>';
  }
  html += '<div class="eyebrow">next 7 days</div>';
  var any = false;
  for(var d=0; d<7; d++){
    var iso = E.addDaysISO(E.todayISO(), d);
    var list = E.courseSessions(c.code, iso);
    if(!list.length) continue;
    any = true;
    html += '<div class="course-day"><div class="course-day-head">' + esc(E.dateLabel(iso)) + (d === 0 ? ' · today' : '') + '</div>' + list.map(function(ss){
      var badge = ss.source === 'override' ? '<span class="row-badge override">one-off</span>' : ss.source === 'overlay' ? '<span class="row-badge live">live update</span>' : '';
      var title = ss.title && ss.title !== c.title ? esc(ss.title) + ' ' : '';
      return '<div class="course-sess"><span class="t">' + E.toHHMM(ss.s) + ' – ' + E.toHHMM(ss.e) + '</span><span>' + title +
        (ss.venue ? '<span class="row-where link" style="margin-left:0" data-room="' + esc(ss.venue.split(',')[0]) + '" data-iso="' + iso + '" data-t="' + ss.s + '">@ ' + esc(ss.venue) + '</span>' : '') +
        ' <span class="muted">· ' + esc(ss.label || '') + '</span>' + badge +
        (ss.movedFrom ? ' <span class="muted">(moved from ' + esc(ss.movedFrom) + ')</span>' : '') +
        (ss.note ? ' <span class="muted">“' + esc(ss.note) + '”</span>' : '') + '</span></div>';
    }).join('') + '</div>';
  }
  if(!any) html += '<div class="empty-hint">No sessions in the next 7 days.</div>';
  var takers = c.fresher ? E.courseTakers(c.code) : [];
  html += '<div class="course-actions">' +
    (takers.length ? '<button class="btn btn-sm" data-course-day="' + c.code + '">See their day → (' + takers.length + ' students)</button>' : '') +
    '<button class="btn btn-sm" data-course-close="1">Close</button></div>';
  return html + '</div>';
}
function openCourseCohort(code){
  var takers = E.courseTakers(code);
  var id = 'course:' + code;
  E.UNIT_BY_ID[id] = { id: id, idxs: takers, mask: E.maskOf(takers), size: takers.length, label: code + ' students' };
  // Land on the day it next meets, not an empty Sunday.
  var nx = E.nextCourseSession(code, E.todayISO(), 0, 14);
  state.iso = nx ? nx.iso : E.todayISO();
  picker.set([{ op: 'add', id: id }]);
  setTab('day');
}

/* ================= init ================= */
function init(){
  E.mountThemeSwitcher(document.getElementById('themeSwitch'));
  picker = PICKER.mount(document.getElementById('picker'), {
    query: true,   // the set-query builder (∪ ∩ − ¬, brackets)
    onChange: function(sel){ state.sel = sel; state.heatSel = null; renderWhoSummary(); renderActive(); }
  });
  var opts = [];
  for(var m=7*60; m<=22*60; m+=30) opts.push('<option value="' + m + '">' + E.toHHMM(m) + '</option>');
  document.getElementById('roomTime').innerHTML = opts.join('');

  document.getElementById('tabs').addEventListener('click', function(e){
    var b = e.target.closest('.tab'); if(b) setTab(b.getAttribute('data-tab'), true);
  });
  document.getElementById('whoToggle').addEventListener('click', function(){
    setWhoCollapsed(!document.getElementById('whoPanel').classList.contains('collapsed'));
  });
  renderWhoSummary();
  setWhoCollapsed(false); // starts open — so the button reads "Done", not "Change".
  // Tap the date for a month picker (build/monthpick.js).
  MonthPick.attach({ anchor: document.getElementById('dayDate'), getIso: function(){ return state.iso; },
    onPick: function(iso){ state.iso = iso; renderDay(); } });
  document.getElementById('view-day').addEventListener('click', function(e){
    var nav = e.target.closest('[data-day]');
    if(nav){
      var v = nav.getAttribute('data-day');
      state.iso = v === 'today' ? E.todayISO() : E.addDaysISO(state.iso, +v);
      renderDay(); return;
    }
    var room = e.target.closest('[data-room]');
    if(room){
      var item = room.getAttribute('data-room');
      var now = state.iso === E.todayISO() ? E.nowMinutes() : 600;
      openRoomsAt(E.venueNameFor(item), state.iso, now);
    }
  });
  document.getElementById('view-time').addEventListener('click', function(e){
    var cell = e.target.closest('.heat-cell[data-iso]');
    if(cell){ state.heatSel = { iso: cell.getAttribute('data-iso'), hour: +cell.getAttribute('data-hour') }; renderTime(); return; }
    var r = e.target.closest('[data-room-at]');
    if(r && state.heatSel){ openRoomsAt(r.getAttribute('data-room-at'), state.heatSel.iso, state.heatSel.hour*60); return; }
    var more = e.target.closest('[data-rooms-at]');
    if(more && state.heatSel){ e.preventDefault(); openRoomsAt('', state.heatSel.iso, state.heatSel.hour*60); }
  });
  document.getElementById('durationInput').addEventListener('change', function(e){ state.durationMin = Math.max(15, +e.target.value || 60); renderTime(); });
  document.getElementById('daysInput').addEventListener('change', function(e){ state.days = Math.max(1, Math.min(60, +e.target.value || 14)); renderTime(); });
  document.getElementById('require100Input').addEventListener('change', function(e){ state.require100 = e.target.checked; renderTime(); });
  document.getElementById('copySummaryBtn').addEventListener('click', function(){
    var s = state.lastSlots && state.lastSlots[0];
    if(!s) return;
    var text = '📅 Proposed: ' + E.dateLabel(s.iso) + ', ' + E.toHHMM(s.ws) + '–' + E.toHHMM(s.we) + ' — ' + s.free + '/' + s.total + ' (' + Math.round(s.pct*100) + '%) of ' + state.sel.label + ' free.';
    var alt = state.lastSlots[1];
    if(alt) text += ' Alt: ' + E.dateLabel(alt.iso) + ' ' + E.toHHMM(alt.ws) + '–' + E.toHHMM(alt.we) + ', ' + Math.round(alt.pct*100) + '% free.';
    try { navigator.clipboard.writeText(text); } catch(err){}
    var hint = document.getElementById('copyHint'); hint.textContent = text; hint.style.display = 'block';
  });

  document.getElementById('courseSearch').addEventListener('input', function(e){ state.course.q = e.target.value; state.course.limit = 40; if(!e.target.value) state.course.open = null; renderCourses(); });
  document.getElementById('courseFilter').addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    state.course.filter = b.getAttribute('data-f'); state.course.limit = 40;
    Array.prototype.forEach.call(this.querySelectorAll('button'), function(x){ x.classList.toggle('on', x === b); });
    renderCourses();
  });
  document.getElementById('courseMore').addEventListener('click', function(){ state.course.limit += 60; renderCourses(); });
  document.getElementById('courseList').addEventListener('click', function(e){
    var day = e.target.closest('[data-course-day]');
    if(day){ openCourseCohort(day.getAttribute('data-course-day')); return; }
    var room = e.target.closest('[data-room]');
    if(room){ openRoomsAt(E.venueNameFor(room.getAttribute('data-room')), room.getAttribute('data-iso'), +room.getAttribute('data-t')); return; }
    if(e.target.closest('[data-course-close]')){ state.course.open = null; renderCourses(); return; }
    var card = e.target.closest('.course-card');
    if(!card || card.classList.contains('expanded')) return;
    state.course.open = card.getAttribute('data-course');
    renderCourses();
    var el = document.querySelector('.course-card.expanded');
    if(el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  document.getElementById('roomSearch').addEventListener('input', function(e){ state.room.q = e.target.value; if(!e.target.value) state.room.open = null; renderRooms(); });
  document.getElementById('roomFilter').addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    state.room.filter = b.getAttribute('data-f');
    Array.prototype.forEach.call(this.querySelectorAll('button'), function(x){ x.classList.toggle('on', x === b); });
    renderRooms();
  });
  document.getElementById('roomSort').addEventListener('change', function(e){
    state.room.sort = e.target.value;
    // Busy-first is pointless while only free rooms are listed.
    if(/^busy/.test(state.room.sort) && state.room.filter === 'free'){
      state.room.filter = 'all';
      Array.prototype.forEach.call(document.querySelectorAll('#roomFilter button'), function(x){ x.classList.toggle('on', x.getAttribute('data-f') === 'all'); });
    }
    renderRooms();
  });
  document.getElementById('roomNowBtn').addEventListener('click', function(){ state.room.live = true; renderRooms(); });
  document.getElementById('roomDate').addEventListener('change', function(e){ if(e.target.value){ state.room.live = false; state.room.iso = e.target.value; if(state.room.t == null) state.room.t = 600; renderRooms(); } });
  document.getElementById('roomTime').addEventListener('change', function(e){ state.room.live = false; state.room.t = +e.target.value; renderRooms(); });
  document.getElementById('roomGrid').addEventListener('click', function(e){
    var card = e.target.closest('.room-card'); if(!card) return;
    var k = card.getAttribute('data-key');
    state.room.open = state.room.open === k ? null : k;
    renderRooms();
  });
  document.querySelector('details.lb').addEventListener('toggle', renderLeaderboard);
  setInterval(function(){ if(state.tab === 'rooms' && state.room.live) renderRooms(); }, 60000);

  var initial = (location.hash || '').replace('#', '');
  setTab(['day', 'time', 'courses', 'rooms'].indexOf(initial) !== -1 ? initial : 'day');
}

// Test hook for build/verify_all.js (Node, no DOM): the engine plus the names the older spectate
// tests use. venueOccupancyForDate's bookings also carry `subject` (= code) for those tests.
window.__spectate = {
  ENGINE: E, DATA: E.DATA, ALL_VENUES: E.ALL_VENUES, venueKey: E.venueKey, HOUR_START: E.HOUR_START, HOUR_END: E.HOUR_END,
  busyIntervalsForStudent: E.busyIntervals, findSlots: E.findSlots, diversifySlots: E.diversifySlots,
  freeVenuesAt: E.freeVenuesAt, mealTagForHour: E.mealTagForHour, venueLoadLeaderboard: E.venueLoadLeaderboard,
  busyVenuesAt: function(iso, ws, we){
    return E.busyVenuesAt(iso, ws, we).map(function(b){ return { venue: b.venue, occupants: b.occupants.map(function(o){ return Object.assign({ subject: o.code }, o); }) }; });
  },
  venueOccupancyForDate: function(iso){
    var occ = E.venueOccupancy(iso), out = {};
    Object.keys(occ).forEach(function(k){ out[k] = occ[k].map(function(o){ return Object.assign({ subject: o.code }, o); }); });
    return out;
  }
};

// Live BR corrections (build/live_overlay_bridge.js) — same re-render as the dashboard does.
document.addEventListener('thirty:overlay', function(){
  E.setOverlay(window.__liveOverlay || []);
  renderActive();
});
document.addEventListener('DOMContentLoaded', init);
// ready: let the boot splash (build/splash.html) go — runs after init, listeners fire in registration order
document.addEventListener('DOMContentLoaded', function(){ if(typeof window !== 'undefined' && window.__bootDone) window.__bootDone(); });
})();

},
br: function(document, window, history, location, ENGINE, MODS){
'use strict';
/* Cohort picker shared by /spectate and /br (spliced in after build/engine.js). Nothing to type:
   every choice is a chip built from the data itself — divisions, groups, branches, branch-qualified
   groups (only for the group labels two branches share), the finest entry ranges the timetable
   actually uses, and "kinds" (HS/IKS sections, NSO, NSS, Life Skills slots, lab batches). A mode
   switch decides what a tap does — Add (∪), Narrow (∩), Remove (−) — so "CSE ∩ HS110" or
   "D1 − G2" are two taps, and the widen/narrow rows jump to the selection's supersets/subsets.
   Exposes PICKER.mount(el, opts). */
var PICKER = (function(){
'use strict';
var E = ENGINE;
var esc = E.escapeHtml;

function mount(el, opts){
  opts = opts || {};
  var universe = opts.universe || null;         // idxs a BR is limited to (their branch), or null
  var uniMask = universe ? E.maskOf(universe) : null;
  var state = { ops: (opts.initial || []).slice(), mode: 'add', past: [], q: [], qCur: 0, qSearch: '' };   // qCur: cursor position in the query (0 = before the first piece)   // q: the set query being built (opts.query)
  var openSections = { div: true, grp: true };
  // Advanced mode (opts.query): the set-query builder instead of the chip sections; off by default, remembered per device
  try { state.adv = !!opts.query && localStorage.getItem('thirtyatrpr_picker_adv') === '1'; } catch(e){ state.adv = false; }

  function partOf(u){ return uniMask ? E.intersect(u.idxs, uniMask) : u.idxs; }
  function visible(u){ return partOf(u).length > 0; }
  function selection(){ return E.evalSelection(state.ops, universe); }
  function label(idxs){
    if(!idxs.length) return 'nobody yet';
    if(state.ops.length === 1 && state.ops[0].op === 'expr'){
      var solved = E.describe(idxs, universe).join(' + ');
      var raw = E.queryText(state.ops[0].tokens);
      return solved && solved !== raw ? raw + ' (= ' + solved + ')' : raw;
    }
    return E.describe(idxs, universe).join(' + ');
  }

  /* ---- set query builder (opts.query): built only with buttons; the search box just finds a set to add ---- */
  // everything works at the cursor (state.qCur), so a "(" can go in front of what is already there and a ")" after it
  function qBefore(){ return state.q[state.qCur - 1]; }
  function qAfter(){ return state.q[state.qCur]; }
  function isOperand(t){ return !!t && (t.t === 'set' || t.t === ')'); }
  function startsOperand(t){ return !!t && (t.t === 'set' || t.t === '(' || t.t === 'not'); }
  function qOpenParens(){ var n = 0; state.q.forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qOpenBeforeCursor(){ var n = 0; state.q.slice(0, state.qCur).forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qEndsOperand(){ return isOperand(qBefore()); }
  function qPut(list){ state.q.splice.apply(state.q, [state.qCur, 0].concat(list)); state.qCur += list.length; }
  // a set (or a "(" / "¬") placed next to another operand gets joined with ∪ on that side — visible, ⌫ removes it
  function qInsertOperandStart(tk, closesItself){
    var list = [];
    if(qEndsOperand()) list.push({ t: 'op', v: '∪' });
    list.push(tk);
    qPut(list);
    if(closesItself && startsOperand(qAfter())){ state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
  }
  function qInsertSet(id){ qInsertOperandStart({ t: 'set', id: id }, true); }
  // the selection follows the query by itself: whenever it is complete and valid it becomes the selection (cleared query -> nobody)
  function qChanged(){
    var r = E.queryEval(state.q, universe);
    if(!state.q.length){ if(state.ops.length){ state.ops = []; changed(); return; } render(); return; }
    if(!r.error && qOpenParens() === 0){ state.ops = [{ op: 'expr', tokens: state.q.slice() }]; changed(); return; }
    render();
  }
  function qSuggest(){
    var term = state.qSearch.trim().toLowerCase();
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    var list = term
      ? pool.filter(function(u){ return (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(term) !== -1; }).slice(0, 24)
      : pool.filter(function(u){ return u.level === 'all' || u.level === 'division' || u.level === 'group' || u.level === 'branch'; });
    if(!list.length) return '<span class="muted">no set matches “' + esc(state.qSearch) + '”</span>';
    return list.map(function(u){ return '<button class="chip" data-qset="' + u.id + '">' + esc(u.label) + ' <span class="n">' + partOf(u).length + '</span></button>'; }).join('');
  }
  function qWords(tokens){
    return tokens.map(function(t){
      if(t.t === 'set'){ var u = E.UNIT_BY_ID[t.id]; return '<b>' + esc(u ? u.label : '?') + '</b>'; }
      if(t.t === 'op') return t.v === '∪' ? ' or ' : t.v === '∩' ? ' and also in ' : ' but not in ';
      if(t.t === 'not') return universe ? 'everyone in your branch except ' : 'everyone except ';
      return t.t === '(' ? '(' : ')';
    }).join('');
  }
  function queryHtml(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe), ends = isOperand(effectiveQ[effectiveQ.length - 1]), open = qOpenParens();
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;
    // the set search lives inside the equation, at the cursor: type a name right where the set will go
    var w = state.qSearch ? (state.qSearch.length + 0.5) + 'ch' : '2px';
    var caret = '<input class="pq-search pq-inline" type="text" value="' + esc(state.qSearch) + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:' + w + ';">';
    var expr = state.q.length
      ? (state.qCur === 0 ? caret : '<button class="pq-start" data-qat="0" title="put the cursor at the start"></button>') +
        state.q.map(function(t, i){
          var inner = t.t === 'set' ? esc((E.UNIT_BY_ID[t.id] || {}).label || '?') : (t.t === 'op' ? t.v : t.t === 'not' ? '¬' : t.t);
          return '<button class="' + (t.t === 'set' ? 'pq-tok' : 'pq-sym') + '" data-qidx="' + i + '" title="tap left or right side to place cursor">' + inner + '</button>' + (state.qCur === i + 1 ? caret : '');
        }).join('')
      : caret;
    var btn = function(attr, label, on, title){ return '<button class="btn btn-sm pq-b" ' + attr + (on ? '' : ' disabled') + ' title="' + title + '">' + label + '</button>'; };
    // unfinished is not wrong: while a set or a ")" is still to come, prompt the next step instead of flagging an error
    var pending = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
    var solved = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
    var isComplex = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
    var solvedHtml = isComplex && !r.error && !pending ? ' · solves to <b>' + esc(solved) + '</b>' : '';
    var result = !effectiveQ.length ? '' : pending
      ? '<div class="pq-result">next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below') + '</div>'
      : r.error
      ? '<div class="pq-result pq-err">' + esc(r.error) + '</div>'
      : '<div class="pq-result"><b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComplex ? ' · solved: <b>' + esc(solved) + '</b>' : (r.idxs.length ? ' · ' + esc(solved) : '')) + '</div>';
    return '<div class="pq">' +
      '<div class="pq-hint">Build a group of students: pick a set, then choose how the next one combines with it. Brackets group parts together.</div>' +
      '<div class="pq-expr">' + expr + '</div>' +
      (state.q.length ? '<div class="pq-read">Students in ' + qWords(state.q) + solvedHtml + '</div>' : '') +
      '<div class="pq-ops">' +
        btn('data-qop="∪"', '∪ or', canOp, 'union: in either set') + btn('data-qop="∩"', '∩ and', canOp, 'intersection: in both sets') +
        btn('data-qop="−"', '− not in', canOp, 'difference: in the first, not the second') + btn('data-qop="not"', '¬ all but', canOpen, 'complement: everyone except the next set') +
        btn('data-qop="("', '(', canOpen, 'open a bracket') + btn('data-qop=")"', ')', canClose, 'close a bracket') +
        btn('data-qact="left"', '◀', state.qCur > 0, 'move the cursor left') + btn('data-qact="right"', '▶', state.qCur < state.q.length, 'move the cursor right') +
        btn('data-qact="back"', '⌫', state.qCur > 0, 'remove the piece before the cursor') + btn('data-qact="clear"', 'Clear', state.q.length, 'start over') +
      '</div>' + result +
      '<div class="chips pq-sugg">' + qSuggest() + '</div>' +
    '</div>';
  }
  function apply(op, id){
    state.past.push(state.ops.slice());
    if(op === 'set') state.ops = [{ op: 'add', id: id }];
    else state.ops.push({ op: op, id: id });
    changed();
  }
  function changed(){ render(); if(opts.onChange) opts.onChange(api.get()); }

  function chip(u, selMask){
    var part = partOf(u);
    var inCount = 0;
    for(var i=0;i<part.length;i++) if(selMask[part[i]]) inCount++;
    var cls = inCount === part.length && part.length ? ' on' : (inCount ? ' part' : '');
    return '<button class="chip'+cls+'" data-unit="'+u.id+'" title="'+esc(u.sub || '')+'">'+esc(u.label)+
      (u.sub && u.level !== 'branch' && u.level !== 'atom' && u.level !== 'kind' ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      (u.level === 'kind' && u.sub ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      ' <span class="n">'+part.length+'</span></button>';
  }
  function section(key, title, hint, units, selMask){
    units = units.filter(visible);
    if(!units.length) return '';
    var open = !!openSections[key];
    return '<details class="pk-sec" data-sec="'+key+'"'+(open ? ' open' : '')+'><summary>'+title+
      (hint ? ' <span class="muted">'+hint+'</span>' : '')+'</summary><div class="chips">'+
      units.map(function(u){ return chip(u, selMask); }).join('')+'</div></details>';
  }

  function focusInput(){
    var inp = el.querySelector('.pq-inline');
    if(inp){
      try {
        inp.focus({ preventScroll: true });
        if(typeof inp.setSelectionRange === 'function'){
          var len = (inp.value || '').length;
          inp.setSelectionRange(len, len);
        }
      } catch(x){ inp.focus(); }
    }
  }

  function render(){
    var hadFocus = false;
    if(state.adv){
      var curInp = el.querySelector('.pq-inline');
      hadFocus = curInp && (document.activeElement === curInp);
    }
    var idxs = selection();
    var selMask = E.maskOf(idxs);
    var byLevel = function(l){ return E.UNITS.filter(function(u){ return u.level === l; }); };
    var families = {};
    E.KINDS.forEach(function(k){ (families[k.family] = families[k.family] || []).push(k); });
    var kindHtml = Object.keys(families).map(function(f){
      var list = families[f].filter(visible);
      if(!list.length) return '';
      return '<div class="pk-family"><span class="pk-family-name">'+esc(f)+'</span><div class="chips">'+list.map(function(u){ return chip(u, selMask); }).join('')+'</div></div>';
    }).join('');

    // Several units can be the very same students once limited to a BR's branch (CSE = D3 =
    // Everyone there) — offer each distinct set once, under its first (most natural) name.
    function distinct(list){
      var seen = {};
      return list.filter(function(u){ var k = partOf(u).join(','); if(seen[k]) return false; seen[k] = 1; return true; });
    }
    var supers = idxs.length ? distinct(E.supersetsOf(idxs, universe).filter(visible)).slice(0, 5) : [];
    var subs = idxs.length ? distinct(E.subsetsOf(idxs, universe).filter(function(u){ return partOf(u).length; })).slice(0, 14) : [];

    var everyone = E.UNIT_BY_ID['all'];
    var html =
      '<div class="pk-top">'+
        (state.adv ? '<span class="pk-mode pq-title">Advanced query</span>' : '<div class="seg pk-mode">'+
          ['add','narrow','remove'].map(function(m){
            var t = m === 'add' ? '＋ Add' : m === 'narrow' ? '∩ Narrow' : '− Remove';
            return '<button data-mode="'+m+'" class="'+(state.mode === m ? 'on' : '')+'" title="'+
              (m === 'add' ? 'tap a chip to include those students' : m === 'narrow' ? 'tap a chip to keep only selected students who are also in it' : 'tap a chip to take those students out')+'">'+t+'</button>';
          }).join('')+
        '</div>')+
        (opts.query ? '<button class="btn btn-sm pk-adv'+(state.adv ? ' on' : '')+'" data-act="adv" title="switch between tapping chips and building a set query">'+(state.adv ? 'Simple' : 'Advanced')+'</button>' : '')+
        '<button class="btn btn-sm" data-act="undo"'+(state.past.length ? '' : ' disabled')+'>↶</button>'+
        '<button class="btn btn-sm" data-act="clear"'+(state.ops.length ? '' : ' disabled')+'>Clear</button>'+
      '</div>'+
      '<div class="pk-summary"><span class="pk-count">'+idxs.length+'</span> student'+(idxs.length === 1 ? '' : 's')+
        (idxs.length ? ' · <b>'+esc(label(idxs))+'</b>' : ' — tap any chip below')+'</div>'+
      (!state.adv && supers.length ? '<div class="pk-nav"><span class="pk-nav-label">widen to</span><div class="chips">'+supers.map(function(u){ return '<button class="chip ghost" data-jump="'+u.id+'">'+esc(u.label)+' <span class="n">'+partOf(u).length+'</span></button>'; }).join('')+'</div></div>' : '')+
      (!state.adv && subs.length ? '<div class="pk-nav"><span class="pk-nav-label">narrow to</span><div class="chips">'+subs.map(function(u){ return '<button class="chip ghost" data-jump="'+u.id+'">'+esc(u.label)+' <span class="n">'+partOf(u).length+'</span></button>'; }).join('')+'</div></div>' : '')+
      (state.adv ? queryHtml() : (
      (universe ? '' : '<div class="chips" style="margin:10px 0 2px;">'+chip(everyone, selMask)+'</div>')+
      section('div', 'Divisions', '', byLevel('division'), selMask)+
      section('grp', 'Groups', 'shared labels list both branches', byLevel('group'), selMask)+
      section('br', 'Branches', '', byLevel('branch'), selMask)+
      section('bg', 'One branch of a shared group', 'when only part of a group is meant', byLevel('bgroup'), selMask)+
      section('atom', 'Finest ranges', 'the smallest blocks the timetable splits students into', E.ATOMS, selMask)+
      (kindHtml ? '<details class="pk-sec" data-sec="kind"'+(openSections.kind ? ' open' : '')+'><summary>Kinds <span class="muted">HSS · IKS · NSO · NSS · Life Skills · lab batches</span></summary>'+kindHtml+'</details>' : '')));
    el.innerHTML = html;
    if(state.adv && hadFocus){
      focusInput();
    }
  }

  var OP_WORDS = { 'in': 1, 'and': 1, 'or': 1, 'not': 1, 'minus': 1, 'plus': 1, 'except': 1, 'also': 1, 'of': 1, 'from': 1, 'students': 1 };

  function qBestMatch(term){
    term = (term || '').trim().toLowerCase();
    if(!term || OP_WORDS[term]) return null;
    if(term === 'all' || term === '*' || term === 'everyone') return E.UNIT_BY_ID['all'];
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    // Exact label match (e.g. "g2", "d1", "nso", "hs111", "cse", "aide")
    var exact = pool.find(function(u){ return u.label.toLowerCase() === term; });
    if(exact) return exact;
    // Match ID suffix (e.g. "grp:G2" -> "g2", "br:CSE" -> "cse", "br:MCB" -> "mcb")
    var idMatch = pool.find(function(u){
      var idParts = u.id.toLowerCase().split(':');
      return idParts[idParts.length - 1] === term;
    });
    if(idMatch) return idMatch;
    // Common synonyms
    if(term === 'mnc') return E.UNIT_BY_ID['br:MCB'];
    if(term === 'aide') return E.UNIT_BY_ID['br:AIDE'];
    return null;
  }

  function parseTextToTokens(raw){
    var s = raw.replace(/\b(and\s+)?also(\s+in)?\b/gi, ' & ')
               .replace(/\bnot\s+in\b/gi, ' - ')
               .replace(/\ball\s+but\b/gi, ' ! ')
               .replace(/\bexcept\b/gi, ' - ')
               .replace(/\bminus\b/gi, ' - ')
               .replace(/\bplus\b/gi, ' + ')
               .replace(/\bor\b/gi, ' + ')
               .replace(/\bin\b/gi, ' & ')
               .replace(/\band\b/gi, ' & ')
               .replace(/\bnot\b/gi, ' ! ')
               .replace(/\b(all|everyone)\b/gi, ' * ');

    var regex = /\(|\)|\+|&|\-|!|\*|[a-zA-Z0-9·_:]+/g;
    var m;
    var tokens = [];
    var trailing = '';
    var allMatches = [];
    while((m = regex.exec(s)) !== null){
      allMatches.push({ tok: m[0], end: regex.lastIndex });
    }

    for(var i=0; i<allMatches.length; i++){
      var tok = allMatches[i].tok;
      if(tok === '(') tokens.push({ t: '(' });
      else if(tok === ')') tokens.push({ t: ')' });
      else if(tok === '+' || tok === '∪') tokens.push({ t: 'op', v: '∪' });
      else if(tok === '&' || tok === '∩') tokens.push({ t: 'op', v: '∩' });
      else if(tok === '-' || tok === '−') tokens.push({ t: 'op', v: '−' });
      else if(tok === '!' || tok === '¬') tokens.push({ t: 'not' });
      else if(tok === '*') tokens.push({ t: 'set', id: 'all' });
      else {
        var match = qBestMatch(tok);
        if(match){
          tokens.push({ t: 'set', id: match.id });
        } else {
          trailing = tok;
        }
      }
    }
    return { tokens: tokens, trailing: trailing };
  }

  function handleOpChar(char, pendingSearch){
    var term = typeof pendingSearch === 'string' ? pendingSearch : state.qSearch;
    if(term && term.trim()){
      var match = qBestMatch(term);
      if(match){
        qInsertSet(match.id);
      }
      state.qSearch = '';
    }
    var curInp = el.querySelector('.pq-inline');
    if(curInp){ curInp.value = ''; curInp.style.width = '2px'; }
    if(char === '*'){
      qInsertSet('all');
    } else if(char === '!'){
      qInsertOperandStart({ t: 'not' }, false);
    } else if(char === '+' || char === '|' || char === '∪'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∪' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∪';
      }
    } else if(char === '&' || char === '∩'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∩' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∩';
      }
    } else if(char === '-' || char === '−'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '−' }]);
      } else {
        qInsertOperandStart({ t: 'not' }, false);
      }
    } else if(char === '('){
      qInsertOperandStart({ t: '(' }, false);
    } else if(char === ')'){
      if(qOpenBeforeCursor() > 0 && qEndsOperand()){
        qPut([{ t: ')' }]);
        if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' });
      }
    }
    state.qSearch = '';
    qChanged();
    focusInput();
  }

  var lastHandled = { t: 0, k: '' };
  function guardedOp(char, pending){
    var now = Date.now();
    if(lastHandled.k === char && (now - lastHandled.t) < 60) return;
    lastHandled = { t: now, k: char };
    handleOpChar(char, pending);
  }

  function updateQueryDisplay(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe);
    var ends = isOperand(effectiveQ[effectiveQ.length - 1]);
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;

    if(!r.error && qOpenParens() === 0){
      state.ops = effectiveQ.length ? [{ op: 'expr', tokens: effectiveQ.slice() }] : [];
      if(opts.onChange) opts.onChange(api.get());
    } else if(!state.q.length && !pendingMatch){
      if(state.ops.length){
        state.ops = [];
        if(opts.onChange) opts.onChange(api.get());
      }
    }

    var resEl = el.querySelector('.pq-result');
    if(resEl){
      var isComp = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
      var solvedStr = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
      var pend = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
      if(pend){
        resEl.className = 'pq-result';
        resEl.innerHTML = 'next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below');
      } else if(r.error){
        resEl.className = 'pq-result pq-err';
        resEl.textContent = r.error;
      } else {
        resEl.className = 'pq-result';
        resEl.innerHTML = '<b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComp ? ' · solved: <b>' + esc(solvedStr) + '</b>' : (r.idxs.length ? ' · ' + esc(solvedStr) : ''));
      }
    }

    var sumEl = el.querySelector('.pk-summary');
    if(sumEl){
      if(!r.error && qOpenParens() === 0 && effectiveQ.length){
        var slv = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var rawT = E.queryText(effectiveQ);
        var lbl = slv && slv !== rawT ? rawT + ' (= ' + slv + ')' : rawT;
        sumEl.innerHTML = '<span class="pk-count">' + r.idxs.length + '</span> student' + (r.idxs.length === 1 ? '' : 's') + ' · <b>' + esc(lbl) + '</b>';
      } else if(!state.q.length && !pendingMatch){
        sumEl.innerHTML = '<span class="pk-count">0</span> students — tap any chip below';
      }
    }

    var readEl = el.querySelector('.pq-read');
    if(readEl){
      if(state.q.length){
        var isCompR = state.q.filter(function(t){ return t.t === 'set'; }).length > 1 || state.q.some(function(t){ return t.t === 'not' || t.t === '('; });
        var slvR = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var pendR = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
        var solvedHtmlR = isCompR && !r.error && !pendR ? ' · solves to <b>' + esc(slvR) + '</b>' : '';
        readEl.innerHTML = 'Students in ' + qWords(state.q) + solvedHtmlR;
        readEl.style.display = '';
      } else {
        readEl.style.display = 'none';
      }
    }

    var ops = el.querySelector('.pq-ops');
    if(ops){
      var setDis = function(sel, on){ var b = ops.querySelector(sel); if(b) b.disabled = !on; };
      setDis('[data-qop="∪"]', canOp);
      setDis('[data-qop="∩"]', canOp);
      setDis('[data-qop="−"]', canOp);
      setDis('[data-qop="not"]', canOpen);
      setDis('[data-qop="("]', canOpen);
      setDis('[data-qop=")"]', canClose);
      setDis('[data-qact="left"]', state.qCur > 0);
      setDis('[data-qact="right"]', state.qCur < state.q.length);
      setDis('[data-qact="back"]', state.qCur > 0);
      setDis('[data-qact="clear"]', state.q.length > 0);
    }

    var box = el.querySelector('.pq-sugg');
    if(box) box.innerHTML = qSuggest();
  }

  var lastDeleteTime = 0;
  function deleteTokenBeforeInput(){
    var now = Date.now();
    if(now - lastDeleteTime < 15) return;
    lastDeleteTime = now;

    if(state.qCur <= 0) return;
    state.q.splice(state.qCur - 1, 1);
    state.qCur--;

    var inp = el.querySelector('.pq-inline');
    if(!inp){ qChanged(); return; }

    var prevNode = inp.previousElementSibling;
    if(prevNode && !prevNode.classList.contains('pq-start')){
      prevNode.remove();
    }
    var exprEl = el.querySelector('.pq-expr');
    if(exprEl){
      var btns = exprEl.querySelectorAll('button[data-qidx]');
      for(var i=0; i<btns.length; i++){ btns[i].setAttribute('data-qidx', i); }
    }
    updateQueryDisplay();
  }

  function preventBlur(e){
    if(e.target.classList && e.target.classList.contains('pq-search')) return;
    var btn = e.target.closest && e.target.closest('.pq-sugg button, .pq-ops button, .pq-expr button, .pq-expr, .pq-start');
    if(btn){
      e.preventDefault();
    }
  }
  el.addEventListener('pointerdown', preventBlur);
  el.addEventListener('mousedown', preventBlur);

  el.addEventListener('click', function(e){
    // a click in the query box but not on a piece (the empty space after it) puts the cursor at the end, like a text field
    var box = e.target.closest && e.target.closest('.pq-expr');
    if(box && !e.target.closest('button')){
      if(e.target.classList && e.target.classList.contains('pq-search')) return;   // typing in the inline search
      state.qCur = state.q.length; render(); focusInput(); return;
    }
    var t = e.target.closest && e.target.closest('button');
    if(!t || !el.contains(t)) return;
    if(t.hasAttribute('data-mode')){ state.mode = t.getAttribute('data-mode'); render(); return; }
    if(t.hasAttribute('data-qset')){ qInsertSet(t.getAttribute('data-qset')); state.qSearch = ''; qChanged(); focusInput(); return; }
    if(t.hasAttribute('data-qop')){
      var v = t.getAttribute('data-qop');
      if(v === '(' || v === 'not') qInsertOperandStart(v === 'not' ? { t: 'not' } : { t: '(' }, false);
      else if(v === ')'){ qPut([{ t: ')' }]); if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
      else qPut([{ t: 'op', v: v }]);
      qChanged(); focusInput(); return;
    }
    var qa = t.getAttribute('data-qact');
    if(t.hasAttribute('data-qidx')){
      var idx = +t.getAttribute('data-qidx');
      var rect = t.getBoundingClientRect();
      var isLeft = false;
      if(typeof e.clientX === 'number' && e.clientX > 0 && rect.width > 0){
        var mid = rect.left + rect.width / 2;
        isLeft = (e.clientX < mid);
      }
      state.qCur = isLeft ? idx : (idx + 1);
      render();
      focusInput();
      return;
    }
    if(t.hasAttribute('data-qat')){
      state.qCur = Math.max(0, Math.min(state.q.length, +t.getAttribute('data-qat')));
      render();
      focusInput();
      return;
    }
    if(qa === 'left'){ if(state.qCur > 0) state.qCur--; render(); focusInput(); return; }
    if(qa === 'right'){ if(state.qCur < state.q.length) state.qCur++; render(); focusInput(); return; }
    if(qa === 'back'){ deleteTokenBeforeInput(); return; }
    if(qa === 'clear'){ state.q = []; state.qCur = 0; qChanged(); focusInput(); return; }
    var act = t.getAttribute('data-act');
    if(act === 'adv'){ state.adv = !state.adv; try { localStorage.setItem('thirtyatrpr_picker_adv', state.adv ? '1' : '0'); } catch(x){} render(); return; }
    if(act === 'undo'){ if(state.past.length){ state.ops = state.past.pop(); changed(); } return; }
    if(act === 'clear'){ state.past.push(state.ops.slice()); state.ops = []; changed(); return; }
    if(t.hasAttribute('data-jump')){ apply('set', t.getAttribute('data-jump')); return; }
    var id = t.getAttribute('data-unit');
    if(!id) return;
    var mode = state.mode;
    // In Add mode, tapping a chip that's already fully in takes it back out — a plain toggle.
    if(mode === 'add' && t.classList.contains('on')) mode = 'remove';
    // The very first tap always starts a selection, whatever the mode.
    if(!state.ops.length) mode = 'add';
    apply(mode, id);
  });
  // the set search only refreshes its own suggestions (a full re-render would drop the keyboard focus)
  el.addEventListener('input', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = e.target.value;
    var hasOp = /[+&*!(\)\-∪∩−¬]/.test(val) || /\b(in|and|or|not|minus|plus|except|all|everyone|also)\b/i.test(val);
    if(hasOp){
      var parsed = parseTextToTokens(val);
      if(parsed.tokens.length){
        qPut(parsed.tokens);
        state.qSearch = parsed.trailing;
        e.target.value = parsed.trailing;
        e.target.style.width = parsed.trailing ? (parsed.trailing.length + 0.5) + 'ch' : '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    // Space after a valid set name immediately turns it into a pill
    if(/\s+$/.test(val)){
      var trimmed = val.trim();
      var match = qBestMatch(trimmed);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    state.qSearch = val;
    e.target.style.width = val ? (val.length + 0.5) + 'ch' : '2px';
    updateQueryDisplay();
  });
  el.addEventListener('focusout', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = (e.target.value || state.qSearch || '').trim();
    if(val){
      var match = qBestMatch(val);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
      }
    }
  });
  el.addEventListener('beforeinput', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.inputType === 'deleteContentBackward' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    var d = e.data;
    if(d && (d === '+' || d === '&' || d === '-' || d === '*' || d === '!' || d === '(' || d === ')')){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(d, pending);
      return;
    }
  });
  el.addEventListener('keydown', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.key === 'Enter'){
      e.preventDefault();
      var val = (e.target.value || state.qSearch).trim();
      if(val){
        var parsed = parseTextToTokens(val);
        if(parsed.tokens.length){
          qPut(parsed.tokens);
          state.qSearch = parsed.trailing;
          e.target.value = parsed.trailing;
          qChanged();
          focusInput();
          return;
        }
        var match = qBestMatch(val);
        if(match){
          qInsertSet(match.id);
          state.qSearch = '';
          e.target.value = '';
          e.target.style.width = '2px';
          qChanged();
          focusInput();
          return;
        }
      }
      return;
    }
    if((e.key === 'Backspace' || e.keyCode === 8) && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    if(e.key === 'ArrowLeft' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      state.qCur--;
      render();
      focusInput();
      return;
    }
    if(e.key === 'ArrowRight' && !e.target.value && state.qCur < state.q.length){
      e.preventDefault();
      state.qCur++;
      render();
      focusInput();
      return;
    }
    var ch = e.key;
    if(ch === '+' || ch === '&' || ch === '-' || ch === '*' || ch === '!' || ch === '(' || ch === ')'){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(ch, pending);
      return;
    }
  });
  el.addEventListener('toggle', function(e){
    var d = e.target;
    if(d && d.getAttribute && d.getAttribute('data-sec')) openSections[d.getAttribute('data-sec')] = d.open;
  }, true);

  var api = {
    get: function(){ var idxs = selection(); return { ops: state.ops.slice(), idxs: idxs, label: label(idxs) }; },
    set: function(ops){ state.past.push(state.ops.slice()); state.ops = ops.slice(); changed(); },
    refresh: render
  };
  render();
  return api;
}

return { mount: mount };
})();

/* Month date picker + day-switch slide, shared by /spectate, /br and the dashboard's Squads panel (spliced in by
   build/splice.py; its styles are build/monthpick.css). Tapping the day bar's date opens a month grid — today ringed, the chosen day filled, holidays and
   no-class days marked, Sunday-first like the dashboard's Month panel — and picking a date jumps there.

   MonthPick.attach({ anchor, getIso, onPick, after })   anchor: the date element; the popup goes right after
                                                        `after` (default: the anchor's .daynav, else its parent).
   Safe to call again on a freshly re-rendered anchor: the page-wide listeners are shared, and pickers whose
   elements have left the page are dropped.
   MonthPick.slide(el, prevIso, iso)              the dashboard's quick day-switch slide (only when the day changed)
*/
(function(){
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(iso){ var p = iso.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function today(){ return isoOf(new Date()); }
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var live = [];                                           // open-able pickers: {pop, anchor, close}
  function prune(){ live = live.filter(function(p){ return p.pop.isConnected; }); }
  document.addEventListener('click', function(e){
    prune();
    live.forEach(function(p){
      if(!p.pop.hidden && e.target.isConnected && !p.pop.contains(e.target) && !p.anchor.contains(e.target)) p.close();
    });
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ prune(); live.forEach(function(p){ if(!p.pop.hidden) p.close(); }); } });

  function attach(opts){
    var anchor = opts.anchor, nav = opts.after || anchor.closest('.daynav') || anchor.parentNode;
    var pop = document.createElement('div');
    pop.className = 'mp-pop'; pop.hidden = true;
    nav.parentNode.insertBefore(pop, nav.nextSibling);
    anchor.classList.add('mp-anchor');
    anchor.setAttribute('role', 'button'); anchor.setAttribute('tabindex', '0');
    anchor.setAttribute('aria-label', 'Pick a date');
    var view = null;                                       // first day of the month on show

    function render(){
      // the page-wide data bundle (engine.js keeps its own DATA private)
      var cal = (typeof THIRTY_DATA !== 'undefined' && THIRTY_DATA.calendar) || {};
      var sel = opts.getIso(), t = today();
      var y = view.getFullYear(), m = view.getMonth();
      var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
      var cells = '';
      for(var i = 0; i < first.getDay(); i++) cells += '<span class="mp-cell mp-blank"></span>';
      for(var d = 1; d <= days; d++){
        var iso = y + '-' + pad(m + 1) + '-' + pad(d);
        var off = (cal.holidays && cal.holidays[iso]) || (cal.noClassDays && cal.noClassDays[iso]);
        var out = (cal.rangeStart && iso < cal.rangeStart) || (cal.rangeEnd && iso > cal.rangeEnd);
        var cls = 'mp-cell' + (iso === t ? ' mp-today' : '') + (iso === sel ? ' mp-sel' : '') + (off ? ' mp-off' : '') +
          (new Date(y, m, d).getDay() === 0 ? ' mp-sun' : '');
        cells += out ? '<span class="' + cls + ' mp-out">' + d + '</span>'
          : '<button type="button" class="' + cls + '" data-mp="' + iso + '"' + (off ? ' title="' + String(off).replace(/"/g, '&quot;') + '"' : '') + '>' + d + '</button>';
      }
      pop.innerHTML =
        '<div class="mp-head"><button type="button" class="mp-nav" data-mp-month="-1" aria-label="Previous month">&#8249;</button>' +
        '<b>' + MONTHS[m] + ' ' + y + '</b>' +
        '<button type="button" class="mp-nav" data-mp-month="1" aria-label="Next month">&#8250;</button></div>' +
        '<div class="mp-grid">' + ['S','M','T','W','T','F','S'].map(function(w){ return '<span class="mp-dow">' + w + '</span>'; }).join('') + cells + '</div>' +
        '<div class="mp-foot"><span><i class="mp-key mp-key-off"></i> no classes</span><button type="button" class="mp-today-btn" data-mp="' + t + '">today</button></div>';
    }
    function open(){ var s = parse(opts.getIso()); view = new Date(s.getFullYear(), s.getMonth(), 1); render(); pop.hidden = false; anchor.classList.add('open'); }
    function close(){ pop.hidden = true; anchor.classList.remove('open'); }

    anchor.addEventListener('click', function(){ pop.hidden ? open() : close(); });
    anchor.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pop.hidden ? open() : close(); } });
    pop.addEventListener('click', function(e){
      // Clicks inside never count as "outside" — a month change re-renders the grid, detaching the button that
      // was clicked, which the document-level handler below would otherwise read as a click outside.
      e.stopPropagation();
      var mv = e.target.closest('[data-mp-month]');
      if(mv){ view = new Date(view.getFullYear(), view.getMonth() + Number(mv.getAttribute('data-mp-month')), 1); render(); return; }
      var b = e.target.closest('[data-mp]');
      if(b){ close(); opts.onPick(b.getAttribute('data-mp')); }
    });
    prune();
    live.push({ pop: pop, anchor: anchor, close: close });
    return { open: open, close: close, refresh: function(){ if(!pop.hidden) render(); } };
  }

  // Same quick slide as the dashboard's day switch: from the right going forward, the left going back.
  function slide(el, prevIso, iso){
    if(!el || !prevIso || prevIso === iso) return;
    el.classList.remove('day-in-next', 'day-in-prev');
    void el.offsetWidth;
    el.classList.add(iso > prevIso ? 'day-in-next' : 'day-in-prev');
  }

  window.MonthPick = { attach: attach, slide: slide };
})();

var MonthPick = window.MonthPick;
const { initializeApp } = MODS['https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js'];
const {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} = MODS['https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js'];
const {
  getFirestore, collection, doc, writeBatch, deleteField, FieldPath, onSnapshot, serverTimestamp
} = MODS['https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js'];

/* /br — Branch Rep live schedule tool.
   Pick a kind of student (build/picker.js), see their day exactly as they see it on the dashboard
   (build/engine.js mirrors app3.js's buildDays(), so hand-made overrides, cancellations, venue
   relocations, HS/IKS and NSO assignments and every other BR's live changes all show), then remove,
   move or add things right in that view. Every edit is written to Firestore immediately (live for
   students within seconds) and recorded as an undoable step — Undo/Redo up top, or Ctrl/⌘+Z.

   Firestore doc shape (/scheduleOverlay/{id}) is unchanged from the original wizard, plus three
   optional additions every reader understands: scope {type:'entries', entries[], label, branch?},
   hide.startMin (remove one occurrence, not every one that day), temporal.from (recurring "from
   this date on"). */

const firebaseConfig = {
  projectId: "thirtyatrpr",
  appId: "1:179913818545:web:5b9ac08846032badbafd90",
  storageBucket: "thirtyatrpr.firebasestorage.app",
  apiKey: atob("QUl6YVN5QWhCVHNmdVV6X0htc1FJMGl5blVQRVhhbGdTbEJ0c1p3"),
  authDomain: "thirtyatrpr.firebaseapp.com",
  messagingSenderId: "179913818545"
};
const fbApp = initializeApp(firebaseConfig);
const auth = getAuth(fbApp);
const db = getFirestore(fbApp);

var E = ENGINE;
var DATA = E.DATA;
var esc = E.escapeHtml;
var CREATOR_ENTRY = '2026AIB1099';
E.applyTheme();
E.mountThemeSwitcher(document.getElementById('themeSwitch'));

/* ================= permissions ================= */
// Mirrors merge.py's BATCH_REPS (and firestore.rules' brBranch()).
var BR_BRANCH = {};
(DATA.batchReps || []).forEach(function(r){ r.reps.forEach(function(entry){ BR_BRANCH[entry] = r.branch; }); });
var me = null; // {entry, name, isCreator, branch}
function canWriteScope(scope){
  if(!me || !scope) return false;
  if(me.isCreator) return true;
  return scope.type === 'all' || scope.branch === me.branch;
}

/* ================= scopes ================= */
function allIdxs(){ return E.UNIT_BY_ID['all'].idxs; }
function idxsWhere(fn){ var out = []; E.ROSTER.forEach(function(s, i){ if(fn(s)) out.push(i); }); return out; }
// The tidiest scope that names exactly these students: everyone, a branch, a branch+group, or
// (anything else) an explicit entry list with a human label. A list inside one branch also
// carries `branch`, which is what the Firestore rules check for BRs.
function compileScope(idxs){
  if(idxs.length === E.N) return { type: 'all' };
  var s0 = E.ROSTER[idxs[0]];
  var oneBranch = idxs.every(function(i){ return E.ROSTER[i].branch === s0.branch; });
  if(oneBranch){
    if(E.sameSet(idxs, E.UNIT_BY_ID['br:' + s0.branch].idxs)) return { type: 'branch', branch: s0.branch };
    if(idxs.every(function(i){ return E.ROSTER[i].academicGroup === s0.academicGroup; })){
      var bg = idxsWhere(function(s){ return s.branch === s0.branch && s.academicGroup === s0.academicGroup; });
      if(E.sameSet(idxs, bg)) return { type: 'group', branch: s0.branch, group: s0.academicGroup };
    }
  }
  return { type: 'entries', entries: idxs.map(function(i){ return E.ROSTER[i].entry; }),
    label: E.describe(idxs).join(' + '), branch: oneBranch ? s0.branch : null };
}
function studentsOfScope(scope){ return idxsWhere(function(s){ return E.overlayScopeMatches(scope, s); }); }
function scopeLabel(scope){
  if(!scope) return '?';
  if(scope.type === 'all') return 'everyone';
  if(scope.type === 'branch') return E.bshort(scope.branch);
  if(scope.type === 'group') return E.bshort(scope.branch) + '·' + scope.group;
  return scope.label || (scope.entries ? scope.entries.length + ' students' : '?');
}
function temporalFor(choice, iso){
  if(choice === 'weekly') return { type: 'recurring', weekday: E.weekdayNameOf(iso), from: iso };
  if(choice === 'week'){ var w = E.weekRange(iso); return { type: 'week', start: w.start, end: w.end }; }
  return { type: 'date', date: iso };
}
function temporalLabel(t){
  if(!t) return '';
  if(t.type === 'date') return E.dateLabel(t.date);
  if(t.type === 'week') return 'week of ' + E.dateLabel(t.start);
  if(t.type === 'recurring') return 'every ' + t.weekday + (t.from ? ' from ' + E.dateLabel(t.from) : '');
  return '';
}
function temporalChoiceOf(t){ return !t ? 'date' : t.type === 'recurring' ? 'weekly' : t.type === 'week' ? 'week' : 'date'; }
function minToInput(m){ return String(Math.floor(m/60)).padStart(2, '0') + ':' + String(m%60).padStart(2, '0'); }
function inputToMin(v){ if(!v) return null; var p = v.split(':'); return (+p[0])*60 + (+p[1]); }
function summarizeDoc(d){
  var base = d.show || d.hide;
  var tail = ' · for <b>' + esc(scopeLabel(base.scope)) + '</b> · ' + esc(temporalLabel(base.temporal));
  var at = d.hide && d.hide.startMin != null ? ' (' + E.toHHMM(d.hide.startMin) + ')' : '';
  if(d.hide && d.show) return '✏️ <b>' + esc(d.hide.subject) + '</b>' + at + ' → ' + esc(d.show.title || d.show.subject) + ', ' + E.toHHMM(d.show.startMin) + '–' + E.toHHMM(d.show.endMin) + (d.show.venue ? ' @ ' + esc(d.show.venue) : '') + tail;
  if(d.hide) return '🚫 <b>' + esc(d.hide.subject) + '</b>' + at + ' removed' + tail;
  return '➕ <b>' + esc(d.show.title || d.show.subject) + '</b>, ' + E.toHHMM(d.show.startMin) + '–' + E.toHHMM(d.show.endMin) + (d.show.venue ? ' @ ' + esc(d.show.venue) : '') + tail;
}

/* ================= live data ================= */
var overlay = [];
var COL = collection(db, 'scheduleOverlay');
// Students read one document, /scheduleNow/now = { docs: { id: change }, last: id }, so an opening costs one read. Each save
// writes the change and its copy there in one batch; firestore.rules refuses a save where the two differ.
var NOW = doc(db, 'scheduleNow', 'now');
function saveChange(ref, data){
  var b = writeBatch(db), at = new FieldPath('docs', ref.id), docs = {};
  if(data) b.set(ref, data); else b.delete(ref);
  docs[ref.id] = data || deleteField();
  b.set(NOW, { docs: docs, last: ref.id }, { mergeFields: [at, 'last'] });
  return b.commit().then(function(){ if(E.nudge) E.nudge(); });
}
onSnapshot(DATA.term ? NOW : COL, { includeMetadataChanges: true }, function(snap){
  if(snap.metadata.fromCache && !overlay.length) return;   // no connection yet: not the same as no changes
  var all = snap.docs ? null : snap.exists() && snap.data().docs || {};
  overlay = (all ? Object.keys(all).map(function(id){ return Object.assign({ id: id }, all[id]); }) : snap.docs.map(function(d){ return Object.assign({ id: d.id }, d.data()); })).filter(E.thisTerm);
  E.setOverlay(overlay);
  if(me){ renderView(); if(state.tab === 'changes') renderChanges(); }
}, function(err){ toast('Live data unavailable: ' + (err && err.message ? err.message : err)); });

/* ================= undo / redo =================
   Every user action is a list of primitive Firestore ops, each knowing its own inverse. Undo
   replays the inverses newest-first. Re-created docs are re-stamped with the current BR as
   author (the rules only let you create docs in your own name). */
var past = [], future = [], busy = false;
function stamp(data){
  var out = JSON.parse(JSON.stringify(data, function(k, v){ return k === 'id' || k === 'createdAt' || k === 'updatedAt' ? undefined : v; }));
  out.createdBy = me.entry; out.createdByName = me.name;
  out.createdAt = (data.createdAt && typeof data.createdAt.toDate === 'function') ? data.createdAt : serverTimestamp();
  out.updatedAt = serverTimestamp();
  if(out.note === undefined) out.note = null;
  if(out.hide === undefined) out.hide = null;
  if(out.show === undefined) out.show = null;
  return out;
}
function opCreate(data){
  var ref = doc(COL);
  return { run: function(){ return saveChange(ref, stamp(data)); }, back: function(){ return saveChange(ref, null); } };
}
function opDelete(d){
  var ref = doc(db, 'scheduleOverlay', d.id);
  return { run: function(){ return saveChange(ref, null); }, back: function(){ return saveChange(ref, stamp(d)); } };
}
function opReplace(d, after){
  var ref = doc(db, 'scheduleOverlay', d.id);
  return { run: function(){ return saveChange(ref, stamp(after)); }, back: function(){ return saveChange(ref, stamp(d)); } };
}
function chain(fns){ return fns.reduce(function(p, f){ return p.then(f); }, Promise.resolve()); }
function perform(label, ops){
  if(busy || !ops.length) return Promise.resolve();
  busy = true;
  var action = { label: label, ops: ops };
  return chain(ops.map(function(o){ return o.run; })).then(function(){
    past.push(action); future = [];
    toast(label, true);
  }).catch(function(err){ toast('Failed: ' + (err && err.message ? err.message : err)); })
    .finally(function(){ busy = false; paintHistory(); });
}
function undo(){
  if(busy || !past.length) return;
  busy = true;
  var a = past.pop();
  chain(a.ops.slice().reverse().map(function(o){ return o.back; })).then(function(){ future.push(a); toast('Undone: ' + a.label); })
    .catch(function(err){ past.push(a); toast('Undo failed: ' + (err && err.message ? err.message : err)); })
    .finally(function(){ busy = false; paintHistory(); });
}
function redo(){
  if(busy || !future.length) return;
  busy = true;
  var a = future.pop();
  chain(a.ops.map(function(o){ return o.run; })).then(function(){ past.push(a); toast('Redone: ' + a.label); })
    .catch(function(err){ future.push(a); toast('Redo failed: ' + (err && err.message ? err.message : err)); })
    .finally(function(){ busy = false; paintHistory(); });
}
function paintHistory(){
  var u = document.getElementById('undoBtn'), r = document.getElementById('redoBtn');
  u.disabled = !past.length; r.disabled = !future.length;
  u.title = past.length ? 'Undo: ' + past[past.length-1].label.replace(/<[^>]+>/g, '') : 'Nothing to undo';
  r.title = future.length ? 'Redo: ' + future[future.length-1].label.replace(/<[^>]+>/g, '') : 'Nothing to redo';
}
var toastTimer = null;
function toast(msg, withUndo){
  var t = document.getElementById('toast');
  t.innerHTML = '<span>' + msg + '</span>' + (withUndo ? '<button class="btn btn-sm" id="toastUndo">Undo</button>' : '');
  t.classList.add('show');
  if(withUndo) document.getElementById('toastUndo').addEventListener('click', function(){ t.classList.remove('show'); undo(); });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, withUndo ? 6000 : 2600);
}
document.getElementById('undoBtn').addEventListener('click', undo);
document.getElementById('redoBtn').addEventListener('click', redo);
document.addEventListener('keydown', function(e){
  if(!me || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z') return;
  var tag = (e.target && e.target.tagName) || '';
  if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  e.preventDefault();
  if(e.shiftKey) redo(); else undo();
});

/* ================= building the ops for each kind of edit ================= */
// "This live change should no longer apply to these students": shrink its scope, or delete it if
// nobody's left. Returns null if the shrunken scope isn't one this BR may write (e.g. carving
// their branch out of an everyone-wide change) — callers then fall back to an additive doc.
function subtractOps(d, whoIdxs){
  var base = d.show || d.hide;
  var mask = E.maskOf(whoIdxs);
  var remaining = studentsOfScope(base.scope).filter(function(i){ return !mask[i]; });
  if(!remaining.length) return canWriteScope(base.scope) ? [opDelete(d)] : null;
  var scope = compileScope(remaining);
  if(!canWriteScope(scope) || !canWriteScope(base.scope)) return null;
  var after = JSON.parse(JSON.stringify(d));
  if(after.show) after.show.scope = scope;
  if(after.hide) after.hide.scope = scope;
  return [opReplace(d, after)];
}
function showFromItem(it, scope, temporal){
  return { subject: it.subject || it.title, category: it.category || null, title: it.code ? (it.code) : it.title,
    startMin: it.sMin, endMin: it.eMin, venue: it.venue || null, scope: scope, temporal: temporal };
}
function removeOps(row, whoIdxs, temporal, note){
  var it = row.item;
  var scope = compileScope(whoIdxs);
  if(it.source === 'overlay'){
    var d = it.overlay;
    var docIdxs = studentsOfScope(d.show.scope);
    var whoMask = E.maskOf(whoIdxs);
    var coversAll = docIdxs.every(function(i){ return whoMask[i]; });
    if(coversAll && canWriteScope(d.show.scope)){
      // A BR-added item removed for everyone it was added for: drop its add half (keep a "moved
      // from" hide, if it had one, as its own removal so the original doesn't spring back).
      if(d.hide) return [opReplace(d, Object.assign({}, d, { show: null }))];
      return [opDelete(d)];
    }
  }
  return [opCreate({ hide: { subject: it.subject, startMin: it.sMin, scope: scope, temporal: temporal }, show: null, note: note || null })];
}
function editOps(row, whoIdxs, fields, temporal, note){
  var it = row.item;
  var scope = compileScope(whoIdxs);
  var show = { subject: fields.subject, category: it.category || null, title: fields.title, startMin: fields.startMin, endMin: fields.endMin, venue: fields.venue || null, scope: scope, temporal: temporal };
  if(it.source === 'overlay'){
    var d = it.overlay;
    var docIdxs = studentsOfScope(d.show.scope);
    var whoMask = E.maskOf(whoIdxs);
    if(docIdxs.every(function(i){ return whoMask[i]; }) && canWriteScope(d.show.scope)){
      var after = JSON.parse(JSON.stringify(d));
      after.show = show;
      if(after.hide){ after.hide.scope = scope; after.hide.temporal = temporal; }
      after.note = note || d.note || null;
      return [opReplace(d, after)];
    }
    // Only part of who it applies to: those students get the edited copy, others keep the original.
    var sub = subtractOps(d, whoIdxs);
    if(sub) return sub.concat([opCreate({ hide: d.hide ? Object.assign({}, d.hide, { scope: scope, temporal: temporal }) : null, show: show, note: note || null })]);
    return [opCreate({ hide: { subject: it.subject, startMin: it.sMin, scope: scope, temporal: temporal }, show: show, note: note || null })];
  }
  return [opCreate({ hide: { subject: it.subject, startMin: it.sMin, scope: scope, temporal: temporal }, show: show, note: note || null })];
}
function addOps(whoIdxs, fields, temporal, note){
  return [opCreate({ hide: null, show: { subject: fields.subject, category: 'Update', title: fields.title, startMin: fields.startMin, endMin: fields.endMin, venue: fields.venue || null, scope: compileScope(whoIdxs), temporal: temporal }, note: note || null })];
}
// Bring back something a live change removed, for these students.
function restoreOps(row, whoIdxs){
  var d = row.item.hiddenBy;
  var docIdxs = studentsOfScope(d.hide.scope);
  var whoMask = E.maskOf(whoIdxs);
  if(docIdxs.every(function(i){ return whoMask[i]; }) && canWriteScope(d.hide.scope)){
    // The removal only ever applied to these students: undo it at the source.
    if(d.show) return [opReplace(d, Object.assign({}, JSON.parse(JSON.stringify(d)), { hide: null }))];
    return [opDelete(d)];
  }
  var sub = d.show ? null : subtractOps(d, whoIdxs);
  if(sub) return sub;
  // Can't narrow someone else's wider change — re-add the item for just these students instead.
  var it = row.item;
  return [opCreate({ hide: null, show: { subject: it.subject, category: it.category || null, title: it.title, startMin: it.sMin, endMin: it.eMin, venue: it.venue || null, scope: compileScope(whoIdxs), temporal: d.hide.temporal }, note: null })];
}

/* ================= view ================= */
var state = { tab: 'tt', iso: E.todayISO(), sel: { idxs: [], label: '' }, ed: null };
var picker = null;
var viewRows = {};

function renderView(){
  var box = document.getElementById('studentView');
  var iso = state.iso;
  document.getElementById('dayDate').innerHTML = esc(E.dateLabel(iso)) + (iso === E.todayISO() ? ' <span class="muted">· today</span>' : '') + ' <span class="mp-caret">&#9662;</span>';
  MonthPick.slide(box, renderView.lastIso, iso); renderView.lastIso = iso;
  var idxs = state.sel.idxs;
  if(!idxs.length){
    box.innerHTML = '<div class="empty-hint">Pick students in “whose timetable?”. Their day shows up here exactly as it does on their dashboard — every override included — and you can remove, move or add things right here.</div>';
    return;
  }
  var same = E.isHomogeneousDay(idxs, iso);
  var d = E.cohortDay(idxs, iso, { withHidden: true });
  var ctx = E.dayContext(iso);
  viewRows = {};
  var n = 0;
  function reg(r){ var k = 'r' + (n++); viewRows[k] = r; return k; }

  var html = '<div class="view-head"><b>' + esc(state.sel.label) + '</b> · ' + idxs.length + ' student' + (idxs.length === 1 ? '' : 's') +
    (idxs.length > 1 ? (same ? '<span class="same-badge same">identical day</span>' : '<span class="same-badge mixed">days differ</span>') : '') + '<br>' +
    '<span class="muted">' + (same ? 'This is literally what each of them sees today on their dashboard.' : 'Each line says who it’s for. Use “narrow to” in the picker to see one kind of student.') + '</span></div>';
  d.notes.forEach(function(note){ html += '<div class="day-note">' + esc(note) + '</div>'; });
  if(ctx.examLabel) html += '<div class="day-note">' + esc(ctx.examLabel) + '</div>';
  if(state.ed && state.ed.mode === 'add') html += editorHtml();
  if(!d.timeline.length && !d.untimed.length) html += '<div class="empty-hint">Nothing scheduled.</div>';
  d.timeline.forEach(function(slot){
    html += '<div class="slot"><div class="slot-time">' + E.toHHMM(slot.sMin) + '</div><div class="slot-rows">';
    slot.rows.forEach(function(r){ html += rowHtml(r, reg(r), !same); });
    html += '</div></div>';
  });
  if(d.untimed.length){
    html += '<div class="slot"><div class="slot-time">time tbc</div><div class="slot-rows">';
    d.untimed.forEach(function(r){ html += rowHtml(r, reg(r), !same); });
    html += '</div></div>';
  }
  if(d.hidden.length){
    html += '<div class="slot"><div class="slot-time" style="color:var(--rose)">removed</div><div class="slot-rows">';
    d.hidden.forEach(function(r){ html += hiddenRowHtml(r, reg(r), !same); });
    html += '</div></div>';
  }
  if(!state.ed || state.ed.mode !== 'add'){
    html += '<div class="add-bar"><button class="btn btn-primary" data-act="add">＋ Add something on ' + esc(E.dateLabel(iso)) + '</button></div>';
  }
  box.innerHTML = html;
  bindEditor();
}
// A line everyone in the selection shares just says "all" (quietly) — the who-label is there to
// point out the lines that DIFFER between the students picked.
// A room name may wrap between words, never inside one ("SRC-005" stays whole; the browser would
// otherwise break it at the hyphen), and the "@" stays glued to the room.
function venueHtml(v){
  return '@\u00a0' + esc(v).split(' ').map(function(w){ return '<span class="nw">' + w + '</span>'; }).join(' ');
}
function whoHtml(label){
  var t = label.join(' + ');
  return t === 'everyone selected' ? '<span class="row-who all">all</span>' : '<span class="row-who">' + esc(t) + '</span>';
}
function rowHtml(r, key, showWho){
  var it = r.item;
  var editing = state.ed && state.ed.rowUid === it.uid && state.ed.whoKey === r.who.join(',');
  var badge = it.source === 'overlay' ? '<span class="row-badge live">live · ' + esc(nameOf(it.contributedBy)) + '</span>'
    : it.source === 'override' ? '<span class="row-badge override">one-off</span>' : '';
  var canAct = !!it.subject;
  var html = '<div class="row' + (editing ? ' editing' : '') + '"><div class="row-main">' +
    (showWho ? whoHtml(r.label) : '') +
    '<span class="row-what" style="color:' + it.color + '">' + esc(it.title) + '</span>' +
    (it.code && it.code !== it.title ? '<span class="row-code">' + esc(it.code) + '</span>' : '') + badge +
    (it.venue ? '<span class="row-where">' + venueHtml(it.venue) + '</span>' : '') +
    (it.eMin != null ? '<span class="row-till">till ' + E.toHHMM(it.eMin) + '</span>' : (it.rawTime ? '<span class="row-till">' + esc(it.rawTime) + '</span>' : '')) +
    (it.venueMovedFrom ? '<span class="row-moved">moved from ' + esc(it.venueMovedFrom) + '</span>' : '') +
    (it.source === 'overlay' && it.overlay.note ? '<span class="row-moved" style="color:var(--violet)">“' + esc(it.overlay.note) + '”</span>' : '') +
    E.seatListHtml(r, esc) + '</div>' +
    (canAct ? '<div class="row-actions"><button class="icon-btn" data-act="edit" data-row="' + key + '" title="Move / change">✎</button>' +
      '<button class="icon-btn danger" data-act="remove" data-row="' + key + '" title="Remove">✕</button></div>' : '') +
    '</div>';
  if(editing) html += editorHtml();
  return html;
}
function hiddenRowHtml(r, key, showWho){
  var it = r.item, by = it.hiddenBy;
  return '<div class="row removed"><div class="row-main">' +
    (showWho ? whoHtml(r.label) : '') +
    '<span class="row-what">' + esc(it.title) + '</span>' +
    (it.sMin != null ? '<span class="row-till">' + E.toHHMM(it.sMin) + '</span>' : '') +
    '<span class="row-badge removed">' + (by.show ? 'moved' : 'removed') + ' · ' + esc(nameOf(by.createdBy)) + '</span>' +
    (by.note ? '<span class="row-moved" style="color:var(--violet)">“' + esc(by.note) + '”</span>' : '') +
    '</div><div class="row-actions"><button class="btn btn-sm" data-act="restore" data-row="' + key + '">Restore</button></div></div>';
}
function nameOf(entry){
  if(!entry) return 'BR';
  var s = DATA.roster[entry];
  return s ? E.titleCase(s.name).split(' ')[0] : entry;
}

/* ---- inline editor ---- */
function openEditor(mode, row){
  var it = row ? row.item : null;
  var who = row ? row.who : state.sel.idxs;
  state.ed = {
    mode: mode, rowUid: it ? it.uid : null, whoKey: row ? row.who.join(',') : null, row: row,
    rowWho: who, scopeChoice: 'row', when: it && it.overlay ? temporalChoiceOf(it.overlay.show && it.overlay.show.temporal) : 'date',
    title: it ? (it.code || it.title) : '', start: it && it.sMin != null ? it.sMin : 600, end: it && it.eMin != null ? it.eMin : 650,
    venue: it ? (it.venue || '') : '', note: ''
  };
  renderView();
  var first = document.querySelector('.editor input:not([type=hidden])');
  if(first && mode !== 'remove') first.focus();
}
// "For": the students on that line (or the whole selection, when adding), or the whole batch —
// the one wider scope every BR may write (common-to-everyone changes are collectively managed).
function scopeOptions(){
  var ed = state.ed;
  var who = ed.row ? ed.rowWho : state.sel.idxs;
  var label = E.sameSet(who, state.sel.idxs) ? state.sel.label : E.describe(who).join(' + ');
  var opts = [{ id: 'row', label: label, n: who.length }];
  if(who.length !== E.N) opts.push({ id: 'all', label: 'the whole batch', n: E.N });
  return opts;
}
function whoForChoice(){
  var ed = state.ed;
  if(ed.scopeChoice === 'all') return allIdxs();
  return ed.row ? ed.rowWho : state.sel.idxs;
}
function freeRoomsHtml(){
  var ed = state.ed;
  if(ed.start == null || ed.end == null || ed.end <= ed.start) return '';
  var free = E.ALL_VENUES.filter(function(v){
    var st = E.venueStatus(v.key, state.iso, ed.start);
    return st.free && (st.until == null || st.until >= ed.end);
  });
  if(!free.length) return '<div class="ed-hint">No known room is free for that whole slot.</div>';
  return '<div class="ed-hint">Free then (all batches):</div><div class="ed-rooms">' + free.slice(0, 14).map(function(v){
    return '<button class="chip' + (E.venueKey(ed.venue) === v.key ? ' on' : '') + '" data-room="' + esc(v.name) + '">' + esc(v.name) + '</button>';
  }).join('') + '</div>';
}
function editorHtml(){
  var ed = state.ed;
  var iso = state.iso;
  var it = ed.row ? ed.row.item : null;
  var verb = ed.mode === 'add' ? 'Add' : ed.mode === 'edit' ? 'Move / change' : 'Remove';
  var whenOpts = [['date', 'Just ' + E.dateLabel(iso)], ['weekly', 'Every ' + E.weekdayNameOf(iso) + ' from now'], ['week', 'This week only']];
  var html = '<div class="editor"><div class="editor-title">' + verb + (it ? ' <span class="muted">' + esc(it.title) + (it.sMin != null ? ' · ' + E.toHHMM(it.sMin) : '') + '</span>' : '') + '</div>';
  if(ed.mode !== 'remove'){
    html += '<div class="ed-grid">' +
      '<div class="ed-field full"><label>What</label><input class="input" list="subjectList" data-f="title" value="' + esc(ed.title) + '" placeholder="Course code or a name — e.g. MA101, Extra class, Quiz"></div>' +
      '<div class="ed-field"><label>Starts</label><input class="input" type="time" data-f="start" value="' + minToInput(ed.start) + '"></div>' +
      '<div class="ed-field"><label>Ends</label><input class="input" type="time" data-f="end" value="' + minToInput(ed.end) + '"></div>' +
      '<div class="ed-field full"><label>Where</label><input class="input" list="venueList" data-f="venue" value="' + esc(ed.venue) + '" placeholder="Room (optional)">' + '<div data-free-rooms>' + freeRoomsHtml() + '</div></div>' +
      '</div>';
  }
  html += '<div class="ed-field" style="margin-top:10px;"><label>For</label><div class="chips">' + scopeOptions().map(function(o){
    return '<button class="chip' + (ed.scopeChoice === o.id ? ' on' : '') + '" data-scope="' + o.id + '">' + esc(o.label) + ' <span class="n">' + o.n + '</span></button>';
  }).join('') + '</div></div>';
  html += '<div class="ed-field" style="margin-top:10px;"><label>When</label><div class="chips">' + whenOpts.map(function(w){
    return '<button class="chip' + (ed.when === w[0] ? ' on' : '') + '" data-when="' + w[0] + '">' + esc(w[1]) + '</button>';
  }).join('') + '</div></div>';
  html += '<div class="ed-field" style="margin-top:10px;"><label>Note for students (optional)</label><input class="input" data-f="note" value="' + esc(ed.note) + '" placeholder="e.g. Prof is away — makeup on Saturday"></div>';
  html += '<div class="ed-actions"><span class="ed-hint grow">Goes live for students as soon as you save · undo anytime.</span>' +
    '<button class="btn" data-act="cancel">Cancel</button>' +
    '<button class="btn ' + (ed.mode === 'remove' ? 'btn-danger' : 'btn-primary') + '" data-act="save">' + (ed.mode === 'remove' ? 'Remove' : 'Save') + '</button></div></div>';
  return html;
}
function bindEditor(){
  var box = document.querySelector('.editor');
  if(!box) return;
  Array.prototype.forEach.call(box.querySelectorAll('input[data-f]'), function(inp){
    inp.addEventListener('input', function(){
      var f = inp.getAttribute('data-f');
      if(f === 'start' || f === 'end'){
        var v = inputToMin(inp.value);
        if(v == null) return;
        if(f === 'start'){ var dur = state.ed.end - state.ed.start; state.ed.start = v; if(dur > 0){ state.ed.end = v + dur; var endInp = box.querySelector('[data-f="end"]'); if(endInp) endInp.value = minToInput(state.ed.end); } }
        else state.ed.end = v;
        var fr = box.querySelector('[data-free-rooms]'); if(fr) fr.innerHTML = freeRoomsHtml();
      } else state.ed[f] = inp.value;
    });
  });
}
function subjectFromTitle(text){
  var t = text.trim();
  var m = t.match(/^([A-Z]{2,4}\d{3}(?:-[A-Z]+)?)\b/i);
  if(m) return m[1].toUpperCase();
  return t;
}
function save(){
  var ed = state.ed;
  var who = whoForChoice();
  var temporal = temporalFor(ed.when, state.iso);
  var scope = compileScope(who);
  if(!canWriteScope(scope)){ toast('As ' + E.bshort(me.branch) + ' BR you can change your own branch, or the whole batch.'); return; }
  var ops, label;
  var whoLabel = scopeLabel(scope);
  if(ed.mode === 'remove'){
    ops = removeOps(ed.row, who, temporal, ed.note);
    label = 'Removed ' + esc(ed.row.item.title) + ' for ' + esc(whoLabel) + ' · ' + esc(temporalLabel(temporal));
  } else {
    if(!ed.title.trim()){ toast('Say what it is first.'); return; }
    if(ed.end <= ed.start){ toast('End time must be after start time.'); return; }
    var title = ed.title.trim();
    var subject = subjectFromTitle(title);
    var nice = E.courseName(subject);
    var fields = { subject: subject, title: nice ? subject : title, startMin: ed.start, endMin: ed.end, venue: ed.venue.trim() };
    if(ed.mode === 'edit'){
      ops = editOps(ed.row, who, fields, temporal, ed.note);
      label = 'Moved ' + esc(ed.row.item.title) + ' to ' + E.toHHMM(ed.start) + (fields.venue ? ' @ ' + esc(fields.venue) : '') + ' for ' + esc(whoLabel);
    } else {
      ops = addOps(who, fields, temporal, ed.note);
      label = 'Added ' + esc(nice || title) + ' ' + E.toHHMM(ed.start) + ' for ' + esc(whoLabel);
    }
  }
  state.ed = null;
  perform(label, ops).then(renderView);
}

document.getElementById('studentView').addEventListener('click', function(e){
  var b = e.target.closest('button');
  if(!b) return;
  var act = b.getAttribute('data-act');
  if(act === 'add'){ openEditor('add', null); return; }
  if(act === 'edit' || act === 'remove'){ openEditor(act, viewRows[b.getAttribute('data-row')]); return; }
  if(act === 'restore'){
    var r = viewRows[b.getAttribute('data-row')];
    var sc = compileScope(r.who);
    if(!canWriteScope(sc)){ toast('That covers students outside your branch.'); return; }
    perform('Restored ' + esc(r.item.title) + ' for ' + esc(scopeLabel(sc)), restoreOps(r, r.who)).then(renderView);
    return;
  }
  if(act === 'cancel'){ state.ed = null; renderView(); return; }
  if(act === 'save'){ save(); return; }
  if(b.hasAttribute('data-scope')){ state.ed.scopeChoice = b.getAttribute('data-scope'); renderView(); return; }
  if(b.hasAttribute('data-when')){ state.ed.when = b.getAttribute('data-when'); renderView(); return; }
  if(b.hasAttribute('data-room')){ state.ed.venue = b.getAttribute('data-room'); renderView(); return; }
});
document.querySelector('#screen-tt .daynav').addEventListener('click', function(e){
  var b = e.target.closest('[data-day]');
  if(!b) return;
  var v = b.getAttribute('data-day');
  state.iso = v === 'today' ? E.todayISO() : E.addDaysISO(state.iso, +v);
  state.ed = null;
  renderView();
});
// Tap the date for a month picker (build/monthpick.js), in place of the old native date input.
MonthPick.attach({ anchor: document.getElementById('dayDate'), getIso: function(){ return state.iso; },
  onPick: function(iso){ state.iso = iso; state.ed = null; renderView(); } });

/* ================= all changes ================= */
function canEditDoc(d){ var base = d.show || d.hide; return !!base && canWriteScope(base.scope); }
function renderChanges(){
  var box = document.getElementById('changesList');
  var list = overlay.filter(canEditDoc).sort(function(a, b){
    var ta = a.updatedAt && a.updatedAt.seconds || 0, tb = b.updatedAt && b.updatedAt.seconds || 0;
    return tb - ta;
  });
  if(!list.length){ box.innerHTML = '<div class="empty-hint">No live changes yet.</div>'; return; }
  box.innerHTML = list.map(function(d){
    var when = d.updatedAt && d.updatedAt.toDate ? d.updatedAt.toDate().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '';
    return '<div class="change-row"><div class="change-sum">' + summarizeDoc(d) + '</div>' +
      '<div class="change-meta">by ' + esc(d.createdByName || d.createdBy || '?') + (when ? ' · ' + esc(when) : '') + (d.note ? ' · “' + esc(d.note) + '”' : '') + '</div>' +
      '<div class="change-actions"><button class="btn btn-sm" data-show="' + d.id + '">Show in timetable</button>' +
      '<button class="btn btn-sm btn-danger" data-del="' + d.id + '">Delete</button></div></div>';
  }).join('');
}
document.getElementById('changesList').addEventListener('click', function(e){
  var b = e.target.closest('button');
  if(!b) return;
  var id = b.getAttribute('data-show') || b.getAttribute('data-del');
  var d = overlay.find(function(x){ return x.id === id; });
  if(!d) return;
  if(b.hasAttribute('data-del')){ perform('Deleted: ' + summarizeDoc(d).replace(/<[^>]+>/g, ''), [opDelete(d)]); return; }
  var base = d.show || d.hide;
  var idxs = studentsOfScope(base.scope);
  if(me.branch && !me.isCreator) idxs = idxs.filter(function(i){ return E.ROSTER[i].branch === me.branch; });
  var tmpId = 'tmp:' + d.id;
  E.UNIT_BY_ID[tmpId] = { id: tmpId, idxs: idxs, mask: E.maskOf(idxs), size: idxs.length, label: scopeLabel(base.scope) };
  var t = base.temporal;
  if(t.type === 'date') state.iso = t.date;
  else if(t.type === 'week') state.iso = t.start;
  else if(t.type === 'recurring'){
    var iso = t.from && t.from > E.todayISO() ? t.from : E.todayISO();
    for(var k=0;k<7 && E.weekdayNameOf(iso) !== t.weekday;k++) iso = E.addDaysISO(iso, 1);
    state.iso = iso;
  }
  picker.set([{ op: 'add', id: tmpId }]);
  setTab('tt');
});

/* ================= tabs ================= */
function setTab(tab){
  state.tab = tab;
  Array.prototype.forEach.call(document.querySelectorAll('#tabs .tab'), function(b){ b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
  showScreen(tab === 'tt' ? 'screen-tt' : 'screen-changes');
  if(tab === 'changes') renderChanges(); else renderView();
}
document.getElementById('tabs').addEventListener('click', function(e){ var b = e.target.closest('.tab'); if(b) setTab(b.getAttribute('data-tab')); });
function showScreen(id){
  document.querySelectorAll('.screen').forEach(function(s){ s.classList.toggle('active', s.id === id); });
}

/* ================= datalists ================= */
(function(){
  document.getElementById('venueList').innerHTML = E.ALL_VENUES.map(function(v){ return '<option value="' + esc(v.name) + '">'; }).join('');
  var subs = {};
  Object.keys(DATA.courseNames || {}).forEach(function(c){ subs[c] = c + ' — ' + DATA.courseNames[c]; });
  Object.keys(DATA.timetable).forEach(function(wd){ DATA.timetable[wd].forEach(function(e){ if(!subs[e.subject]) subs[e.subject] = e.subject + (E.courseName(e.subject) ? ' — ' + E.courseName(e.subject) : ''); }); });
  document.getElementById('subjectList').innerHTML = Object.keys(subs).sort().map(function(c){ return '<option value="' + esc(subs[c]) + '">'; }).join('');
})();

/* ================= auth ================= */
var provider = new GoogleAuthProvider();
provider.setCustomParameters({ hd: 'iitrpr.ac.in' });
document.getElementById('googleBtn').addEventListener('click', function(){
  document.getElementById('signinErr').textContent = '';
  signInWithPopup(auth, provider).catch(function(err){
    document.getElementById('signinErr').textContent = 'Sign-in failed: ' + (err && err.message ? err.message : err);
  });
});
document.getElementById('deniedSignOutBtn').addEventListener('click', function(){ signOut(auth); });
document.getElementById('signOutBtn').addEventListener('click', function(){ signOut(auth); });

// Local preview only (python http.server on localhost): ?preview=ENTRY opens the UI as that BR
// without Google sign-in, to try the view and editor. Firestore still rejects every write from an
// unauthenticated page (see firestore.rules), so nothing can reach live data this way.
var PREVIEW_ENTRY = (function(){
  if(!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return null;
  var p = new URLSearchParams(location.search).get('preview');
  return p ? p.toUpperCase() : null;
})();
onAuthStateChanged(auth, function(user){
  if(!user && PREVIEW_ENTRY) user = { email: PREVIEW_ENTRY + '@iitrpr.ac.in' };
  var signedIn = !!user;
  ['tabs', 'historyBtns', 'meBadge', 'signOutBtn'].forEach(function(id){ document.getElementById(id).style.display = 'none'; });
  if(!signedIn){ me = null; showScreen('screen-signin'); return; }
  var entry = (user.email || '').split('@')[0].toUpperCase();
  var isCreator = entry === CREATOR_ENTRY;
  if(!isCreator && !BR_BRANCH[entry]){
    document.getElementById('deniedText').textContent = entry + ' isn’t on the Branch Rep list yet. If that’s wrong, ask the creator to add you.';
    showScreen('screen-denied');
    document.getElementById('signOutBtn').style.display = '';
    return;
  }
  var roster = DATA.roster[entry];
  me = { entry: entry, name: roster ? E.titleCase(roster.name) : entry, isCreator: isCreator, branch: isCreator ? null : BR_BRANCH[entry] };
  document.getElementById('tabs').style.display = '';
  document.getElementById('historyBtns').style.display = '';
  document.getElementById('signOutBtn').style.display = '';
  var badge = document.getElementById('meBadge');
  badge.style.display = '';
  badge.textContent = (isCreator ? '👑 ' : '⭐ ' + E.bshort(me.branch) + ' BR · ') + me.name.split(' ')[0];
  if(!picker){
    var universe = isCreator ? null : E.UNIT_BY_ID['br:' + me.branch].idxs;
    document.getElementById('pickerSub').textContent = isCreator
      ? 'Tap a kind of student — a division, a group, a lab batch, an HS section — or combine them.'
      : 'Your branch (' + E.bshort(me.branch) + '). Tap a group, a lab batch, an HS section — or combine them. To change something for the whole batch, pick “the whole batch” when saving.';
    var myGroup = roster ? (isCreator ? 'grp:' + roster.academicGroup : (E.UNIT_BY_ID['bg:' + roster.branch + '·' + roster.academicGroup] ? 'bg:' + roster.branch + '·' + roster.academicGroup : 'grp:' + roster.academicGroup)) : null;
    picker = PICKER.mount(document.getElementById('picker'), {
      query: true,   // Advanced set queries too; inside a BR's branch (universe), ¬ means "everyone in my branch except"
      universe: universe,
      initial: myGroup ? [{ op: 'add', id: myGroup }] : [],
      onChange: function(sel){ state.sel = sel; state.ed = null; renderView(); }
    });
    state.sel = picker.get();
  }
  paintHistory();
  setTab(state.tab);
});
// ready: the boot splash (build/splash.html) stays up until Firebase has restored — or ruled out — the Google session, so the
// sign-in screen never stands in for a loader. Firebase calls auth listeners in registration order, so by the time this one
// runs the listener above has already put up the sign-in / denied / BR screen. If Firebase never loads, the splash's own
// 10 s timer lets go.
var bootReleased = false;
onAuthStateChanged(auth, function(){
  if(bootReleased) return;
  bootReleased = true;
  if(typeof window !== 'undefined' && window.__bootDone) window.__bootDone();
});

}
} };

/* 启动页交互：按 catalog.js 渲染 S5 欢迎页侧栏、卡片网格、状态筛选、搜索与主题切换。
   组件类名来自 design-system/tokens，不依赖第三方库。 */
(function(){
  'use strict';
  var C = window.DEVECO_CATALOG;
  var groupsEl = document.getElementById('groups');
  if(!C){ groupsEl.innerHTML='<p class="home-empty">没有找到 site/catalog.js</p>'; return; }

  var $ = function(s,el){ return (el||document).querySelector(s); };
  var esc = function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); };
  var url = function(h){ return encodeURI(h); };
  var SPRITE = 'design-system/icons/sprite.svg';
  var icon = function(id){
    return '<svg class="de-svg-icon" aria-hidden="true"><use href="'+SPRITE+'#'+id+'"/></svg>';
  };
  var ICONS = {
    '全部': 'nu-toolwindow-project',
    key: 'nu-nodes-star',
    basics: 'nu-general-settings',
    ai: 'nu-toolwindow-spark',
    harmony: 'hm-ic-ide-openharmony',
    open: 'nu-nodes-plugin',
    lite: 'hm-ic-ide-cloud',
    requirements: 'hm-ic-ide-label',
    walkthrough: 'nu-general-tool-windows-toolwindowcheckdetails',
    competitors: 'nu-general-tool-windows-toolwindowrgraph',
    developers: 'nu-general-tool-windows-cwmusers',
    'ux-topics': 'nu-toolwindow-find',
    bitfun: 'hm-ic-ide-magic',
    'bifang-system': 'hm-ic-ide-show-component-border',
    collaboration: 'nu-toolwindow-todo',
    system: 'nu-toolwindow-structure',
    materials: 'nu-toolwindow-documentation'
  };
  var VIEW = {
    ready:  { label: '可体验', hint: '可真实交互', tag: 'home-tag-ok' },
    sketch: { label: '原型',   hint: '草图 / 占位', tag: 'home-tag-warn' },
    doc:    { label: '文档',   hint: '白皮书 / 说明', tag: 'home-tag-info' }
  };

  document.title = C.title;
  $('#title').textContent = C.title;
  var all = [];
  C.groups.forEach(function(g){
    g.items = g.items.map(function(it,i){ return {it:it,i:i}; })
      .sort(function(a,b){ return ((b.it.key?1:0)-(a.it.key?1:0)) || (a.i-b.i); })
      .map(function(x){ return x.it; });
    g.items.forEach(function(it){ all.push(it); it._group = g; });
  });

  function thumbHTML(it){
    var t = it.thumb || (it.view==='sketch' ? {type:'sketch'} : {type:'doc',kind:'README'});
    if(t.type==='image'){
      return '<div class="home-hero"><img src="'+url(t.src)+'" alt="" loading="lazy"></div>';
    }
    if(t.type==='doc'){
      return '<div class="home-hero home-hero--doc">'
        + '<span class="de-tag">'+esc(t.kind||'DOC')+'</span>'
        + '<span class="home-skel home-skel--a"></span>'
        + '<span class="home-skel home-skel--b"></span>'
        + '<span class="home-skel home-skel--c"></span>'
        + '<span class="home-skel home-skel--d"></span></div>';
    }
    return '<div class="home-hero home-hero--sketch"><span class="de-tag home-tag-warn">原型 · 待排期</span></div>';
  }

  function card(it){
    var v = it.view || (it.href ? 'ready' : 'sketch'), vinfo = VIEW[v] || VIEW.doc;
    var links = (it.links||[]).map(function(l){ return '<a href="'+url(l.href)+'">'+esc(l.label)+'</a>'; }).join('');
    var text = ((it.no||'')+' '+it.title+' '+(it.subtitle||'')+' '+it.desc+' '+(it.tags||[]).join(' ')+' '+(it.mark||'')+' '+(it.note||'')+' '+(it.author||'')+' '+it._group.title).toLowerCase();
    if(it.key) text += ' 重点 '+String(it.key).toLowerCase();
    var chips = (it.no?'<span class="de-tag">'+esc(it.no)+'</span>':'')
      + (it.key?'<span class="de-tag home-tag-info" title="规划重点">重点</span>':'')
      + (v!=='ready'?'<span class="de-tag '+vinfo.tag+'">'+vinfo.label+'</span>':'');
    return '<article class="home-card" '+(it.no?' id="card-'+esc(it.no)+'"':'')+' data-view="'+v+'" data-key="'+(it.key?'1':'')+'" data-cat="'+esc(it._group.id)+'" data-href="'+(it.href?url(it.href):'')+'" data-text="'+esc(text)+'">'
      + thumbHTML(it)
      + '<div class="home-body">'
      + (chips?'<div class="de-row">'+chips+'</div>':'')
      + '<h3 class="home-title">'+(it.href?'<a href="'+url(it.href)+'">'+esc(it.title)+'</a>':esc(it.title))+'</h3>'
      + (it.author?'<p class="home-sub">研究与方案设计 · '+esc(it.author)+'</p>':'')
      + (links?'<div class="home-links">'+links+'</div>':'')
      + '</div></article>';
  }

  groupsEl.innerHTML = C.groups.map(function(g){
    return '<section class="home-group" id="'+esc(g.id)+'" data-g="'+esc(g.id)+'" data-sec="'+esc(g.section||'')+'">'
      + '<div class="de-row"><h2>'+esc(g.title)+'</h2><span class="home-count" data-cnt></span></div>'
      + '<div class="home-grid">'+g.items.map(card).join('')+'</div></section>';
  }).join('') + '<p class="home-empty" id="empty" hidden>没有匹配的条目</p>';

  groupsEl.addEventListener('click', function(e){
    if(e.target.closest('a')) return;
    var c = e.target.closest('.home-card'); if(!c || !c.dataset.href) return;
    if(window.getSelection && String(window.getSelection())) return;
    window.location.href = c.dataset.href;
  });

  var catsEl = $('#cats'), cat = '全部';
  var navItem = function(id, title, iconId, count, current){
    return '<button type="button" class="de-nav__item" data-cat="'+esc(id)+'"'+(current?' aria-current="page"':'')+'>'
      + icon(iconId)
      + '<span class="de-nav__text">'+esc(title)+'</span>'
      + '<span class="de-counter">'+count+'</span></button>';
  };
  var keyCount = all.filter(function(i){ return i.key; }).length;
  var SECTIONS = C.sections || [];
  var secOf = {}; SECTIONS.forEach(function(s){ secOf[s.id] = s; });
  var secLabel = function(s){
    var n = C.groups.filter(function(g){ return g.section===s.id; }).reduce(function(a,g){ return a+g.items.length; },0);
    return '<div class="de-nav__label" role="button" tabindex="0" data-cat="'+esc(s.id)+'" data-sec="1" aria-pressed="false" title="看「'+esc(s.title)+'」下的全部分类">'
      + '<span>'+esc(s.title)+'</span><span class="de-counter">'+n+'</span></div>';
  };
  catsEl.innerHTML = navItem('全部','全部',ICONS['全部'],all.length,true)
    + (keyCount?navItem('key','规划重点',ICONS.key,keyCount,false):'')
    + C.groups.map(function(g, i){
        var prev = C.groups[i-1];
        var head = (g.section && secOf[g.section] && (!prev || prev.section!==g.section)) ? secLabel(secOf[g.section]) : '';
        return head + navItem(g.id, g.title, ICONS[g.id] || ICONS['全部'], g.items.length, false);
      }).join('');

  function paintNav(){
    catsEl.querySelectorAll('[data-cat]').forEach(function(x){
      var on = x.dataset.cat===cat;
      if(x.classList.contains('de-nav__item')){
        if(on) x.setAttribute('aria-current','page');
        else x.removeAttribute('aria-current');
      } else {
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
  }
  function selectCat(next){
    cat = next;
    paintNav();
    apply();
  }
  catsEl.addEventListener('click', function(e){
    var b = e.target.closest('[data-cat]'); if(!b) return;
    selectCat(b.dataset.cat);
  });
  catsEl.addEventListener('keydown', function(e){
    if(e.key!=='Enter' && e.key!==' ') return;
    var b = e.target.closest('.de-nav__label'); if(!b) return;
    e.preventDefault();
    selectCat(b.dataset.cat);
  });

  var legendEl = $('#legend'), viewFilter = null;
  legendEl.innerHTML = Object.keys(VIEW).map(function(k){
    var v = VIEW[k];
    return '<button type="button" class="de-chip" data-view="'+k+'" aria-pressed="false" title="'+esc(v.hint)+'">'+esc(v.label)+'</button>';
  }).join('');
  legendEl.addEventListener('click', function(e){
    var b = e.target.closest('.de-chip'); if(!b) return;
    var k = b.dataset.view;
    viewFilter = (viewFilter===k) ? null : k;
    legendEl.querySelectorAll('.de-chip').forEach(function(x){
      x.setAttribute('aria-pressed', x.dataset.view===viewFilter ? 'true' : 'false');
    });
    apply();
  });

  var q = '';
  $('#search').addEventListener('input', function(e){ q = e.target.value.trim().toLowerCase(); apply(); });

  function apply(){
    var visibleTotal = 0;
    var sections = groupsEl.querySelectorAll('section.home-group');
    sections.forEach(function(sec){
      var secCat = sec.id, showSection = (cat==='全部' || cat==='key' || cat===secCat || (secOf[cat] && sec.dataset.sec===cat));
      var n = 0;
      sec.querySelectorAll('.home-card').forEach(function(c){
        var ok = showSection && (cat!=='key' || c.dataset.key==='1') && (!viewFilter || c.dataset.view===viewFilter) && (!q || c.dataset.text.indexOf(q)>=0);
        c.hidden = !ok; if(ok) n++;
      });
      sec.hidden = n===0; if(showSection) visibleTotal += n;
      sec.querySelector('[data-cnt]').textContent = n + ' 项';
    });
    $('#section-title').textContent = cat==='全部' ? '全部项目' : cat==='key' ? '规划重点' : secOf[cat] ? secOf[cat].title : (function(){ var g=C.groups.filter(function(g){return g.id===cat})[0]; return g?g.title:'全部项目'; })();
    var totalForCat = cat==='全部' ? all.length : cat==='key' ? keyCount : all.filter(function(i){ return secOf[cat] ? i._group.section===cat : i._group.id===cat; }).length;
    $('#count').textContent = visibleTotal + ' / ' + totalForCat;
    $('#empty').hidden = visibleTotal>0;
  }
  apply();
  var initialCat = Array.from(catsEl.querySelectorAll('[data-cat]')).find(function(b){ return b.dataset.cat === location.hash.slice(1); });
  if(initialCat) selectCat(initialCat.dataset.cat);

  var root = document.documentElement, KEY = 'deveco-launcher-theme';
  function effective(){
    return root.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function paintBtn(){
    var dark = effective()==='dark';
    $('#theme-icon').setAttribute('href', SPRITE+'#'+(dark ? 'hm-ic-ide-light' : 'hm-ic-ide-theme'));
    $('#theme-label').textContent = dark ? '浅色' : '深色';
  }
  $('#theme-btn').addEventListener('click', function(){
    var next = effective()==='dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try{ localStorage.setItem(KEY, next); }catch(e){}
    paintBtn();
  });
  paintBtn();

  var GKEY = 'deveco-guide';
  function guideOn(){ try{ return localStorage.getItem(GKEY)!=='off'; }catch(e){ return true; } }
  function paintGuide(){
    var on = guideOn();
    $('#guide-label').textContent = 'demo 标注：'+(on?'开':'关');
    $('#guide-btn').setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  $('#guide-btn').addEventListener('click', function(){
    try{ localStorage.setItem(GKEY, guideOn()?'off':'on'); }catch(e){}
    paintGuide();
  });
  paintGuide();
})();

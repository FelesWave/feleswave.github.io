/*
 * Renders the Projects page from projects/projects.json.
 * The page also contains the same list as static HTML, so it works without JavaScript.
 * If the JSON loads, it replaces that static list, which makes the JSON the one place to edit.
 */
(function () {
  'use strict';
  var root = document.getElementById('project-groups');
  if (!root || !window.fetch) return;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'category'; }

  function render(data) {
    var cats = (data && data.categories) || [];
    var frag = document.createDocumentFragment();
    var intro = document.getElementById('projects-intro');
    if (intro && typeof data.intro === 'string') intro.textContent = data.intro;
    cats.forEach(function (cat) {
      var id = 'cat-' + slug(cat.name);
      var section = el('section', 'proj-category');
      section.setAttribute('aria-labelledby', id);
      section.appendChild(Object.assign(el('h2', 'proj-category-title', cat.name), { id: id }));
      var list = el('ul', 'proj-grid');
      (cat.projects || []).forEach(function (p) {
        var li = el('li', 'proj-card');
        var links = p.links || [];
        var h = el('h3', 'proj-name');
        if (links.length) {
          var a = el('a', null, p.name);
          a.href = links[0].url;
          h.appendChild(a);
        } else h.textContent = p.name;
        li.appendChild(h);
        if (p.description) li.appendChild(el('p', 'proj-desc', p.description));
        if (links.length) {
          var tags = el('p', 'proj-tags');
          links.forEach(function (l) {
            var t = el('a', 'proj-tag', l.label);
            t.href = l.url;
            var sr = el('span', 'sr-only', ' for ' + p.name);
            t.appendChild(sr);
            tags.appendChild(t);
          });
          li.appendChild(tags);
        }
        list.appendChild(li);
      });
      section.appendChild(list);
      frag.appendChild(section);
    });
    if (cats.length) { root.innerHTML = ''; root.appendChild(frag); }
  }

  fetch('/projects/projects.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(render)
    .catch(function () { /* keep the static list that is already in the page */ });
})();

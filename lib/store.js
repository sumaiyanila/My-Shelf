/* Saving, loading, backup and restore. Data stays in this browser (localStorage). */
(function (w) {
  var KEY = "myshelf.v1";
  function empty() { return { books: [], poems: [] }; }
  function clean(d) {
    var o = empty();
    if (d && Array.isArray(d.books)) o.books = d.books.filter(function (b) { return b && b.id && typeof b.title === "string"; });
    if (d && Array.isArray(d.poems)) o.poems = d.poems.filter(function (p) { return p && p.id && typeof p.text === "string"; });
    return o;
  }
  w.Shelf = w.Shelf || {};
  w.Shelf.store = {
    load: function () { try { var r = localStorage.getItem(KEY); return r ? clean(JSON.parse(r)) : empty(); } catch (e) { return empty(); } },
    save: function (s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } },
    exportJSON: function (s) { return JSON.stringify({ app: "My Shelf", version: 1, books: s.books, poems: s.poems }, null, 2); },
    parse: function (text) { try { var d = JSON.parse(text); return (d && (d.books || d.poems)) ? clean(d) : null; } catch (e) { return null; } },
    merge: function (s, inc) {
      var n = 0;
      ["books", "poems"].forEach(function (k) {
        var have = {}; s[k].forEach(function (x) { have[x.id] = 1; });
        inc[k].forEach(function (x) { if (!have[x.id]) { s[k].push(x); n++; } });
      });
      return n;
    }
  };
})(window);

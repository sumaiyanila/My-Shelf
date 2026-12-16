/* Small helpers shared by the app. */
(function (w) {
  w.Shelf = w.Shelf || {};
  w.Shelf.util = {
    $: function (id) { return document.getElementById(id); },
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    uid: function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); },
    hearts: function (n) {
      var h = "";
      for (var i = 1; i <= 5; i++) h += '<span class="' + (i <= n ? "" : "off") + '">\u2665</span>';
      return '<span class="love" aria-label="Love ' + n + ' of 5">' + h + "</span>";
    }
  };
})(window);

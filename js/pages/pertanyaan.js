(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.pertanyaan = function () {
    const A = window.BALAPApp, msgs = A.chatLoad();
    return '<section class="card"><h2>' + A.ic('chat') + 'Pertanyaan pengunjung</h2><p class="card-sub">Pertanyaan pengunjung dan balasan panitia.</p><div class="thread" id="thread">' +
      (msgs.length ? msgs.map(m => A.msgHtml(m, 'panitia')).join('') : '<p class="empty">Belum ada pertanyaan.</p>') +
      '</div><form class="form" id="replyForm" style="margin-top:16px"><div class="field" style="flex:1 1 280px"><label for="rText">Balasan</label><input id="rText" required maxlength="300" autocomplete="off"></div><button class="btn" type="submit">' + A.ic('send', 18) + 'Kirim</button></form></section>';
  };
})();

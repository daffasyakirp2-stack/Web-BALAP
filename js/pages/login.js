(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.login = function () {
    const A = window.BALAPApp;
    return '<section class="card" style="max-width:520px;margin:auto;width:100%"><h2>' + A.ic('user') + 'Masuk dashboard internal</h2><p class="card-sub">Halaman publik tetap dapat dibuka tanpa login.</p>' +
      '<form class="form" id="loginForm"><div class="field" style="flex-basis:100%"><label for="loginUser">Nama pengguna</label><input id="loginUser" autocomplete="username" required></div><div class="field" style="flex-basis:100%"><label for="loginPass">Kata sandi</label><input id="loginPass" type="password" autocomplete="current-password" required></div><button class="btn" type="submit">Masuk</button></form>' +
      '<p class="card-sub" style="margin-top:16px">Akun demo: <b>admin</b> / <b>admin123</b> atau <b>panitia</b> / <b>panitia123</b>.</p></section>';
  };
})();

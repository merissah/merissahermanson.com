<?php
// Sign-in page for the password-protected case studies (/work/).
//
// It checks the password against the password file on the server (made with
// htpasswd -B, see README) and, if it matches, sets the work_auth cookie that
// work/.htaccess looks for. Both the password file's path and the cookie value
// are read from the .htaccess next to this file (deploy.sh fills them in), so
// this file holds no secrets.

declare(strict_types=1);

header('X-Robots-Tag: noindex, nofollow, noarchive');
header('Cache-Control: private, no-store');
header('X-Frame-Options: DENY');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

$base = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/') . '/';   // /work/

// Settings from .htaccess
$htaccess = @file_get_contents(__DIR__ . '/.htaccess');
$token = ($htaccess !== false && preg_match('/work_auth=([0-9a-f]{64})\b/', $htaccess, $m)) ? $m[1] : '';
$passwordFile = ($htaccess !== false && preg_match('/^# password-file: (\/\S+)$/m', $htaccess, $m)) ? $m[1] : '';
if ($token === '' || $passwordFile === '' || !is_readable($passwordFile)) {
    http_response_code(503);
    exit('The case studies are not available right now.');
}

// Where to go after signing in: only an address inside /work/
$next = (string)($_GET['next'] ?? $_POST['next'] ?? '');
if (!preg_match('#^[A-Za-z0-9/_.\-]*$#', $next) || str_contains($next, '..') || str_starts_with($next, '/')) {
    $next = '';
}
$destination = $base . $next;

$secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
$cookie = ['path' => $base, 'secure' => $secure, 'httponly' => true, 'samesite' => 'Lax'];

// The public site's hint that this browser is signed in (see src/workSignIn.js).
// The /work/ app sets it; this page clears it whenever the visitor isn't signed in.
$clearHint = fn () => setcookie('work_signed_in', '', ['expires' => time() - 3600, 'path' => '/', 'secure' => $secure, 'samesite' => 'Lax']);

if (isset($_GET['logout'])) {
    setcookie('work_auth', '', ['expires' => time() - 3600] + $cookie);
    $clearHint();
    header('Location: ' . $base . 'login.php', true, 303);
    exit;
}

if (hash_equals($token, (string)($_COOKIE['work_auth'] ?? ''))) {
    header('Location: ' . $destination, true, 303);
    exit;
}
$clearHint();

function password_matches(string $file, string $password): bool
{
    // Any login name in the file works; visitors only type the password.
    foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        $hash = substr($line, strpos($line, ':') + 1);
        if (str_starts_with($hash, '$2y$') && password_verify($password, $hash)) {
            return true;
        }
    }
    return false;
}

$failed = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $password = (string)($_POST['password'] ?? '');
    if ($password !== '' && strlen($password) <= 200 && password_matches($passwordFile, $password)) {
        setcookie('work_auth', $token, ['expires' => time() + 30 * 24 * 3600] + $cookie);
        header('Location: ' . $destination, true, 303);
        exit;
    }
    sleep(1);   // slow down guessing
    $failed = true;
    http_response_code(401);
}

$h = fn (string $s): string => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Case studies | Merissa Hermanson</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <link rel="icon" href="/static/images/favicon/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="/static/images/favicon/favicon.svg">
  <link href="https://fonts.googleapis.com/css2?family=Allison&family=Inter:wght@200;400;500;600&family=Quicksand:wght@500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    html, body { height: 100%; margin: 0; }
    body {
      display: flex;
      flex-direction: column;
      background: radial-gradient(ellipse at 70% 0%, rgba(122, 106, 238, 0.18), transparent 60%), #0d1820;
      color: #cfd6e0;
      font-family: Inter, system-ui, sans-serif;
      letter-spacing: -0.01em;
    }
    header { padding: 14px 28px; border-bottom: 1px solid rgba(207, 214, 224, 0.08); }
    .logo { display: inline-flex; align-items: center; gap: 12px; color: #fff; text-decoration: none; }
    .logo img { width: 40px; height: 40px; }
    .logo-name { display: block; font-family: Allison, cursive; font-size: 30px; line-height: 0.9; }
    .logo-title { display: block; font-family: Quicksand, sans-serif; font-size: 13px; letter-spacing: 0.3em; }
    main { flex: 1; display: flex; align-items: center; justify-content: center; padding: 48px 20px; }
    .card {
      width: 100%;
      max-width: 420px;
      padding: 40px;
      border: 1px solid rgba(207, 214, 224, 0.08);
      border-radius: 8px;
      background: #1b2730;
    }
    .eyebrow {
      margin: 0 0 12px;
      color: #798a99;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    h1 { margin: 0 0 12px; color: #fff; font-size: 34px; font-weight: 200; line-height: 1.2; }
    p.lede { margin: 0 0 28px; font-size: 15px; line-height: 24px; }
    label {
      display: block;
      margin-bottom: 8px;
      color: #798a99;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    input[type=password] {
      width: 100%;
      padding: 12px 14px;
      border: 1px solid rgba(207, 214, 224, 0.2);
      border-radius: 6px;
      background: #0d1820;
      color: #fff;
      font: inherit;
      font-size: 16px;
    }
    input[type=password]:focus { outline: none; border-color: #7A6AEE; box-shadow: 0 0 0 3px rgba(122, 106, 238, 0.3); }
    .error { margin: 10px 0 0; color: #ff9b9b; font-size: 14px; }
    button {
      width: 100%;
      margin-top: 24px;
      padding: 12px 20px;
      border: 0;
      border-radius: 6px;
      background: #7A6AEE;
      color: #fff;
      font: inherit;
      font-weight: 500;
      cursor: pointer;
    }
    button:hover, button:focus-visible { background: #8b7cf2; }
    button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    .back { display: inline-block; margin-top: 20px; color: #798a99; font-size: 14px; text-decoration: none; }
    .back:hover { color: #fff; }
    @media (max-width: 480px) { .card { padding: 28px 22px; } h1 { font-size: 28px; } }
  </style>
</head>
<body>
  <header>
    <a class="logo" href="/">
      <img src="/static/images/favicon/favicon.svg" alt="">
      <span><span class="logo-name">Merissa Hermanson</span><span class="logo-title">Design Leader</span></span>
    </a>
  </header>
  <main>
    <form class="card" method="post" action="<?= $h($base . 'login.php') ?>">
      <p class="eyebrow">Password protected</p>
      <h1>Case studies</h1>
      <p class="lede">These studies cover work that is not public. Enter the password you were given to view them.</p>
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus
        <?= $failed ? 'aria-invalid="true" aria-describedby="error"' : '' ?>>
      <?php if ($failed): ?>
        <p class="error" id="error" role="alert">That password didn't work. Try again.</p>
      <?php endif; ?>
      <input type="hidden" name="next" value="<?= $h($next) ?>">
      <button type="submit">View case studies</button>
      <a class="back" href="/">← Back to home</a>
    </form>
  </main>
</body>
</html>

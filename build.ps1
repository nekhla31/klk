# =====================================================================
#  VAN PRINT - static site builder (Windows PowerShell 5.1+)
#  Edit pages in  src\es\*.html  and  src\fr\*.html  , then run:
#     powershell -ExecutionPolicy Bypass -File build.ps1
#  Output: *.html in the root (Spanish), fr\*.html (French),
#          sitemap.xml and robots.txt
# =====================================================================
$ErrorActionPreference = 'Stop'
$Root = $PSScriptRoot

# ------------------------- CONFIG ------------------------------------
$SiteUrl   = 'https://nekhla31.github.io/klk'   # <-- site address (no trailing slash). Change it if you buy a domain
$BasePath  = '/klk/'                            # <-- path of the site on the server ('/' if you use your own domain)
$WaNumber  = '212656905906'               # WhatsApp number, digits only
$Instagram = 'https://www.instagram.com/van.print1/'
# ---------------------------------------------------------------------

$Utf8  = New-Object System.Text.UTF8Encoding($false)
$Today = Get-Date -Format 'yyyy-MM-dd'

$IconWa = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z"/></svg>'
$IconIg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.12a5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.12-1.38 5.86 5.86 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"/></svg>'

function Read-Utf8([string]$path) { [IO.File]::ReadAllText($path, $Utf8) }
function Write-Utf8([string]$path, [string]$text) {
  $dir = Split-Path $path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
  [IO.File]::WriteAllText($path, $text, $Utf8)
}
function Json-Esc([string]$s) {
  $s = $s -replace '<[^>]+>', ' '
  $s = [Net.WebUtility]::HtmlDecode($s)
  $s = ($s -replace '\s+', ' ').Trim()
  return $s.Replace('\', '\\').Replace('"', '\"')
}
function Page-Url([string]$lang, [string]$file) {
  if ($lang -eq 'es') { $base = "$SiteUrl/" } else { $base = "$SiteUrl/fr/" }
  if ($file -eq 'index.html') { return $base }
  return $base + $file
}

$Sitemap = New-Object System.Collections.Generic.List[string]
$count = 0

foreach ($lang in @('es', 'fr')) {
  $layout = Read-Utf8 (Join-Path $Root "src\_layout-$lang.html")
  foreach ($f in (Get-ChildItem (Join-Path $Root "src\$lang") -Filter *.html)) {
    $raw = Read-Utf8 $f.FullName
    $m = [regex]::Match($raw, '^\s*<!--(.*?)-->', 'Singleline')
    $meta = @{}
    foreach ($line in ($m.Groups[1].Value -split "`r?`n")) {
      if ($line -match '^\s*([a-z_]+)\s*:\s*(.+?)\s*$') { $meta[$Matches[1]] = $Matches[2] }
    }
    $body = $raw.Substring($m.Index + $m.Length).Trim()
    $name = $f.Name
    $isAbs = $meta.ContainsKey('abs')

    # relative prefix to /assets and to the other language
    if ($isAbs) {
      $prefix = $BasePath
      if ($lang -eq 'es') { $otherRel = $BasePath + 'fr/' } else { $otherRel = $BasePath }
    } elseif ($lang -eq 'es') { $prefix = ''; $otherRel = 'fr/' }
    else { $prefix = '../'; $otherRel = '../' }

    $alt = $meta['alt']; if (-not $alt) { $alt = 'index.html' }
    $canon = Page-Url $lang $name
    if ($lang -eq 'es') { $esUrl = $canon; $frUrl = Page-Url 'fr' $alt }
    else { $frUrl = $canon; $esUrl = Page-Url 'es' $alt }
    $hreflang = "<link rel=""alternate"" hreflang=""es"" href=""$esUrl"">`n<link rel=""alternate"" hreflang=""fr"" href=""$frUrl"">`n<link rel=""alternate"" hreflang=""x-default"" href=""$esUrl"">"

    $robots = 'index, follow, max-image-preview:large'
    if ($meta['robots']) { $robots = $meta['robots'] }

    # ---- automatic structured data ----
    $extra = ''
    $faqs = [regex]::Matches($body, '<details class="faq-item">\s*<summary>(.*?)</summary>(.*?)</details>', 'Singleline')
    if ($faqs.Count -gt 0) {
      $items = @()
      foreach ($q in $faqs) {
        $items += '{"@type":"Question","name":"' + (Json-Esc $q.Groups[1].Value) + '","acceptedAnswer":{"@type":"Answer","text":"' + (Json-Esc $q.Groups[2].Value) + '"}}'
      }
      $extra += '<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[' + ($items -join ',') + ']}</script>' + "`n"
    }
    $og = 'website'
    if ($meta['type'] -eq 'article') {
      $og = 'article'
      $extra += '<script type="application/ld+json">{"@context":"https://schema.org","@type":"BlogPosting","headline":"' + (Json-Esc $meta['headline']) + '","description":"' + (Json-Esc $meta['description']) + '","datePublished":"' + $meta['date'] + '","dateModified":"' + $meta['date'] + '","inLanguage":"' + $lang + '","mainEntityOfPage":"' + $canon + '","image":"' + $SiteUrl + '/assets/img/logo.png","author":{"@type":"Organization","name":"VAN PRINT","url":"' + $SiteUrl + '/"},"publisher":{"@type":"Organization","name":"VAN PRINT","logo":{"@type":"ImageObject","url":"' + $SiteUrl + '/assets/img/logo.png"}}}</script>' + "`n"
    }
    if ($meta['service']) {
      $extra += '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Service","name":"' + (Json-Esc $meta['service']) + '","description":"' + (Json-Esc $meta['description']) + '","areaServed":[{"@type":"City","name":"Valencia"},{"@type":"Country","name":"Spain"}],"provider":{"@type":"LocalBusiness","name":"VAN PRINT","url":"' + $SiteUrl + '/"},"url":"' + $canon + '"}</script>' + "`n"
    }

    # ---- assemble ----
    $html = $layout.Replace('{{CONTENT}}', $body)
    if ($meta['nav']) { $html = $html.Replace('{{NAV_' + $meta['nav'] + '}}', 'active') }
    $html = [regex]::Replace($html, '\{\{NAV_[a-z]+\}\}', '')

    $map = [ordered]@{
      '{{TITLE}}'      = $meta['title']
      '{{DESC}}'       = $meta['description']
      '{{CANONICAL}}'  = $canon
      '{{HREFLANG}}'   = $hreflang
      '{{ROBOTS}}'     = $robots
      '{{OG_TYPE}}'    = $og
      '{{EXTRA_HEAD}}' = $extra
      '{{ALT_HREF}}'   = $otherRel + $alt
      '{{ICON_WA}}'    = $IconWa
      '{{ICON_IG}}'    = $IconIg
      '{{WA}}'         = "https://wa.me/$WaNumber"
      '{{IG}}'         = $Instagram
      '{{SITE}}'       = $SiteUrl
      '{{YEAR}}'       = (Get-Date).Year.ToString()
      '{{P}}'          = $prefix
      '{{BASE}}'       = $BasePath
    }
    foreach ($k in $map.Keys) { $html = $html.Replace($k, [string]$map[$k]) }

    # WhatsApp: bake the pre-filled message into every static link (works even without JavaScript)
    $html = [regex]::Replace($html, 'href="https://wa\.me/(\d+)" data-wa="([^"]*)"', [System.Text.RegularExpressions.MatchEvaluator] {
      param($wm)
      $msg = [Net.WebUtility]::HtmlDecode($wm.Groups[2].Value)
      $url = 'https://wa.me/' + $wm.Groups[1].Value
      if ($msg) { $url += '?text=' + [Uri]::EscapeDataString($msg) }
      return 'href="' + $url + '" target="_blank" rel="noopener noreferrer" data-wa="' + $wm.Groups[2].Value + '"'
    })

    if ($lang -eq 'es') { $out = Join-Path $Root $name } else { $out = Join-Path $Root "fr\$name" }
    Write-Utf8 $out $html
    $count++

    if ($robots -notmatch 'noindex') {
      $Sitemap.Add("  <url><loc>$canon</loc><lastmod>$Today</lastmod><xhtml:link rel=""alternate"" hreflang=""es"" href=""$esUrl""/><xhtml:link rel=""alternate"" hreflang=""fr"" href=""$frUrl""/></url>")
    }
  }
}

$xml = "<?xml version=""1.0"" encoding=""UTF-8""?>`n<urlset xmlns=""http://www.sitemaps.org/schemas/sitemap/0.9"" xmlns:xhtml=""http://www.w3.org/1999/xhtml"">`n" + ($Sitemap -join "`n") + "`n</urlset>`n"
Write-Utf8 (Join-Path $Root 'sitemap.xml') $xml
Write-Utf8 (Join-Path $Root 'robots.txt') "User-agent: *`nAllow: /`n`nSitemap: $SiteUrl/sitemap.xml`n"

Write-Host "OK: $count pages built, $($Sitemap.Count) URLs in sitemap.xml"

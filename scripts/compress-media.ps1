# Compresses the original media (not committed) into web-sized copies under source/media-web.
# Originals:  media/audio/track-NN.mp3, media/video/Video/CGtoIELTS-video-NN.mp4
# Output:     source/media-web/audio/track-NN.mp3 (64 kbps mono), source/media-web/video/video-NN.mp4 (720p, ~650 kbps)
# The output is local-only; it is uploaded to Supabase Storage so only approved, logged-in users can play it.
# Usage:      powershell -File scripts/compress-media.ps1 [-Force]
param([switch]$Force)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$ffmpeg = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ffmpeg) { $ffmpeg = 'C:\Program Files\ffmpeg-8.1.1-essentials_build\bin\ffmpeg.exe' }

$audioOut = Join-Path $root 'source\media-web\audio'
$videoOut = Join-Path $root 'source\media-web\video'
New-Item -ItemType Directory -Force $audioOut, $videoOut | Out-Null

Get-ChildItem (Join-Path $root 'media\audio') -Filter 'track-*.mp3' | ForEach-Object {
  $dest = Join-Path $audioOut $_.Name
  if ($Force -or -not (Test-Path $dest)) {
    & $ffmpeg -hide_banner -loglevel error -y -i $_.FullName -map_metadata -1 -ac 1 -ar 44100 -b:a 64k $dest
    Write-Output "audio  $($_.Name)"
  }
}

Get-ChildItem (Join-Path $root 'media\video\Video') -Filter '*.mp4' | ForEach-Object {
  if ($_.Name -match 'video-(\d+)\.mp4$') {
    $name = 'video-{0:D2}.mp4' -f [int]$Matches[1]
    $dest = Join-Path $videoOut $name
    if ($Force -or -not (Test-Path $dest)) {
      & $ffmpeg -hide_banner -loglevel error -y -i $_.FullName -map_metadata -1 `
        -c:v libx264 -preset slow -crf 28 -maxrate 800k -bufsize 1600k -vf "scale=-2:'min(720,ih)'" -pix_fmt yuv420p `
        -c:a aac -b:a 64k -ac 1 -movflags +faststart $dest
      Write-Output "video  $name"
    }
  }
}

$size = (Get-ChildItem (Join-Path $root 'source\media-web') -Recurse -File | Measure-Object Length -Sum).Sum / 1MB
Write-Output ("Done. source/media-web = {0:N0} MB" -f $size)

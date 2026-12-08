# Maakt van een eigen filmpje een lichte webversie (zonder geluid) voor een raam van het drieluik.
# Gebruik (in PowerShell, vanuit de map website):
#   .\gereedschap\video-maken.ps1 -Bron "beeld\film.mov" -Naam restaurant-film -Start 5 -Duur 8
# Resultaat in beeld\web\: NAAM.mp4 (H.264), NAAM.webm (VP9) en NAAM-poster.webp.
# Drie ramen spelen tegelijk, dus per film klein houden: 6-10 sec, ongeveer 1 MB.

param(
  [Parameter(Mandatory = $true)][string]$Bron,
  [Parameter(Mandatory = $true)][string]$Naam,  # bijv. restaurant-film, spelen-film, bar-film
  [double]$Start = 0,     # vanaf welke seconde
  [double]$Duur = 8,      # hoe lang (6-10 sec)
  [int]$Hoogte = 720,     # hoogte in pixels; een raam is hoog en smal, dus de hoogte telt
  [double]$MB = 1.2       # doelgrootte per bestand
)

$ErrorActionPreference = "Stop"
$uit = Join-Path $PSScriptRoot "..\beeld\web"
$kbps = [int]($MB * 8 * 1024 / $Duur)
$filter = "scale=-2:${Hoogte},fps=25"

ffmpeg -y -ss $Start -t $Duur -i $Bron -vf $filter -an -c:v libx264 -preset slow -b:v "${kbps}k" -maxrate "$([int]($kbps*1.3))k" -bufsize "$($kbps*2)k" -pix_fmt yuv420p -movflags +faststart "$uit\$Naam.mp4"
ffmpeg -y -ss $Start -t $Duur -i $Bron -vf $filter -an -c:v libvpx-vp9 -b:v "$([int]($kbps*0.8))k" -deadline good -cpu-used 2 -row-mt 1 "$uit\$Naam.webm"
ffmpeg -y -ss $Start -i $Bron -vf "scale=-2:${Hoogte}" -frames:v 1 -c:v libwebp -quality 72 "$uit\$Naam-poster.webp"

Get-ChildItem "$uit\$Naam*" | Select-Object Name, @{n = "MB"; e = { [math]::Round($_.Length / 1MB, 2) } }

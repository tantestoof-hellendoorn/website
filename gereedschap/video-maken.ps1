# Maakt van een eigen filmpje de hero-video voor de homepage.
# Gebruik (in PowerShell, vanuit de map website):
#   .\gereedschap\video-maken.ps1 -Bron "C:\pad\naar\film.mov" -Start 5 -Duur 15
# Resultaat in beeld\: hero.mp4 (H.264), hero.webm (VP9) en hero-poster.jpg, zonder geluid, doel 3-5 MB.

param(
  [Parameter(Mandatory = $true)][string]$Bron,
  [double]$Start = 0,     # vanaf welke seconde
  [double]$Duur = 15,     # hoe lang (10-20 sec)
  [int]$Breedte = 1600    # breedte in pixels; 1600 is scherp genoeg en blijft licht
)

$ErrorActionPreference = "Stop"
$uit = Join-Path $PSScriptRoot "..\beeld"
# Bitrate zo kiezen dat het bestand rond 4 MB uitkomt
$kbps = [int](4 * 8 * 1024 / $Duur)
$filter = "scale=${Breedte}:-2,fps=25"

ffmpeg -y -ss $Start -t $Duur -i $Bron -vf $filter -an -c:v libx264 -preset slow -b:v "${kbps}k" -maxrate "$([int]($kbps*1.3))k" -bufsize "$($kbps*2)k" -pix_fmt yuv420p -movflags +faststart "$uit\hero.mp4"
ffmpeg -y -ss $Start -t $Duur -i $Bron -vf $filter -an -c:v libvpx-vp9 -b:v "$([int]($kbps*0.8))k" -deadline good -cpu-used 2 -row-mt 1 "$uit\hero.webm"
ffmpeg -y -ss $Start -i $Bron -vf "scale=${Breedte}:-2" -frames:v 1 -q:v 4 "$uit\hero-poster.jpg"

Get-ChildItem "$uit\hero*" | Select-Object Name, @{n = "MB"; e = { [math]::Round($_.Length / 1MB, 2) } }

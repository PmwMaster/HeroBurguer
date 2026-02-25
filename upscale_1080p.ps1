# Script para Redimensionar Frames para 1080p (Redimensionamento Técnico)
# Requer PowerShell (já vem no Windows)

$sourcePath = ".\imagens\hero-sequence"
$targetWidth = 1920
$targetHeight = 1080

Add-Type -AssemblyName System.Drawing

Get-ChildItem -Path $sourcePath -Filter *.jpg | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    $newImg = New-Object System.Drawing.Bitmap($targetWidth, $targetHeight)
    $graphics = [System.Drawing.Graphics]::FromImage($newImg)
    
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    
    $graphics.DrawImage($img, 0, 0, $targetWidth, $targetHeight)
    
    $img.Dispose()
    $graphics.Dispose()
    
    $newImg.Save($_.FullName, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $newImg.Dispose()
    
    Write-Host "Processado: $($_.Name)" -ForegroundColor Cyan
}

Write-Host "Concluído! Todos os frames foram redimensionados para 1080p." -ForegroundColor Green

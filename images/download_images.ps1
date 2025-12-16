# download_images.ps1
# Downloads a set of royalty-free placeholder images into the current images/ folder.
# Run in PowerShell from the medical-website/images folder:
#   pwsh .\download_images.ps1

$images = @(
    @{url = 'https://picsum.photos/id/1011/1600/900'; out='photo-about.jpg'},
    @{url = 'https://picsum.photos/id/1005/800/1000'; out='doc1.jpg'},
    @{url = 'https://picsum.photos/id/1001/800/1000'; out='doc2.jpg'},
    @{url = 'https://picsum.photos/id/1003/800/1000'; out='doc3.jpg'},
    @{url = 'https://picsum.photos/id/1015/1200/800'; out='service1.jpg'},
    @{url = 'https://picsum.photos/id/1025/1200/800'; out='service2.jpg'},
    @{url = 'https://picsum.photos/id/1035/1200/800'; out='service3.jpg'}
)

Write-Host "Starting download of $($images.Count) images..."
foreach($img in $images){
    $outPath = Join-Path $PSScriptRoot $img.out
    Write-Host "Downloading $($img.url) -> $outPath"
    try{
        Invoke-WebRequest -Uri $img.url -OutFile $outPath -UseBasicParsing
    } catch {
        Write-Warning "Failed to download $($img.url): $_"
    }
}
Write-Host "Done. Images saved to $PSScriptRoot"
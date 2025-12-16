Medical Website (workspace)

This workspace contains a small static medical website. If images are missing or you want higher-quality photos, run the included script in the `images/` folder to download sample photos.

PowerShell (Windows):

```powershell
cd path\to\medical-website\images
pwsh .\download_images.ps1
```

This will create files like `photo-about.jpg`, `doc1.jpg`, `service1.jpg` which the HTML pages reference.

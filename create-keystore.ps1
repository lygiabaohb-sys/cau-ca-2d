$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

# 1. Find keytool (or offer winget install)
$keytool = (Get-Command keytool -ErrorAction SilentlyContinue).Source
if (-not $keytool) {
    $candidates = Get-ChildItem "C:\Program Files\Eclipse Adoptium", "C:\Program Files\Java" -Recurse -Filter "keytool.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($candidates) { $keytool = $candidates.FullName }
}
if (-not $keytool) {
    Write-Host "[!] Chua tim thay keytool (JDK 17). Dang cai Eclipse Temurin JDK 17 bang winget..."
    winget install --id EclipseAdoptium.Temurin.17.JDK -e --source winget
    Write-Host "[!] Cai xong JDK 17, hay mo lai PowerShell moi va chay lai script nay!"
    exit 1
}

$keystorePath = Join-Path $PSScriptRoot "release.keystore"
if (Test-Path $keystorePath) {
    Write-Host "[i] Da ton tai $keystorePath — dung lai file nay (khong ghi de)."
} else {
    $pass = Read-Host "Nhap mat khau cho Keystore (it nhat 6 ky tu, nho luu lai!)"
    & $keytool -genkey -v `
        -keystore $keystorePath `
        -alias cauca2d `
        -keyalg RSA `
        -keysize 2048 `
        -validity 10000 `
        -storepass $pass `
        -keypass $pass `
        -dname "CN=Can Thu Mien Que, OU=Game, O=lygiabaohb, L=Vietnam, S=VN, C=VN"
}

$b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($keystorePath))
$b64 | Set-Clipboard
Write-Host ""
Write-Host "=== HOAN TAT TAO KEYSTORE ==="
Write-Host "File keystore: $keystorePath (LUU BACKUP FILE NAY, KHONG UP LEN GITHUB!)"
Write-Host "Chuoi KEYSTORE_BASE64 da duoc COPY SAN vao Clipboard (Ctrl+V)."
Write-Host ""
Write-Host "Vao: https://github.com/lygiabaohb-sys/cau-ca-2d/settings/secrets/actions"
Write-Host "Them 4 Repository Secrets:"
Write-Host "  1. KEYSTORE_BASE64   -> Dan (Ctrl+V) chuoi trong clipboard"
Write-Host "  2. KEYSTORE_PASSWORD -> Mat khau ban vua nhap"
Write-Host "  3. KEY_ALIAS         -> cauca2d"
Write-Host "  4. KEY_PASSWORD      -> Mat khau ban vua nhap"

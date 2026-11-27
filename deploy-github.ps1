# GitHub 배포 스크립트
# 사용법: 이 파일을 D:\work1116\web 폴더에서 PowerShell로 실행하세요
# PowerShell: .\deploy-github.ps1 -RepoUrl https://github.com/YOUR_USERNAME/YOUR_REPO.git

param(
    [Parameter(Mandatory=$true)]
    [string]$RepoUrl
)

Write-Host "🚀 GitHub Pages 배포 시작..." -ForegroundColor Cyan

# Git 경로 확인
$gitPaths = @(
    "C:\Program Files\Git\cmd\git.exe",
    "C:\Program Files (x86)\Git\cmd\git.exe",
    "$env:LOCALAPPDATA\Programs\Git\cmd\git.exe"
)
$gitExe = $gitPaths | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $gitExe) {
    Write-Host "❌ Git이 설치되어 있지 않습니다." -ForegroundColor Red
    Write-Host "   👉 https://git-scm.com/download/win 에서 Git을 설치하세요." -ForegroundColor Yellow
    Write-Host "   설치 후 PowerShell을 재시작하고 이 스크립트를 다시 실행하세요." -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Git 발견: $gitExe" -ForegroundColor Green
Set-Alias git $gitExe

Set-Location $PSScriptRoot

# Git 초기화
if (-not (Test-Path ".git")) {
    & $gitExe init
    Write-Host "✅ Git 저장소 초기화 완료" -ForegroundColor Green
} else {
    Write-Host "ℹ️  Git 저장소 이미 존재함" -ForegroundColor Cyan
}

# 사용자 정보 확인
$userName = & $gitExe config user.name
$userEmail = & $gitExe config user.email
if (-not $userName) {
    $userName = Read-Host "Git 사용자 이름을 입력하세요"
    & $gitExe config user.name $userName
}
if (-not $userEmail) {
    $userEmail = Read-Host "Git 이메일을 입력하세요"
    & $gitExe config user.email $userEmail
}

# 모든 파일 추가 및 커밋
& $gitExe add .
$status = & $gitExe status --porcelain
if ($status) {
    & $gitExe commit -m "초기 커밋: 대학 AI 활용 윤리 가이드라인 인터랙티브 웹페이지 + 모션그래픽 영상"
    Write-Host "✅ 커밋 완료" -ForegroundColor Green
} else {
    Write-Host "ℹ️  변경 사항 없음" -ForegroundColor Cyan
}

# 원격 저장소 연결
$remotes = & $gitExe remote
if ($remotes -notcontains "origin") {
    & $gitExe remote add origin $RepoUrl
    Write-Host "✅ 원격 저장소 연결: $RepoUrl" -ForegroundColor Green
} else {
    & $gitExe remote set-url origin $RepoUrl
    Write-Host "✅ 원격 저장소 URL 업데이트" -ForegroundColor Green
}

# main 브랜치로 변경 후 푸시
& $gitExe branch -M main
& $gitExe push -u origin main --force

Write-Host ""
Write-Host "🎉 배포 완료!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 GitHub Pages 활성화 방법:" -ForegroundColor Yellow
Write-Host "   1. GitHub 저장소 → Settings → Pages" -ForegroundColor White
Write-Host "   2. Source: 'Deploy from a branch'" -ForegroundColor White
Write-Host "   3. Branch: main / (root)" -ForegroundColor White
Write-Host "   4. Save 클릭" -ForegroundColor White
Write-Host "   5. 약 1~2분 후 사이트 활성화" -ForegroundColor White
Write-Host ""
$repoName = ($RepoUrl -split "/")[-1] -replace "\.git$", ""
$userName2 = ($RepoUrl -split "/")[-2]
Write-Host "🌐 예상 URL: https://$userName2.github.io/$repoName/" -ForegroundColor Cyan

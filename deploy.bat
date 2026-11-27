@echo off
chcp 65001 >nul
echo.
echo ========================================
echo  GitHub 배포 도구
echo ========================================
echo.

REM Git 설치 확인
where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [오류] Git이 설치되어 있지 않습니다.
    echo.
    echo 👉 Git 설치: https://git-scm.com/download/win
    echo    설치 후 이 파일을 다시 실행하세요.
    echo.
    pause
    start https://git-scm.com/download/win
    exit /b 1
)

echo [OK] Git 설치 확인됨
echo.
set /p REPO_URL=GitHub 저장소 URL을 입력하세요 (예: https://github.com/user/repo.git): 
echo.

cd /d %~dp0

git init
git add .
git commit -m "초기 커밋: 대학 AI 활용 윤리 가이드라인 인터랙티브 웹페이지 + 모션그래픽 영상"
git remote remove origin 2>nul
git remote add origin %REPO_URL%
git branch -M main
git push -u origin main --force

echo.
echo ========================================
echo  배포 완료! GitHub Pages 설정 방법:
echo ========================================
echo  1. GitHub 저장소 → Settings → Pages
echo  2. Source: Deploy from a branch
echo  3. Branch: main / (root)  →  Save
echo  4. 1-2분 후 사이트 활성화
echo ========================================
echo.
pause

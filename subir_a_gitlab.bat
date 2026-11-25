@echo off
chcp 65001 > nul
echo ==============================================================================
echo        SUBIDA AUTOMATIZADA A GITLAB UPEC (PrintLab 3D)
echo        Repositorio: https://gitlab.upec.edu.ec/GregoryArteaga/printlab-3d
echo ==============================================================================
echo.

:: Verificar si git esta instalado
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [X] Git no esta instalado o no se encuentra en el PATH.
    echo.
    echo Por favor descarga e instala Git rapidamente desde:
    echo https://git-scm.com/download/win
    echo.
    echo O bien puedes arrastrar los archivos directamente en el Web IDE de GitLab:
    echo https://gitlab.upec.edu.ec/GregoryArteaga/printlab-3d
    echo.
    pause
    exit /b
)

echo [1/5] Inicializando repositorio Git local...
if not exist ".git" (
    git init
    git branch -M main
)

echo [2/5] Configurando identificacion de commit...
git config user.name "Gregory Arteaga"
git config user.email "gregory.arteaga@upec.edu.ec"

echo [3/5] Agregando archivos del proyecto...
git add .

echo [4/5] Creando commit oficial...
git commit -m "feat: Implementacion PrintLab 3D Full Stack para evaluacion final UPEC"

echo [5/5] Conectando con https://gitlab.upec.edu.ec/GregoryArteaga/printlab-3d.git...
git remote remove origin >nul 2>nul
git remote add origin https://gitlab.upec.edu.ec/GregoryArteaga/printlab-3d.git

echo.
echo ==============================================================================
echo  A continuacion GitLab te pedira tu usuario institucional y tu clave.
echo  Introduce tu usuario (ej: GregoryArteaga) y tu contraseña de la UPEC.
echo ==============================================================================
echo.

git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo ==============================================================================
    echo  [OK] ¡Proyecto subido con exito a GitLab UPEC!
    echo  Revisalo en: https://gitlab.upec.edu.ec/GregoryArteaga/printlab-3d
    echo ==============================================================================
) else (
    echo [!] Hubo un error al subir. Verifica tus credenciales de GitLab institucional.
)

pause

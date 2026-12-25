@echo off
node "%~dp0app\control.cjs" stop
if errorlevel 1 pause

@echo off
node "%~dp0app\control.cjs"
if errorlevel 1 pause

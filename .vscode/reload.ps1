Add-Type -AssemblyName System.Windows.Forms

$code = @"
using System;
using System.Runtime.InteropServices;
public class WinAPI2 {
    [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
    [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
}
"@
Add-Type -TypeDefinition $code -ErrorAction SilentlyContinue

# Buscar el proceso de Antigravity IDE con ventana principal visible
$procs = Get-Process -Name "Antigravity IDE" -ErrorAction SilentlyContinue | 
         Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero -and $_.MainWindowTitle -ne "" }

if ($procs) {
    $proc = $procs | Select-Object -First 1
    Write-Host "IDE encontrado: $($proc.Name) PID=$($proc.Id) Ventana='$($proc.MainWindowTitle)'"
    
    [WinAPI2]::ShowWindow($proc.MainWindowHandle, 9)   # SW_RESTORE
    Start-Sleep -Milliseconds 500
    [WinAPI2]::SetForegroundWindow($proc.MainWindowHandle)
    Start-Sleep -Milliseconds 800
    
    # Ctrl+Shift+P para abrir la paleta de comandos
    [System.Windows.Forms.SendKeys]::SendWait("^+p")
    Start-Sleep -Milliseconds 800
    
    # Escribir "reload window"
    [System.Windows.Forms.SendKeys]::SendWait("reload window")
    Start-Sleep -Milliseconds 600
    
    # Confirmar con Enter
    [System.Windows.Forms.SendKeys]::SendWait("{ENTER}")
    Write-Host "Reload Window ejecutado correctamente"
} else {
    Write-Host "No se encontro ventana principal activa de Antigravity IDE"
    Get-Process -Name "Antigravity IDE" | Select-Object Id, MainWindowHandle, MainWindowTitle | Format-Table
}

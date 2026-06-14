
const { app, BrowserWindow } = require('electron')

function StartApp() 
{
    const window = new BrowserWindow({
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    })
    window.loadFile('index.html')
    window.webContents.openDevTools();
}

app.whenReady().then(StartApp)

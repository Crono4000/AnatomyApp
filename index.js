
const { app, BrowserWindow } = require('electron')

function StartApp() 
{
    const window = new BrowserWindow({
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    })
    window.loadFile('anatomy_page.html', { query: {animal: "cavalo", file: "teste.json"}})
    window.webContents.openDevTools();
}

app.whenReady().then(StartApp)

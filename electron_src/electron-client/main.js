const { app, BrowserWindow } = require("electron");

function createWindow() {
  const window = new BrowserWindow({
    width: 980,
    height: 720,
    title: "WOTask",
    webPreferences: { contextIsolation: true }
  });
  window.loadURL("http://127.0.0.1:3000");
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

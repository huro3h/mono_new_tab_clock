chrome.commands.onCommand.addListener((command) => {
  if (command !== "toggle-settings") return;
  chrome.runtime.sendMessage({ type: "toggle-settings" }).catch(() => {
  });
});

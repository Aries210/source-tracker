let fileUrl = null;
let endLine = null;
let endColumn = null;

const port = chrome.runtime.connect({ name: 'source-tracker-sidebar' });

port.onMessage.addListener(msg => {
  if (msg.type === 'selectionChanged') {
    fileUrl = msg.url;
    endLine = msg.endLine;
    endColumn = msg.endColumn;
  }
});

document.querySelectorAll('.icon-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    if (!fileUrl) return;
    const url = new URL(fileUrl);
    const host = url.hostname;
    const protocol = url.protocol;
    if ((protocol !== "http:" && protocol !== "https:") ||
        (
          host !== "localhost" &&
          host !== "127.0.0.1" &&
          !host.startsWith("192.")
        )
    ) {
      return;
    }

    const baseUrl = new URL(fileUrl).origin

    let ideUrl = null;

    if (btn.id === 'btn-vscode') {
      ideUrl = '/__open-in-vscode';
    }
    if (btn.id === 'btn-intelliJ-idea') {
      ideUrl = '/__open-in-intelliJ-idea';
    }

    fetch(`${baseUrl}${ideUrl}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileUrl, endLine, endColumn })
    });
  });
});

chrome.devtools.panels.sources.createSidebarPane(
  'Source Tracker',
  sidebar => {
    sidebar.setPage('source-tracker/sidebar.html');
  }
);

let port = null;

chrome.runtime.onConnect.addListener(p => {
  if (p.name === 'source-tracker-sidebar') {
    port = p;
  }
});

chrome.devtools.panels.sources.onSelectionChanged.addListener(
  ({url,startLine, startColumn, endLine, endColumn}) => {
    if (!port) return;
    port.postMessage({
      type: 'selectionChanged',
      url,
      startLine,
      startColumn,
      endLine,
      endColumn
    });
  }
);

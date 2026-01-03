document.getElementById("sourceBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { type: "SCRAPE_CANDIDATE" }, (data) => {
    if (data) {
      chrome.runtime.sendMessage({
        type: "PUSH_CANDIDATE",
        payload: data
      });
    }
  });
});

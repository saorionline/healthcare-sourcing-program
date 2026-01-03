function scrapeCandidate() {
  const name =
    document.querySelector('[data-test="candidate-name"]')?.innerText ||
    document.querySelector('h1')?.innerText ||
    null;

  if (!name) return null;

  return {
    name,
    profileUrl: window.location.href,
    scrapedAt: new Date().toISOString()
  };
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "SCRAPE_CANDIDATE") {
    sendResponse(scrapeCandidate());
  }
});

chrome.runtime.onMessage.addListener(async (msg) => {
  if (msg.type === "PUSH_CANDIDATE") {
    await fetch("https://hook.make.com/YOUR_WEBHOOK", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(msg.payload)
    });
  }
});

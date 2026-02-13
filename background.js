chrome.runtime.onInstalled.addListener(() => {
  console.log('MeetCost extension installed');
  chrome.storage.local.set({ meetings: [] });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getTabInfo') {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      sendResponse({url: tabs[0].url, title: tabs[0].title});
    });
    return true;
  }
});
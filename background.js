

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL("load.html") }, () => {});
});

chrome.runtime.onInstalled.addListener(function(object) {
	if(object.reason == "install"){
	chrome.tabs.create({ url: "https://tombofthemask.com/game/granny/?utm_campaign=ext&utm_medium=newinstall&utm_source=ext_granny"
	
	});
	}
});

if(chrome.runtime.setUninstallURL) {
  chrome.runtime.setUninstallURL('https://tombofthemask.com/category/unblocked-games/?utm_campaign=ext&utm_medium=uninstall&utm_source=ext_granny');
}
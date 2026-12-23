window.addEventListener('ROBLOSECURITY_TOKEN_INTERCEPT', (event) => {
    if (event.detail && event.detail.token) {
        chrome.storage.local.set({ cached_bound_auth_token: event.detail.token });
    }
});

const script = document.createElement('script');
script.src = chrome.runtime.getURL('inject.js');
script.onload = function() {
    this.remove();
};
(document.head || document.documentElement).appendChild(script);

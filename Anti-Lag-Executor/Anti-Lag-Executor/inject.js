(function() {
    const originalFetch = window.fetch;
    window.fetch = async function(...args) {
        try {
            const [resource, config] = args;
            if (config && config.headers) {
                let token = null;
                if (config.headers instanceof Headers) {
                    token = config.headers.get('x-bound-auth-token') || config.headers.get('X-Bound-Auth-Token');
                } else if (typeof config.headers === 'object') {
                    token = config.headers['x-bound-auth-token'] || config.headers['X-Bound-Auth-Token'];
                }
                if (token) {
                    window.dispatchEvent(new CustomEvent('ROBLOSECURITY_TOKEN_INTERCEPT', {
                        detail: { token: token }
                    }));
                }
            }
        } catch (e) {}
        return originalFetch.apply(this, args);
    };
})();

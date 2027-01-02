document.addEventListener('DOMContentLoaded', () => {
    function fallback(value, fallback) {
        return value !== undefined && value !== null ? value : fallback
    }

    // Stored selector values from older versions are ignored by the content script;
    // ignore them here too so the form shows what is actually in use.
    let outdatedSelectors = [
        'main [data-testid=primaryColumn] section[role=region]',
        'h1[role=heading] [href="/home"] svg',
        'main section > h2 + div',
        '[data-app-frame-nav] [aria-label="X"] svg',
    ]

    function selector(value, fallback) {
        return value && ! outdatedSelectors.includes(value) ? value : fallback
    }

    let settings = browser.storage.sync.get(null)

    settings.then((options) => {
        document.querySelector('#setting-updatefrequency').value = fallback(options.settingUpdatefrequency, 15)
        document.querySelector('#setting-logoindicator').checked = fallback(options.settingLogoIndicator, true)
        document.querySelector('#setting-debuglogs').checked = fallback(options.settingDebugLogs, false)

        document.querySelector('#refresh-channel-home').checked = fallback(options.refreshChannelHome, true)
        document.querySelector('#refresh-channel-profile').checked = fallback(options.refreshChannelProfile, true)
        document.querySelector('#refresh-channel-search').checked = fallback(options.refreshChannelSearch, true)
        document.querySelector('#refresh-channel-list').checked = fallback(options.refreshChannelList, true)
        document.querySelector('#refresh-channel-notifications').checked = fallback(options.refreshChannelNotifications, true)
        document.querySelector('#refresh-condition-focus').value = fallback(options.refreshConditionFocus, 'unfocused')
        document.querySelector('#refresh-condition-scrollbar').value = fallback(options.refreshConditionScrollbar, 'top')
        document.querySelector('#refresh-user-mousemovement').checked = fallback(options.refreshConditionMouseMovement, false)

        document.querySelector('#selector-feed').value = selector(options.selectorFeed, 'main section > :is(h1, h2) + div, main [data-testid=primaryColumn] section[role=region]')
        document.querySelector('#selector-status').value = selector(options.selectorStatus, 'a[aria-label="X"] svg, [data-app-frame-nav] [aria-label="X"] svg, h1[role=heading] [href="/home"] svg')
    }, (error) => {
        // Handle errors...
    })
})

document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault()
    
    browser.storage.sync.set({
        settingUpdatefrequency: document.querySelector('#setting-updatefrequency').value,
        settingLogoIndicator: document.querySelector('#setting-logoindicator').checked,
        settingDebugLogs: document.querySelector('#setting-debuglogs').checked,

        refreshChannelHome: document.querySelector('#refresh-channel-home').checked,
        refreshChannelProfile: document.querySelector('#refresh-channel-profile').checked,
        refreshChannelSearch: document.querySelector('#refresh-channel-search').checked,
        refreshChannelList: document.querySelector('#refresh-channel-list').checked,
        refreshChannelNotifications: document.querySelector('#refresh-channel-notifications').checked,
        refreshConditionFocus: document.querySelector('#refresh-condition-focus').value,
        refreshConditionScrollbar: document.querySelector('#refresh-condition-scrollbar').value,
        refreshConditionMouseMovement: document.querySelector('#refresh-user-mousemovement').checked,

        selectorFeed: document.querySelector('#selector-feed').value,
        selectorStatus: document.querySelector('#selector-status').value,
    })
})

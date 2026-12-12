// helper to build 'avdl partial' command with --header flags and output filename option
function buildAvdlCommand(activeHeaders, url) {
    const headerValues = {
        Referer: window.location.href,
        Origin: window.location.origin,
        'User-Agent': navigator.userAgent,
        'Accept-Language': getNativeAcceptLanguage(),
    };

    let flags = '';
    Object.keys(activeHeaders).forEach((header) => {
        if (activeHeaders[header]) {
            flags += ` --header "${header}:${headerValues[header]}"`;
        }
    });

    const pageTitle = getSanitizedTitle();
    return `avdl partial${flags} -o "${pageTitle}.mp4" "${url}"`;
}

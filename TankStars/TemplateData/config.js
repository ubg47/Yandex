
var buildUrl = "Build";
var loaderUrl = buildUrl + "/Release.loader.js";
var config = {
    dataUrl: buildUrl + "/Release.data.br",
    frameworkUrl: buildUrl + "/Release.framework.js.br",
    codeUrl: buildUrl + "/Release.wasm.br",
    streamingAssetsUrl: "StreamingAssets",
    cacheControl: function (url) {
        if (url.match(/[0-9a-f]{32}\.bundle(?:$|[?#])/i)) {
            return "immutable";
        }

        if (url.match(/\.data(?:\.|$|[?#])/i) || url.match(/\.bundle(?:$|[?#])/i)) {
            return "must-revalidate";
        }

        return "no-store";
    },
    companyName: "Playgendary",
productName: "Tank Stars",
productVersion: "2.20.001",
};

/// <reference path="../lib/index.d.ts" />

/*
*/
let player = null;
const url = "../content/manifest.mpd";

(function () {
    player = dashjs.MediaPlayer().create();

    player.updateSettings({
        streaming: {
            abr: {
                autoSwitchBitrate: {
                    video: false
                }
            }
        }
    });

    player.initialize(
        document.querySelector("#videoPlayer"),
        url,
        true
    );

})();
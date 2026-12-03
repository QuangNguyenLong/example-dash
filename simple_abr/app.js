/// <reference path="../lib/index.d.ts" />

/*
*/
let player = null;
const url = "../content/manifest.mpd";

// --- TASK --- //  
// Lab 6.2:
// Run any adaptation method by configuring the player.rules bellow. 
// -------------- // 

(function () {
    player = dashjs.MediaPlayer().create();

    player.updateSettings({
        streaming: {
            abr: {
                autoSwitchBitrate: {
                    video: true
                },
                initialBitrate: {
                    video: 200
                },
                rules: {
                    throughputRule: { active: false },
                    bolaRule: { active: false },
                    insufficientBufferRule: { active: false },
                    switchHistoryRule: { active: false },
                    droppedFramesRule: { active: false },
                    abandonRequestsRule: { active: false }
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
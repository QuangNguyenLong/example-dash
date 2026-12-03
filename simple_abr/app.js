/// <reference path="../lib/index.d.ts" />

/*
*/
let player = null;
const url = "../content/manifest.mpd";

// --- TASK --- //  
// Lab 6.2:
// Run at least 3 adaptation methods by configuring the player.rules bellow
// under each throughput traces in /simple_abr/report_bicycle_0001.log, and report the 
// following metrics:
// 1. Average bitrate (kbps)
// 2. Total rebuffering time (ms)
// 3. Number of quality switches
// 4. QoE score (use the formula in the lab 6.1) 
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
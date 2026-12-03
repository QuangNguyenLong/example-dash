/// <reference path="../lib/index.d.ts" />

/*
*/
let player = null;
const url = "../content/manifest.mpd";
const DEFAULT_QOE = { quality: 'linear', mu: 4.3, lambda: 1.0, muStartup: 4.3 };

(function () {
    player = dashjs.MediaPlayer().create();

    player.updateSettings({
        streaming: {
            abr: {
                autoSwitchBitrate: {
                    video: false
                },
                initialBitrate: {
                    video: 200
                },
            }
        }
    });

    player.initialize(
        document.querySelector("#videoPlayer"),
        url,
        true
    );

    // We can listen to video player events using this
    const my_event = dashjs.MediaPlayer.events;

    // Example, listen to the STREAM_INITIALIZED event to know when the stream 
    // is ready to play
    player.on(my_event.STREAM_INITIALIZED, function() {
        console.log("Stream initialized");
    });

    // --- TASK --- //  
    // Lab 5.2:
    // Report the following information for each network condition:
    // 1. Startup delay (ms).
    // 2. Total buffering time (ms).
    // 3. Total bitrates (kbps):               SUM_k R_k
    // 4. Total quality switching penalty:     SUM_k |R_{k+1} − R_k|
    // where:
    //   k = {1, 2, ..., N} (number of segments)
    //   R_k = bitrate of segment k (kbps)
    // -------------- // 

    // Here is an example have been done
    let R = 0;
    player.on(my_event.QUALITY_CHANGE_RENDERED, function () {

        R = player.getCurrentRepresentationForType("video")?.bitrateInKbit;
        
        console.log(
            "Current bitrate level:",
            R
        );
    });

    // --- TASK --- //  
    // Lab 6.1:
    // From the collected information, calculate the QoE score using the following formula:
    //
    //  QoE = SUM_k q(R_k)                             <- total video quality
    //        − lambda · SUM_k |q(R_{k+1}) − q(R_k)|   <- total quality switching penalty
    //        − mu · T_rebuf                           <- total stall time (seconds)
    //        − muStartup · T_startup                  <- startup delay (seconds)
    //
    // where:
    //  q(R) = R (Mbps)                         if quality function q(.) is linear
    //  q(R) = ln(R / R_min)                    if quality function q(.) is logarithmic
    // -------------- // 

    // Code to calculate QoE score goes here
    let QoEScore = 0;
    player.on(my_event.PLAYBACK_PAUSED || my_event.PLAYBACK_ENDED, function () {
        const totalQuality = 10;                    // total video quality
        const totalQualitySwitchingPenalty = 2;     // total quality switching penalty
        const totalStallTime = 1;                   // total stall time (seconds)
        const startupDelay = 0.5;                   // startup delay (seconds)

        QoEScore = totalQuality 
                - DEFAULT_QOE.lambda * totalQualitySwitchingPenalty 
                - DEFAULT_QOE.mu * totalStallTime 
                - DEFAULT_QOE.muStartup * startupDelay;
        console.log("QoE Score:", QoEScore);
    });
    

})();
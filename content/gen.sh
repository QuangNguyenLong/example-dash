FPS=60    # check: ffprobe -v error -select_streams v -show_entries stream=r_frame_rate -of csv=p=0 input.mp4
SEG=6

ffmpeg -i input.mp4 \
 -map 0:v -map 0:v -map 0:v -map 0:v -map 0:a? \
 -r $FPS \
 -c:v libx264 -preset veryfast -profile:v main -pix_fmt yuv420p \
 -g $((FPS*SEG)) -keyint_min $((FPS*SEG)) -sc_threshold 0 \
 -filter:v:0 scale=-2:144  -b:v:0 100k  -maxrate:v:0 107k  -bufsize:v:0 200k \
 -filter:v:1 scale=-2:360  -b:v:1 350k  -maxrate:v:1 375k  -bufsize:v:1 700k \
 -filter:v:2 scale=-2:720  -b:v:2 1200k -maxrate:v:2 1290k -bufsize:v:2 2400k \
 -filter:v:3 scale=-2:1080 -b:v:3 3000k -maxrate:v:3 3200k -bufsize:v:3 6000k \
 -c:a aac -b:a 128k \
 -f dash -seg_duration $SEG \
 -adaptation_sets "id=0,streams=v id=1,streams=a" \
 manifest.mpd


 # Q. where should the bitrate ladderbe defined here ?
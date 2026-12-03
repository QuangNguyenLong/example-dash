# MULTIMEDIA NETWORKING FOR LOW-LATENCY AND SYNCHRONIZED MULTI-DEVICE STREAMING

# Requirements

If you already have setup your content server, you can move the root folder to `./content/`, change the mpd file to `manifest.mpd` and skip this part.

- `ffmpeg`
- Any `MP4` file (or use the given `./content/input.mp4`)

## Setting up the content server:

1. First check the video's fps:
```
check: ffprobe -v error -select_streams v -show_entries stream=r_frame_rate -of csv=p=0 input.mp4
```
2. Then change the FPS value in `./content/gen.sh` thne run it to generate four video quality representations and one audio representation:

```
cd content
bash gen.sh
```

You should get a `manifest.mpd` and the `*.m4s` files.

# Labwork

To do the labwork, start hosting the server in project root folder:

```
python3 -m http.server # you can also use others tool to host the server, e.g. nghttpd
```

and follow the instructions in the webpage.
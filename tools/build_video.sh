#!/bin/bash
# Cuts old end cards, logos and black bars out of the films. Originals in PROJECT1 are only read.
cd "$(dirname "$0")/.."; SRC="../PROJECT1/assets/videos"; OUT=site/assets/video
FF=$(python -c "import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())")
V="-an -c:v libvpx-vp9 -b:v 0 -row-mt 1 -cpu-used 4 -deadline good -threads 4"
"$FF" -y -loglevel error -ss 2.8 -to 14.2 -i "$SRC/Santafe-animation.webm" -vf "scale=1080:-2" $V -crf 33 $OUT/santafe.webm &
"$FF" -y -loglevel error -to 12.9 -i "$SRC/CGI MIAMI.webm" -vf "crop=564:704:6:162" $V -crf 30 $OUT/miami.webm &
"$FF" -y -loglevel error -i "$SRC/Swiss Arcviz.webm" -vf "crop=1200:1500:0:70,scale=1080:-2" $V -crf 32 $OUT/swiss.webm &
# version 2: interior film (without its white first frames) and the Unreal application (without the window bar and task bar)
"$FF" -y -loglevel error -ss 0.4 -i "$SRC/interior design visualization.webm" -vf "scale=1440:-2" $V -crf 35 $OUT/interiors.webm &
"$FF" -y -loglevel error -i "$SRC/Interactive application.webm" -vf "crop=1920:688:0:34,fps=24,scale=1440:-2" $V -crf 42 $OUT/realtime.webm &
wait

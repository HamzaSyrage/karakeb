---
title: "Codecs and playback"
description: "Play H.265 and other missing codecs in VLC and GNOME video players on Fedora."
order: 1
---

Fedora ships only free codecs by default. H.265/HEVC and some H.264 profiles are missing until you enable RPM Fusion and install the freeworld packages.

## VLC

~~~shell
sudo dnf install \
  https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm
sudo dnf install libavcodec-freeworld
~~~

## GNOME video player (GStreamer)

~~~shell
sudo dnf install gstreamer1-libav
sudo dnf install \
  gstreamer1-plugins-bad-free \
  gstreamer1-plugins-bad-free-gtk \
  gstreamer1-plugins-bad-freeworld \
  gstreamer1-plugins-good \
  gstreamer1-plugins-ugly
sudo dnf install x265-libs
~~~

On Debian and Ubuntu the equivalent packages come from `ubuntu-restricted-extras` and `libavcodec-extra`.

## Check what is missing

~~~shell
ffprobe file.mkv
~~~

If `ffprobe` names a codec and the player shows a black screen, the decoder is missing rather than the file being broken.

## Hardware decoding

For Intel and AMD GPUs, install the VA-API drivers:

~~~shell
sudo dnf install ffmpeg-free libva libva-utils
vainfo
~~~

NVIDIA uses `nvidia-vaapi-driver` on top of the proprietary driver. Do not mix driver versions.

## Note

Codec licensing differs by country. RPM Fusion packages are community builds. Use them only where the format is lawful for you.

#!/bin/sh
# usage: sh build.sh frames | master | deliver <K>   (shared by video-180, 181, 182: tools/pop/build.sh)
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); sh "$HERE/../../tools/pop/build.sh" "${1:-master}" 180 $2

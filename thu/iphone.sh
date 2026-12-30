mkdir -p thu/kq; node thu/may.js & node thu/may.js cu/dist-pages 4951 & sleep 1
ID=$(xcrun simctl list devices available | grep -E 'iPhone 1[67] Pro Max' | head -1 | grep -oE '[0-9A-F-]{36}'); xcrun simctl list devices | grep $ID > thu/kq/may.txt; xcrun simctl boot $ID; xcrun simctl bootstatus $ID -b | tail -1; sleep 40
mo() { for i in $(seq 8); do xcrun simctl openurl $ID "$1" 2>/dev/null && return; sleep 8; done; echo "không mở được"; }
for X in "cu 4951" "moi 4950"; do set -- $X
  mo "http://localhost:$2/?fps&ten=$1&g=tienlen"; for k in $(seq 40); do sleep 4; grep -q "^$1 đủ 4" thu/kq/log.txt 2>/dev/null && break; done
  xcrun simctl io $ID recordVideo --codec=h264 --force thu/kq/$1.mov & P=$!; sleep 32; kill -INT $P; wait $P; xcrun simctl io $ID screenshot thu/kq/$1.png
done
cut -c1-250 thu/kq/log.txt; true

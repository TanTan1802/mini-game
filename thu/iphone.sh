mkdir -p thu/kq; node thu/may.js & sleep 1
ID=$(xcrun simctl list devices available | grep -E 'iPhone 1[67] Pro Max' | head -1 | grep -oE '[0-9A-F-]{36}'); xcrun simctl list devices | grep $ID > thu/kq/may.txt; xcrun simctl boot $ID; xcrun simctl bootstatus $ID -b | tail -1; sleep 30
mo() { for i in $(seq 12); do xcrun simctl openurl $ID "$1" 2>/dev/null && return; sleep 10; done; echo "không mở được"; }
for i in 1 2 3; do mo "http://localhost:4950/?fps&ten=a&g=tienlen"; for k in $(seq 12); do sleep 5; grep -q shots thu/kq/log.txt 2>/dev/null && break 2; done; done
sleep 15; xcrun simctl io $ID recordVideo --codec=h264 --force thu/kq/a.mov & P=$!; sleep 40; kill -INT $P; wait $P
xcrun simctl io $ID screenshot thu/kq/cuoi.png; cat thu/kq/log.txt | cut -c1-300; true

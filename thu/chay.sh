mkdir -p thu/kq; node thu/may.js & sleep 1
xcrun simctl list devices available | grep iPhone | tee thu/kq/may.txt
ID=$(xcrun simctl list devices available | grep -E 'iPhone .*Pro Max' | tail -1 | grep -oE '[0-9A-F-]{36}'); xcrun simctl boot $ID; xcrun simctl bootstatus $ID -b | tail -1
quay() { xcrun simctl openurl $ID "http://localhost:4950/?fps&ten=$1&g=$2$3"; sleep $4; xcrun simctl io $ID recordVideo --codec=h264 --force thu/kq/$1.mov & P=$!; sleep $5; kill -INT $P; wait $P; }
xcrun simctl openurl $ID "http://localhost:4950/?fps&ten=mo"; sleep 40
quay a tienlen "" 25 25
quay quay tienlen "&nv=quay" 25 15
ls -la thu/kq; cat thu/kq/log.txt

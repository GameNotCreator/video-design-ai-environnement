S=/tmp/claude-0/s/316158959075/scratchpad; cd $S/vc
for k in $*; do T=4 .venv/bin/python $S/v3/lips.py ${k%_*} ${k#*_} 2>&1 | tr '\r' '\n' | grep -E "^1|^done|Error"; done; echo ALLA

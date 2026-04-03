#!/bin/bash

# Get command-line arguments
prompt=$1
filetoread=$2
filetowrite=$3

echo "$prompt" "$filetoread" "$filetowrite"
# Call Node.js script
node index.js "$prompt" "$filetoread" "$filetowrite"

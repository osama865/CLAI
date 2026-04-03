#!/bin/bash

# Search for files containing "container" in the filename (case-insensitive)
files=$(find . -depth 1 -type f  -iname "*container*.js")
# Loop through the found files
for file in $files; do
    file=$(basename $file)
    # Call bot.sh script for each file
    # Modify the file name
    newFile="./tests/${file%.js}.test.js"
    # sleep 10 seconds to avoid the rate limit
    # ./bot.sh "hi, can you write unit tests using jest for this code, include importing jest, NOTE: use require not import" "$file" "$newFile"
    # sleep 10
    echo $file
done

# In this script:

# Replace /path/to/search/directory with the directory path where you want to search for files containing the word "container" in their filenames.

# The find command is used to search for files based on the specified criteria, similar to the previous example.

# The found files are stored in the files variable.

# The script then loops through each file using a for loop.

# Inside the loop, ./bot.sh is called for each file.

# Replace "Your prompt goes here" with the prompt you want to pass to the bot.sh script.

# Replace /path/to/write/output.txt with the desired file path where you want the bot.sh script to write its output.

#!/bin/sh
# Setup script for Sky AI Web Engine inside Alpine
echo "Initializing Cosmic Environment..."
apk update
apk add nodejs npm git curl
npm install express
echo "Environment Ready. Run 'node server.js' to start."

#!/bin/bash
set -e

echo "Stopping and removing existing Jhenkara container if running..."
docker stop jhenkara-web || true
docker rm jhenkara-web || true

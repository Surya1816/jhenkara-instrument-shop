#!/bin/bash
set -e

echo "Pulling latest Jhenkara Docker image..."
docker pull surya1816/jhenkara-app:latest

echo "Starting new Jhenkara container on port 80..."
docker run -d --name jhenkara-web -p 80:80 --restart always surya1816/jhenkara-app:latest

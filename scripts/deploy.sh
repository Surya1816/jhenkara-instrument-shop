#!/bin/bash
set -e

docker stop jhenkara-web || true
docker rm jhenkara-web || true
docker pull surya18s/jhenkara-app:latest
docker run -d --name jhenkara-web -p 80:80 --restart always surya18s/jhenkara-app:latest

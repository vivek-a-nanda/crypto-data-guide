# Recipe for the Crypto Data Catalog image.
# Build:  podman build -t crypto-data-catalog:0.1 .

# 1. Start from nginx, a small web server that hands out files. This version
#    runs as an ordinary user and listens on port 8080, as OpenShift expects.
FROM docker.io/nginxinc/nginx-unprivileged:stable-alpine

# 2. Copy our pages to the folder nginx serves.
COPY site/ /usr/share/nginx/html/

# 3. The port it listens on (documentation; -p opens it).
EXPOSE 8080

# No CMD line: the nginx image already knows how to start itself.

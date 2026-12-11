# Use official lightweight Nginx web server image
FROM nginx:alpine

# Remove default Nginx webpage files
RUN rm -rf /usr/share/nginx/html/*

# Copy Jhenkara website files into Nginx public folder
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Expose port 80 for web traffic
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]

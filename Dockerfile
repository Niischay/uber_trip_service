# 1. Base Image: Start with a lightweight version of Node.js (Alpine Linux)
# Think of this as the foundation or "OS" for your container.
FROM node:18-alpine

# 2. Working Directory: Set the folder inside the container
# This is where your app will live inside the Docker image.
WORKDIR /app

# 3. Dependencies: Copy package files and install libraries
# We do this BEFORE copying the rest of the code to speed up future builds (caching).
COPY package.json ./
RUN npm install

# 4. Source Code: Copy the rest of your app files (server.js) into the container
COPY . .

# 5. Networking: Open port 3000
# This documents that the container listens on this port.
EXPOSE 3000

# 6. Startup Command: What happens when the container starts?
# It runs "npm start" to launch your server.
CMD ["npm", "start"]
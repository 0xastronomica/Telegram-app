#!/bin/bash

# Update package list and install necessary packages
sudo apt update
sudo apt install -y nodejs npm docker.io docker-compose

# Install TypeScript globally
sudo npm install -g typescript

# Navigate to the backend directory and install dependencies
cd backend
npm install

# Navigate to the mobile directory and install dependencies
cd ../mobile
npm install

# Navigate to the web directory and install dependencies
cd ../web
npm install

# Start Docker services
sudo systemctl start docker
sudo systemctl enable docker

# Build and run the Docker containers
cd ..
docker-compose up -d

echo "Setup completed successfully!"
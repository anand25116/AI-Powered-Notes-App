# Use Node.js LTS image
FROM node:22

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of your backend
COPY . .

# Expose the port your app runs on
EXPOSE 5000

# Start your backend
CMD ["node", "app.js"]

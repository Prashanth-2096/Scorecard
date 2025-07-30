# Step 1: Build the frontend
FROM node:22 as frontend

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build


# Step 2: Backend with correct folder structure
FROM node:22 as backend

WORKDIR /app

# Copy backend folder as-is
COPY backend/ ./backend/
WORKDIR /app/backend

# Install backend deps
RUN npm install

# Copy frontend build to match expected path
COPY --from=frontend /app/frontend/build ../frontend/build

# Expose port
EXPOSE 5000

# Start backend
CMD ["node", "server.js"]
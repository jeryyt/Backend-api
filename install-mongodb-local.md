# Install MongoDB Locally on Windows

## Method 1: MongoDB Community Server (Recommended)

### Step 1: Download MongoDB
1. Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Select "Windows" and "msi" package
3. Download the latest version

### Step 2: Install MongoDB
1. Run the downloaded .msi file
2. Choose "Complete" installation
3. Install MongoDB Compass (GUI tool) if prompted
4. Complete the installation

### Step 3: Start MongoDB Service
1. Open Services (Win + R, type "services.msc")
2. Find "MongoDB" service
3. Right-click and select "Start"
4. Set startup type to "Automatic"

### Step 4: Verify Installation
Open a new terminal and run:
```bash
mongod --version
```

## Method 2: Using Chocolatey (Package Manager)

If you have Chocolatey installed:
```bash
choco install mongodb
```

## Method 3: Using Docker (Advanced)

If you have Docker installed:
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## After Installation

1. MongoDB will run on `mongodb://localhost:27017`
2. Your current .env file should work without changes
3. Restart your Node.js server
4. Test the API again

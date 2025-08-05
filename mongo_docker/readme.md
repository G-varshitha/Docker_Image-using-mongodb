



## ✅ `README.md`


# 🐳 MongoDB Docker Image Assignment

This project demonstrates how to create and run a MongoDB Docker container with custom configurations, including a sample dataset (employee records), and expose the database for external access.

---

## 📋 Requirements

- Docker installed and running
- Docker Compose installed

---

## 🗂️ Project Structure

```

mongo\_docker/
├── Dockerfile
├── docker-compose.yml
├── init-mongo.js
└── README.md

````

- `Dockerfile` → Builds a custom MongoDB image  
- `docker-compose.yml` → Defines and runs the MongoDB container  
- `init-mongo.js` → Seeds the database with a sample dataset  
- `README.md` → Documentation  

---

## 🚀 Steps to Build and Run the Docker Container

### 1️⃣ Navigate to Project Folder

Open a terminal or PowerShell window and move to your project folder:
```powershell
cd "C:\path\to\mongo_docker"
````

### 2️⃣ Build and Run the Container

```powershell
docker-compose up -d --force-recreate
```

This will:

* Build the Docker image from `Dockerfile`
* Start a container named `mongodb_container`
* Load sample data into the database
* Expose MongoDB on port `27017`

### 3️⃣ Connect to MongoDB Shell

```powershell
docker exec -it mongodb_container mongosh -u db_admin -p SECRET02 --authenticationDatabase admin
```

(If `mongosh` is unavailable, try `mongo`.)

### 4️⃣ Verify the Sample Dataset

Inside the MongoDB shell:

```javascript
use companyDB
db.employees.find().pretty()
```

### Sample Data Inserted (via init-mongo.js)

```json
{ name: "Ram", role: "Developer", department: "Engineering" }
{ name: "arjun", role: "Designer", department: "Creative" }
{ name: "Charan", role: "Manager", department: "Operations" }
```

### 5️⃣ Stop the Container

To stop and remove the container:

```powershell
docker-compose down
```

---

## 📝 Notes

* Default MongoDB admin credentials:
  **Username:** `db_admin`
  **Password:** `SECRET02`

* MongoDB is exposed on port `27017`

* The `init-mongo.js` file automatically seeds the database on first run.

---





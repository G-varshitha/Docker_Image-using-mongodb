db = db.getSiblingDB('companyDB');
db.createUser({
  user: "db_admin",
  pwd: "SECRET526",
  roles: [{ role: "root", db: "admin" }]
});

db.createCollection('employees');

db.employees.insertMany([
  { name: "Ram", role: "Developer", department: "Engineering" },
  { name: "arjun", role: "Designer", department: "Creative" },
  { name: "Charan", role: "Manager", department: "Operations" }
]);

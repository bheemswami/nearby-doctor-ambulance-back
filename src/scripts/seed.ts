import db from "@src/common/db";

console.log("🌱 Starting seed...");
db.cleanDb(); 
db.seed();
db.close();
console.log("🎉 Seed finished!");

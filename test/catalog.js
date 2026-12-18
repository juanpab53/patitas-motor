const {
    catalog,
    findService,
    servicePath,
    packagePrice,
    servicesInRange,
} = require("../src/domain/catalog");

console.log("=== findService ===");
console.log(`First-level service: ${JSON.stringify(findService(catalog, "Rabia"))}`);
console.log(`Deep service: ${JSON.stringify(findService(catalog, "Gata"))}`);
console.log(`Missing service: ${findService(catalog, "Peluquería")}`);

console.log("\n=== servicePath ===");
console.log(`First-level path: ${JSON.stringify(servicePath(catalog, "Consulta general"))}`);
console.log(`Deep path: ${JSON.stringify(servicePath(catalog, "Gata"))}`);
console.log(`Missing path: ${servicePath(catalog, "Peluquería")}`);

console.log("\n=== packagePrice ===");
console.log(`Cirugías package: ${packagePrice(catalog.subcategories[1])}`);
console.log(`Consultas package: ${packagePrice(catalog.subcategories[0])}`);
console.log(`Esterilización package: ${packagePrice(catalog.subcategories[1].subcategories[0])}`);
console.log(`Empty package: ${packagePrice({ name: "Vacío", services: [], subcategories: [] })}`);

console.log("\n=== servicesInRange (80000 - 150000) ===");
const inRange = servicesInRange(catalog, 80000, 150000);
console.log(`Count: ${inRange.length}`);
for (const service of inRange) {
    console.log(`  ${service.name} - $${service.price}`);
}

console.log("\n=== servicesInRange edge cases ===");
const deepRange = servicesInRange(catalog, 300000, 400000);
console.log(`Deep range: ${JSON.stringify(deepRange)}`);
const noMatches = servicesInRange(catalog, 500000, 600000);
console.log(`No matches: ${JSON.stringify(noMatches)}`);
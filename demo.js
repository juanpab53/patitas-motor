const {
    catalog,
    listCatalog,
    countServices,
    depth,
    findService,
    servicePath,
    packagePrice,
} = require("./src/domain/catalog");

const {
    arrivals,
    simulate,
    correctNalaAttention,
    printReport,
    printHistories,
    formatAttention,
} = require("./src/domain/simulation");

function section(number, title){
    console.log(`\n=== ${number}. ${title} ===`);
}

section(1, "Service catalog hierarchy")
console.log(`Services: ${countServices(catalog)}`);
console.log(`Depth: ${depth(catalog)}`);
listCatalog(catalog);

section(2, "Morning simulation with urgencies");
const { report, editor, reception, trace } = simulate(arrivals, 20, { injectCorrection: false });
for (const line of trace) {
    console.log(line);
}
printReport(report);
console.log(`\nRemaining turns: ${reception.hasWaitingTurns()}`);

section(3, "Correction with undo and redo");
const nalaAttention = {
    date: "Sábado",
    reason: "Desparasitación",
    veterinarian: "Dra. Ríos",
    cost: 35000,
};
console.log(`Attention: ${formatAttention(nalaAttention)}`);
for (const line of correctNalaAttention(editor, nalaAttention)) {
    console.log(line);
}

section(4, "Final clinical histories");
printHistories(editor);

section(5, "Service lookup, path and package price");
const target = "Gata";
const found = findService(catalog, target);
const foundLabel = found === null ? "null" : `${found.name} - $${found.price}`;
const surgery = catalog.subcategories.find((category) => category.name === "Cirugías");

console.log(`Service: ${target}`);
console.log(`Found: ${foundLabel}`);
console.log(`Path: ${JSON.stringify(servicePath(catalog, target))}`);
console.log(`Package price (${surgery.name}): $${packagePrice(surgery)}`);
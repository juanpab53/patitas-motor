const catalog = {
    name: "Patitas",
    services: [],
    subcategories: [
        {
            name: "Consultas",
            services: [
                { name: "Consulta general", price: 60000 },
                { name: "Consulta a domicilio", price: 90000 },
            ],
            subcategories: [
                {
                    name: "Especializada",
                    services: [
                        { name: "Dermatología", price: 110000 },
                        { name: "Cardiología", price: 130000 },
                    ],
                    subcategories: [],
                },
            ],
        },
        {
            name: "Cirugías",
            services: [],
            subcategories: [
                {
                    name: "Esterilización",
                    services: [
                        { name: "Gata", price: 280000 },
                        { name: "Perra", price: 350000 },
                    ],
                    subcategories: [],
                },
                {
                    name: "Limpieza dental",
                    services: [
                        { name: "Con anestesia", price: 150000 },
                    ],
                    subcategories: [],
                },
            ],
        },
        {
            name: "Vacunas",
            services: [
                { name: "Rabia", price: 45000 },
                { name: "Triple felina", price: 85000 },
            ],
            subcategories: [],
        },
    ],
};

const extendedCatalog = structuredClone(catalog);

extendedCatalog.subcategories[0].subcategories[0].subcategories.push({
    name: "Oftalmología",
    services: [
        { name: "Examen oftalmológico", price: 95000 },
    ],
    subcategories: [],
});

function countServices(category) {
    let total = category.services.length;

    for (const subcategory of category.subcategories) {
        total += countServices(subcategory);
    }

    return total;
}

function listCatalog(category, level = 0) {
    console.log(`${" ".repeat(level * 2)}${category.name}`);

    for (const service of category.services) {
        console.log(`${" ".repeat((level + 1) * 2)}${service.name} - $${service.price}`);
    }

    for (const subcategory of category.subcategories) {
        listCatalog(subcategory, level + 1);
    }
}

function depth(category) {
    let maxDepth = 1;

    for (const subcategory of category.subcategories) {
        const subcategoryDepth = depth(subcategory);

        if (subcategoryDepth + 1 > maxDepth) {
            maxDepth = subcategoryDepth + 1;
        }
    }

    return maxDepth;
}

function findService(category, name) {
    for (const service of category.services) {
        if (service.name === name) {
            return service;
        }
    }

    for (const subcategory of category.subcategories) {
        const found = findService(subcategory, name);

        if (found !== null) {
            return found;
        }
    }

    return null;
}

function buildServicePath(category, name, path) {
    const currentPath = [...path, category.name];

    for (const service of category.services) {
        if (service.name === name) {
            return [...currentPath, service.name];
        }
    }

    for (const subcategory of category.subcategories) {
        const result = buildServicePath(subcategory, name, currentPath);

        if (result !== null) {
            return result;
        }
    }

    return null;
}

function servicePath(category, name) {
    return buildServicePath(category, name, []);
}

function sumServices(category) {
    let total = 0;

    for (const service of category.services) {
        total += service.price;
    }

    for (const subcategory of category.subcategories) {
        total += sumServices(subcategory);
    }

    return total;
}

function packagePrice(category) {
    const subtotal = sumServices(category);
    return Math.round(subtotal * 0.9);
}

function servicesInRange(category, min, max) {
    const result = [];

    for (const service of category.services) {
        if (service.price >= min && service.price <= max) {
            result.push(service);
        }
    }

    for (const subcategory of category.subcategories) {
        result.push(...servicesInRange(subcategory, min, max));
    }

    return result;
}

if (require.main === module) {
    console.log(`Original services: ${countServices(catalog)}`);
    console.log(`Original depth: ${depth(catalog)}`);
    console.log(`\nOriginal catalog:`);
    listCatalog(catalog, 0);

    console.log(`\nExtended services: ${countServices(extendedCatalog)}`);
    console.log(`Extended depth: ${depth(extendedCatalog)}`);
    console.log(`\nExtended catalog:`);
    listCatalog(extendedCatalog, 0);
}

module.exports = {
    catalog,
    extendedCatalog,
    countServices,
    listCatalog,
    depth,
    findService,
    servicePath,
    packagePrice,
    servicesInRange,

};
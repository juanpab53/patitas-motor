const Reception = require("./Reception");
const Editor = require("./Editor");

const arrivals = [
    { pet: "Toby", type: "general", reason: "Control de vacunas", arrivalTime: "08:00", veterinarian: "Dr. Gómez", cost: 45000 },
    { pet: "Max", type: "general", reason: "Revisión de piel", arrivalTime: "08:05", veterinarian: "Dra. Ríos", cost: 50000 },
    { pet: "Luna", type: "urgency", reason: "Intoxicación", arrivalTime: "08:10", veterinarian: "Dra. Ríos", cost: 120000 },
    { pet: "Simón", type: "general", reason: "Corte de uñas", arrivalTime: "08:20", veterinarian: "Dr. Gómez", cost: 20000 },
    { pet: "Kira", type: "urgency", reason: "Herida en pata", arrivalTime: "08:25", veterinarian: "Dr. Gómez", cost: 80000 },
    { pet: "Nala", type: "general", reason: "Desparasitación", arrivalTime: "08:40", veterinarian: "Dra. Ríos", cost: 35000 },
    { pet: "Rocky", type: "urgency", reason: "Dificultad para respirar", arrivalTime: "09:00", veterinarian: "Dra. Ríos", cost: 150000 },
];


//Time in HH:MM format to minutes
function toMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
}

//Minutes to HH:MM format
function toTime(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function formatAttention(attention) {
    return `${attention.date} · ${attention.reason} · ${attention.veterinarian} · $${attention.cost}`;
}

function simulate(arrivals, attentionMinutes) {

    // Arrivals with time in minutes, order by scheduled time. Use map before sort to avoid modifying the original array.
    const reception = new Reception();
    const editor = new Editor();
    const schedule = arrivals
        .map((turn) => ({ ...turn, arrivalMinutes: toMinutes(turn.arrivalTime) }))
        .sort((a, b) => a.arrivalMinutes - b.arrivalMinutes);

    const report = [];                              // results of the simulation
    let currentMinute = schedule[0].arrivalMinutes; // "clock" of the simulation (starts at the first arrival)
    let nextArrivalIndex = 0;                       // next arrival index in the schedule that hasn't been registered yet
    let officeFreeAt = currentMinute;               // minute when the office becomes free

    // Continue while there are still pets to arrive or pets waiting.
    while (nextArrivalIndex < schedule.length || reception.hasWaitingTurns()) {

        /* Registry in reception all the pets that already arrived. 
        It's a while loop because several pets might have arrived while another was being attended to */
        while (nextArrivalIndex < schedule.length && schedule[nextArrivalIndex].arrivalMinutes <= currentMinute) {
            reception.registerArrival(schedule[nextArrivalIndex]);
            nextArrivalIndex++;
        }

        // Call the next pet for attention if the office is free and there are pets waiting.
        if (currentMinute >= officeFreeAt && reception.hasWaitingTurns()) {
            const turn = reception.callNext();
            const startMinute = currentMinute;
            const waitMinutes = startMinute - turn.arrivalMinutes;
            const attention = {
                date: "Sábado",
                reason: turn.reason,
                veterinarian: turn.veterinarian,
                cost: turn.cost,
            };

            if (turn.pet === "Nala") {
                console.log("[Reception error] Nala's attention was registered under Lola by mistake.");
                editor.add("Lola", attention);
                console.log("[Correction] Undoing wrong registration...");
                editor.undo();
                console.log("[Correction] Registering the correct attention for Nala.");
            }

            editor.add(turn.pet, attention);

            report.push({
                pet: turn.pet,
                type: turn.type,
                arrivalTime: turn.arrivalTime,
                attentionTime: toTime(startMinute),
                waitMinutes,
            });

            // The consultory is busy until the attention is finished.
            officeFreeAt = startMinute + attentionMinutes;
        }

        //  Calculates when the next pet will arrive (null if all have arrived).
        const nextArrivalMinute = nextArrivalIndex < schedule.length
            ? schedule[nextArrivalIndex].arrivalMinutes
            : null;

        /*  The queue is empty and are mising arrivals -> skip to the next arrival.
        Math.max avoid that officeFreeAt stay in the past if the consultory was unoccupied.*/
        if (!reception.hasWaitingTurns() && nextArrivalMinute !== null && currentMinute < nextArrivalMinute) {
            currentMinute = nextArrivalMinute;
            officeFreeAt = Math.max(officeFreeAt, currentMinute);
            continue;
        }

        //  The consultory is busy -> skip to the moment when it's free.
        if (currentMinute < officeFreeAt) {
            currentMinute = officeFreeAt;
            continue;
        }

        //  The consultory is free but there are pending arrivals -> advance to the next arrival.
        if (nextArrivalMinute !== null) {
            currentMinute = nextArrivalMinute;
        }
    }

    return { report, editor, reception };

    // Shows the report and prints the average wait times by attention type.
    function printReport(report) {
        const totals = { urgency: 0, general: 0 };
        const counts = { urgency: 0, general: 0 };

        console.log("=== Morning attention report ===");
        for (const item of report) {
            console.log(
                `${item.pet} (${item.type}) | arrival: ${item.arrivalTime} | attention: ${item.attentionTime} | wait: ${item.waitMinutes} min`
            );
            totals[item.type] += item.waitMinutes;
            counts[item.type]++;
        }

        const urgencyAverage = counts.urgency === 0 ? 0 : totals.urgency / counts.urgency;
        const generalAverage = counts.general === 0 ? 0 : totals.general / counts.general;

        console.log(`\nUrgency average wait: ${urgencyAverage.toFixed(2)} min`);
        console.log(`General average wait: ${generalAverage.toFixed(2)} min`);
    }

    function printHistories(editor) {
        console.log("\n=== Updated clinical histories ===");

        for (const [pet, history] of editor.record.records) {
            console.log(`\n${pet}:`);
            history.iterate((attention, index) => {
                console.log(`  [${index}] ${formatAttention(attention)}`);
            });
        }
    }
}

const { report, editor, reception } = simulate(arrivals, 20);
printReport(report);
printHistories(editor);

console.log("\n=== Safety validation ===");
const nextTurn = reception.callNext();
if (nextTurn === null) {
    console.log("No pets waiting: the office is empty. No action taken.");
}


module.exports = { toMinutes, toTime, simulate };
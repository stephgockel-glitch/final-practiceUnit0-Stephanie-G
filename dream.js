// =====================================================
// dream.js — ShiftSync mini examples (Unit 0)
// Run: node dream.js
// =====================================================

// 1) Values, Data Types, Operations
// Pseudo: compute remaining weekly hours after scheduling shifts.
let weeklyTarget = 70, dayHrs = 8 * 5, nightHrs = 6 * 5;
let scheduled = dayHrs + nightHrs;
console.log("Remaining hours:", weeklyTarget - scheduled);

// 2) Stringing Characters Together (template literals)
// Pseudo: friendly dashboard message.
let user = "Steph", shiftsToday = 2;
console.log(`Hi ${user}! You have ${shiftsToday} shifts today.`);

// 3) Control Structures & Logic (if/else)
// Pseudo: suggest rest for long/overnight shift.
let nextShift = { type: "night", hours: 10 };
if (nextShift.type === "night" || nextShift.hours >= 8) {
  console.log("Tip: 90-minute nap before your shift.");
} else {
  console.log("Tip: quick walk and stretch.");
}

// 4) Building Arrays
// Pseudo: basic Monday plan list.
let monday = [
  { title: "Work 8–4", start: "08:00", kind: "work" },
  { title: "Study", start: "19:00", kind: "study" }
];
console.log("Items on Monday:", monday.length);

// 5) Using Arrays (loops + methods)
// Pseudo: print agenda; add meal prep if missing.
for (const item of monday) console.log("•", item.title);
if (!monday.some(i => i.kind === "meal"))
  monday.push({ title: "Meal Prep", start: "21:00", kind: "meal" });
console.log("Has meal prep?", monday.some(i => i.kind === "meal"));

// 6) Creating & Using Objects
// Pseudo: settings + derived progress percent.
let settings = { sleepGoal: 7.5, debt: { total: 40000, paid: 1250 } };
let progress = Math.round((settings.debt.paid / settings.debt.total) * 100);
console.log("Debt progress:", `${progress}%`);


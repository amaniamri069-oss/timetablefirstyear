// Classes and their modules. Course codes match the timetable.
var DSU_MODULES = [
  ["DSU07101", "Linear Algebra"],
  ["DSU07102", "Calculus"],
  ["DSU07103", "Information and Communication Technology"],
  ["DSU07104", "Programming with C++"],
  ["DSU07105", "Basics of Statistics"],
  ["DSU07106", "Fundamentals of Data Science and AI"],
  ["DSU07107", "Communication Skills"],
  ["DSU07108", "Discrete Probability Distribution"]
];

window.CLASS_LIST = [
  { id: "bdts-i-a", name: "BDTS I A", modules: DSU_MODULES },
  { id: "bdts-i-b", name: "BDTS I B", modules: DSU_MODULES },
  { id: "bos-i", name: "BOS I", modules: [
    ["STU07101", "Linear Algebra"],
    ["STU07102", "Fundamentals of Statistics"],
    ["STU07103", "Discrete Probability Distributions"],
    ["STU07104", "Excel and SPSS"],
    ["STU07105", "Micro-economics"],
    ["STU07106", "Calculus"],
    ["STU07107", "Communication Skills"],
    ["STU07108", "STATA"]
  ] },
  { id: "bbse-i", name: "BBSE I", modules: [
    ["BSU07101", "Principles of Business Management"],
    ["BSU07102", "Linear Algebra"],
    ["BSU07103", "Calculus"],
    ["BSU07104", "Fundamentals of Microeconomics"],
    ["BSU07105", "Basics of Statistics"],
    ["BSU07106", "Information Communication Technology"],
    ["BSU07107", "Communication Skills"],
    ["BSU07208", "Discrete Probability Distribution"]
  ] },
  { id: "base-i", name: "BASE I", modules: [
    ["ASU07101", "Microeconomics"],
    ["ASU07102", "Descriptive Statistics"],
    ["ASU07103", "Communication Skills"],
    ["ASU07104", "Linear Algebra"],
    ["ASU07105", "Calculus"],
    ["ASU07106", "Data Analysis with STATA"],
    ["ASU07107", "Discrete Probability Distribution"],
    ["ASU07108", "Information and Communication Technology"]
  ] },
  { id: "bsas-i", name: "BSAS I", modules: [
    ["ACU07101", "Linear Algebra"],
    ["ACU07102", "Calculus"],
    ["ACU07103", "Computer Applications"],
    ["ACU07104", "Communication Skills"],
    ["ACU07105", "Business Economics"],
    ["ACU07106", "Fundamentals of Actuarial Science"],
    ["ACU07107", "Financial Accounting"],
    ["ACU07108", "Basic Statistics"]
  ] }
];

window.classById = function (id) {
  return window.CLASS_LIST.filter(function (c) { return c.id === id; })[0] || null;
};

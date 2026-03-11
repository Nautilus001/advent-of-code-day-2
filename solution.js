"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var puzzleinput_1 = require("./puzzleinput");
function main() {
    var data = (0, puzzleinput_1.getData)();
    var reports = parseData(data);
    var safe = 0;
    reports.forEach(function (report) {
        if (isSafe(report))
            safe++;
    });
    console.log(safe);
    return safe;
}
function parseData(data) {
    var newData = data.split("\n");
    return newData;
}
function isSafe(data) {
    //safe if: all increasing, all decreasing
    //safe if: adjacent levels differ by at least 1, at most 3
    var report = data.split(" ");
    var len = report.length;
    var prev = 0;
    var increasing = true;
    if (len > 0) {
        if (Number(report[0]) > Number(report[1]))
            increasing = false;
        for (var i = 0; i < len - 1; i++) {
            var current = Number(report[i]);
            var next = Number(report[i + 1]);
            if (current == next)
                return false;
            if (increasing && (next < current))
                return false;
            if (!increasing && (next > current))
                return false;
            var difference = Math.abs(Number(next) - Number(current));
            if (difference > 3)
                return false;
        }
    }
    return true;
}
main();

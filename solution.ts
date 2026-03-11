import { getData } from "./puzzleinput";

function main () {
    var data = getData();
    var reports = parseData(data);
    var safe = 0;
    reports.forEach((report: string) => {
        if(isSafe(report)) safe++;
    })
    console.log(safe);
    return safe;
}

function parseData(data: string): string[] {
    let newData = data.split("\n");
    return newData;
}

function isSafe(data: string): boolean {
    //safe if: all increasing, all decreasing
    //safe if: adjacent levels differ by at least 1, at most 3
    var report = data.split(" ");
    let len = report.length;
    var prev = 0;
    var increasing = true;
    if(len > 0) {
        if(Number(report[0]) > Number(report[1])) increasing = false; 
        for(var i = 0; i < len - 1; i++) {
            var current = Number(report[i]);
            var next = Number(report[i+1]);
            if(current == next) return false;
            if(increasing && (next < current)) return false;
            if(!increasing && (next > current)) return false;
            let difference = Math.abs(Number(next) - Number(current));
            if( difference > 3) return false;
        }
    }
    return true;
}

main();
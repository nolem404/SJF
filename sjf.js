function sjfScheduling() {
    const n = 3;
    const at = [0, 1, 2];
    const bt = [6, 8, 7]; 

    const wt = Array(n).fill(0), tat = Array(n).fill(0), ct = Array(n).fill(0), completed = Array(n).fill(false);
    let avg_wt = 0, avg_tat = 0;

    let current_time = 0, completed_count = 0;

    while (completed_count < n) {
        let idx = -1, min_bt = Infinity;

        for (let i = 0; i < n; i++) {
            if (at[i] <= current_time && !completed[i] && bt[i] < min_bt) {
                min_bt = bt[i];
                idx = i;
            }
        }

        if (idx !== -1) {
            current_time += bt[idx];
            ct[idx] = current_time;
            tat[idx] = ct[idx] - at[idx];
            wt[idx] = tat[idx] - bt[idx];
            avg_wt += wt[idx];
            avg_tat += tat[idx];
            completed[idx] = true;
            completed_count++;
        } else {
            current_time++;
        }
    }

    avg_wt /= n;
    avg_tat /= n;

    console.log("\nProcess\tAT\tBT\tCT\tTAT\tWT");
    for (let i = 0; i < n; i++) {
        console.log(`P${i + 1}\t${at[i]}\t${bt[i]}\t${ct[i]}\t${tat[i]}\t${wt[i]}`);
    }

    console.log(`\nAverage Waiting Time: ${avg_wt.toFixed(2)}`);
    console.log(`Average Turnaround Time: ${avg_tat.toFixed(2)}`);
}

sjfScheduling();

/*
K6 Load Test
--------------
This script demonstrates a basic staged load test using k6.

1. Ramp up from 0 to 100 Virtual Users (VUs) over 10 seconds.
2. Increase the load from 100 to 200 VUs over the next 1 minute.
3. Gradually reduce the load back to 100 VUs over 20 seconds.
4. Ramp down all users to 0 over the final 20 seconds.

FYI: This test targets the public demo application provided by Grafana.
Since this application is not owned or managed by me, the applied load is
intentionally kept moderate to avoid placing unnecessary stress on a shared
public service.
*/

import http from "k6/http";
import { sleep } from "k6";


export const options = {
    stages: [
        {
            // Ramp up to 100 virtual users
            duration: "10s",
            target: 100,
        },
        {
            // Increase load to 200 virtual users
            duration: "1m",
            target: 200,
        },
        {
            // Scale down to 100 virtual users
            duration: "20s",
            target: 100,
        },
        {
            // Ramp down all users
            duration: "20s",
            target: 0,
        },
    ],
};

export default function () {
    // Step 1: Open the homepage
    http.get(process.env.baseUrl);

    // Simulate user think time
    sleep(2);

    const newsPage = `${process.env.baseUrl}${process.env.newsPagePath}`
    // Step 2: Visit the News page
    http.get(newsPage);

    // Simulate user think time
    sleep(2);

    const flipCoinPage = `${process.env.baseUrl}${process.env.flipCoinPagePath}`
    // Step 3: Call Flip Coin endpoint
    http.get(flipCoinPage);
}
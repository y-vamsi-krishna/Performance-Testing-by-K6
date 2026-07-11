/*
K6 Stress Test
--------------
This script demonstrates a staged stress test using k6.

Stress testing evaluates system behavior under higher-than-normal load
to observe stability, latency, and failure behavior.

It differs from load testing by intentionally pushing beyond expected usage.

Test Stages:
1. Ramp up from 0 to 150 VUs over 10 seconds.
2. Increase load from 150 to 250 VUs over 1 minute.
3. Reduce load from 250 to 100 VUs over 20 seconds.
4. Reduce load from 100 to 50 VUs over 10 seconds.
5. Ramp down from 50 VUs to 0 over 10 seconds.

FYI: This test targets the public demo application provided by Grafana.
Since this application is not owned or managed by me, the test uses only a
small number of virtual users to avoid placing unnecessary stress on a shared
public service.
*/

import http from "k6/http";
import { sleep } from "k6";


export const options = {
    stages: [
        {
            // Ramp up to 100 virtual users
            duration: "10s",
            target: 150,
        },
        {
            // Increase load to 200 virtual users
            duration: "1m",
            target: 250,
        },
        {
            // Scale down to 100 virtual users
            duration: "20s",
            target: 100,
        },
        {
            // Ramp down all users
            duration: "10s",
            target: 50,
        },
        {
            // Ramp down all users
            duration: "10s",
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
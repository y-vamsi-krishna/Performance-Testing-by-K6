/*
K6 Spike Test
--------------
This script demonstrates a staged Stress Test using k6.

Stress testing evaluates how an application behaves when the load is
gradually increased beyond its expected operating capacity. The objective
is to identify the system's breaking point, observe response times,
error rates, and verify whether the application recovers gracefully
after the load is removed.

Test Stages:
1. Gradually ramp up from 0 to 1500 Virtual Users (VUs) over 1 minute 30 seconds.
2. Gradually ramp down from 1500 VUs to 0 over 1 minute.

FYI:
This test targets the public demo application provided by Grafana.
Since this application is not owned or managed by me, the test uses a
moderate number of virtual users for demonstration purposes only.
For production or owned environments, adjust the virtual user count
based on the application's capacity and testing objectives.
*/

import http from "k6/http";
import { sleep } from "k6";

export const options = {
    stages: [
        {
            // Gradually increase the load to 1500 Virtual Users
            duration: "1.5m",
            target: 1500,
        },
        {
            // Gradually decrease the load back to 0 Virtual Users
            duration: "1m",
            target: 0,
        },
    ],
};

export default function () {
    // Send a GET request to the application's homepage
    http.get(process.env.baseUrl);

    // Simulate user think time
    sleep(2);
}
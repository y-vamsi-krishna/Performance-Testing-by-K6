/*
K6 Breakpoint Test
------------------
This script demonstrates a Breakpoint Test using k6.

Breakpoint testing determines the maximum load an application can handle
before it experiences unacceptable performance degradation or failures.
The load is continuously increased until the application reaches its
breaking point, allowing testers to identify its maximum capacity and
observe how it behaves under extreme conditions.

Test Stage:
1. Gradually ramp up from 0 to 1,500,000 Virtual Users (VUs) over 20 seconds.

Expected Outcome:
- Observe when response times begin to increase significantly.
- Identify when requests start failing.
- Determine the maximum load the application can sustain.
- Analyze how the application behaves near and beyond its breaking point.

FYI:
This test targets the public demo application provided by Grafana.
The virtual user count shown here is for demonstration purposes only.
When testing production or owned environments, determine the target load
based on the application's expected capacity and the objectives of the test.
*/

import http from "k6/http";
import { sleep } from "k6";

export const options = {
    stages: [
        {
            // Gradually increase the load to 1,500,000 Virtual Users
            duration: "20s",
            target: 1500000,
        },
    ],
};

export default function () {
    // Send a GET request to the application's homepage
    http.get(process.env.baseUrl);

    // Simulate user think time
    sleep(1);
}
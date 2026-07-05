/*
K6 Smoke Test
--------------
* Smoke testing is a critical pre-execution step prior to performance testing.
* It validates basic application availability and stability.
* If the application is offline or unstable, executing the full test suite is not meaningful.
* Therefore, a smoke test must always be executed as the first step before any further testing.

Purpose:
1. Verify that the application is up and accessible.
2. Confirm that critical endpoints are responding successfully.
3. Detect any major issues before executing larger performance tests.
4. Ensure the application is stable enough for further testing.

Configuration:
- Virtual Users (VUs): 3
- Test Duration: 30 seconds

FYI: This test targets the public demo application provided by Grafana.
Since this application is not owned or managed by me, the test uses only a
small number of virtual users to avoid placing unnecessary stress on a shared
public service.
*/

import http from "k6/http";
import { sleep } from "k6";

export const options = {
    // Run 3 concurrent virtual users for 30 seconds
    vus: 3,
    duration: "30s",
};

export default function () {
    // Step 1: Open the homepage
    http.get("https://quickpizza.grafana.com/test.k6.io");

    // Simulate user think time
    sleep(2);

    // Step 2: Visit the News page
    http.get("https://quickpizza.grafana.com/news.php");

    // Simulate user think time
    sleep(2);

    // Step 3: Call another endpoint
    http.get("https://quickpizza.grafana.com/flip_coin.php");
}
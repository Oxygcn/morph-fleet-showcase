# Morph Fleet by Morph

**[Launch the showcase](https://oxygcn.github.io/morph-fleet-showcase/)** · [Try dispatch](https://oxygcn.github.io/morph-fleet-showcase/demo.html) · [Watch the 19-second film](https://oxygcn.github.io/morph-fleet-showcase/MorphFleet.mp4) · [По-русски](README.ru.md)

[![Manhattan dispatch with a delivery from Chelsea Market to East Village](dispatch.jpg)](https://oxygcn.github.io/morph-fleet-showcase/demo.html)

Follow one Manhattan delivery across three screens. Morph Fleet is an interactive portfolio demo with 18 stops, 12 drivers and a simulated fleet.

## Try a delivery

1. In **Dispatch**, select **New order**, enter a fictional customer and choose two stops. The default driver is the closest available by road distance.
2. Select **Tracking**, copy the link and open it in a second tab of the same browser profile.
3. Switch the first tab to **Driver**, confirm pickup and complete the delivery. Watch the second tab update.
4. Check **Analytics** for fleet availability, planned distance and estimated fuel. Use the reset arrow to restore sample orders.

Jump directly to the seeded order in [Dispatch](https://oxygcn.github.io/morph-fleet-showcase/demo.html#dispatch/1048), [Driver](https://oxygcn.github.io/morph-fleet-showcase/demo.html#driver/1048) or [Tracking](https://oxygcn.github.io/morph-fleet-showcase/demo.html#tracking/1048).

## How it works

The road graph is built from vector tiles. Shortest paths between fixed stops are precomputed with Dijkstra’s algorithm. Canvas draws the map locally. Orders persist in browser storage and sync between tabs. No account or API key is needed.

This public repository contains the compiled demo and media. Development sources, tests, map builder and video renderer are private. Tracking is local to one browser. Positions, costs and travel times are simulated. Do not enter real customer information or use the routes for navigation.

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via [OpenFreeMap](https://openfreemap.org/) and © [OpenMapTiles](https://openmaptiles.org/). The derived databases [manhattan.json](manhattan.json) and [network.js](network.js) are available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Inter](inter-license.txt) · [Lucide](lucide-license.txt).

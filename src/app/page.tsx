"use client";
import React from "react";
import dynamic from "next/dynamic";
import { Position } from "@/components/ui/globe";

const POINTS = [
    { name: "San Fran", lat: 37.757557, lng: -122.413292 },
    { name: "Miami", lat: 26.576769, lng: -80.825276 },
    { name: "Chicago", lat: 41.859168, lng: -87.850717 },
    { name: "New York", lat: 40.753745, lng: -74.068095 },
    { name: "Orlando", lat: 28.626971, lng: -81.260158 },
    { name: "Denver", lat: 39.682746, lng: -104.979456 },
    { name: "London", lat: 51.515808, lng: -0.176782 },
    { name: "Manchester", lat: 53.476844, lng: -2.244764 },
    { name: "Edinburgh", lat: 55.939616, lng: -3.210740 },
    { name: "Paris", lat: 48.853856, lng: 2.333985 },
    { name: "Amsterdam", lat: 52.378030, lng: 4.855199 },
    { name: "Brussels", lat: 50.842088, lng: 4.353441 },
    { name: "LA", lat: 34.080345, lng: -118.317029 },
    { name: "Houston", lat: 29.806397, lng: -95.424220 },
    { name: "Phoenix", lat: 33.611910, lng: -112.100425 },
    { name: "San Antonio", lat: 29.467342, lng: -98.563453 },
    { name: "San Diego", lat: 32.806744, lng: -117.074855 },
    { name: "Sydney", lat: -33.879735, lng: 151.015697 },
    { name: "Melbourne", lat: -37.772642, lng: 144.882802 },
    { name: "Brisbane", lat: -27.432671, lng: 153.006872 },
    { name: "Perth", lat: -31.954618, lng: 115.950499 },
    { name: "Auckland", lat: -36.880728, lng: 174.630396 },
    { name: "Tokyo", lat: 35.716428, lng: 139.483333 },
    { name: "Beijing", lat: 39.9042, lng: 116.4074 },
    { name: "Mexico City", lat: 19.4326, lng: -99.1332 },
    { name: "Sao Paulo", lat: -23.5505, lng: -46.6333 },
    { name: "Buenos Aires", lat: -34.6037, lng: -58.3816 },
    { name: "Jakarta", lat: -6.2088, lng: 106.8456 },
    { name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    { name: "Moscow", lat: 55.7558, lng: 37.6173 },
    { name: "Istanbul", lat: 41.0082, lng: 28.9784 },
    { name: "Rio de Janeiro", lat: -22.9068, lng: -43.1729 },
    { name: "Cape Town", lat: -33.9249, lng: 18.4241 },
    { name: "Lima", lat: -12.0464, lng: -77.0428 },
    { name: "Bogotá", lat: 4.7110, lng: -74.0721 },
    { name: "Tehran", lat: 35.6892, lng: 51.3890 },
    { name: "Riyadh", lat: 24.7136, lng: 46.6753 },
    { name: "Casablanca", lat: 33.5731, lng: -7.5898 },
    { name: "Stockholm", lat: 59.3293, lng: 18.0686 },
    { name: "Kinshasa", lat: -4.4419, lng: 15.2663 },
    { name: "Vancouver", lat: 49.2827, lng: -123.1207 },
    { name: "Osaka", lat: 34.6937, lng: 135.5023 },
    { name: "Barcelona", lat: 41.3851, lng: 2.1734 },
    { name: "Helsinki", lat: 60.1699, lng: 24.9384 },
    { name: "Doha", lat: 25.276987, lng: 51.520008 },
    { name: "Tallinn", lat: 59.437, lng: 24.7536 },
    { name: "Reykjavik", lat: 64.1355, lng: -21.8954 },
    { name: "Kathmandu", lat: 27.7172, lng: 85.324 },
    { name: "Belgrade", lat: 44.8176, lng: 20.4569 },
    { name: "Cairo", lat: 30.0444, lng: 31.2357 },
    { name: "Lagos", lat: 6.5244, lng: 3.3792 },

];

const POINTS_RECORD: Record<string, { lat: number; lng: number }> = POINTS.reduce(
    (acc, { name, lat, lng }) => {
        acc[name] = { lat: lat, lng: lng };
        return acc;
    },
    {} as Record<string, { lat: number; lng: number }>
);

const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
    ssr: false,
});

export default function GlobeDemo() {
    const globeConfig = {
        ambientLight: "#38bdf8",
        arcLength: 99999,
        arcTime: 1000,
        atmosphereAltitude: 0.1,
        atmosphereColor: "#FFFFFF",
        autoRotate: true,
        autoRotateSpeed: 1.2,
        directionalLeftLight: "#ffffff",
        directionalTopLight: "#ffffff",
        emissive: "#062056",
        emissiveIntensity: 0.1,
        globeColor: "#062056",
        initialPosition: { lat: 22.3193, lng: 114.1694 },
        maxRings: 8,
        pointLight: "#ffffff",
        pointSize: 1,
        polygonColor: "rgba(255,255,255,0.7)",
        rings: 2,
        showAtmosphere: true,
        shininess: 0.9,
    };

    const sampleArcs: Position[] = [
        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["LA"] },
        { start: POINTS_RECORD["Miami"], end: POINTS_RECORD["Orlando"] },
        { start: POINTS_RECORD["Chicago"], end: POINTS_RECORD["New York"] },
        { start: POINTS_RECORD["New York"], end: POINTS_RECORD["Chicago"] },
        { start: POINTS_RECORD["Orlando"], end: POINTS_RECORD["Miami"] },
        { start: POINTS_RECORD["Denver"], end: POINTS_RECORD["Phoenix"] },
        { start: POINTS_RECORD["London"], end: POINTS_RECORD["Edinburgh"] },
        { start: POINTS_RECORD["Manchester"], end: POINTS_RECORD["London"] },
        { start: POINTS_RECORD["Edinburgh"], end: POINTS_RECORD["London"] },
        { start: POINTS_RECORD["Paris"], end: POINTS_RECORD["Brussels"] },
        { start: POINTS_RECORD["Amsterdam"], end: POINTS_RECORD["Brussels"] },
        { start: POINTS_RECORD["Brussels"], end: POINTS_RECORD["Amsterdam"] },
        { start: POINTS_RECORD["LA"], end: POINTS_RECORD["San Fran"] },
        { start: POINTS_RECORD["Phoenix"], end: POINTS_RECORD["Denver"] },
        { start: POINTS_RECORD["San Antonio"], end: POINTS_RECORD["Houston"] },
        { start: POINTS_RECORD["San Diego"], end: POINTS_RECORD["LA"] },
        { start: POINTS_RECORD["Sydney"], end: POINTS_RECORD["Melbourne"] },
        { start: POINTS_RECORD["Melbourne"], end: POINTS_RECORD["Sydney"] },
        { start: POINTS_RECORD["Brisbane"], end: POINTS_RECORD["Sydney"] },
        { start: POINTS_RECORD["Perth"], end: POINTS_RECORD["Sydney"] },
        { start: POINTS_RECORD["Auckland"], end: POINTS_RECORD["Sydney"] },
        { start: POINTS_RECORD["Beijing"], end: POINTS_RECORD["Tokyo"] },
        { start: POINTS_RECORD["Mexico City"], end: POINTS_RECORD["Lima"] },
        { start: POINTS_RECORD["Sao Paulo"], end: POINTS_RECORD["Buenos Aires"] },
        { start: POINTS_RECORD["New Delhi"], end: POINTS_RECORD["Tehran"] },
        { start: POINTS_RECORD["Moscow"], end: POINTS_RECORD["Stockholm"] },
        { start: POINTS_RECORD["Istanbul"], end: POINTS_RECORD["Tehran"] },
        { start: POINTS_RECORD["Rio de Janeiro"], end: POINTS_RECORD["Sao Paulo"] },
        { start: POINTS_RECORD["Lima"], end: POINTS_RECORD["Mexico City"] },
        { start: POINTS_RECORD["Tehran"], end: POINTS_RECORD["New Delhi"] },
        { start: POINTS_RECORD["Stockholm"], end: POINTS_RECORD["Helsinki"] },
        { start: POINTS_RECORD["Vancouver"], end: POINTS_RECORD["San Fran"] },
        { start: POINTS_RECORD["Osaka"], end: POINTS_RECORD["Tokyo"] },
        { start: POINTS_RECORD["Barcelona"], end: POINTS_RECORD["Paris"] },
        { start: POINTS_RECORD["Helsinki"], end: POINTS_RECORD["Stockholm"] },
        { start: POINTS_RECORD["Doha"], end: POINTS_RECORD["Riyadh"] },
        { start: POINTS_RECORD["Tallinn"], end: POINTS_RECORD["Helsinki"] },
        { start: POINTS_RECORD["Reykjavik"], end: POINTS_RECORD["Stockholm"] },
        { start: POINTS_RECORD["Kathmandu"], end: POINTS_RECORD["New Delhi"] },
        { start: POINTS_RECORD["Belgrade"], end: POINTS_RECORD["Stockholm"] },

        { start: POINTS_RECORD["London"], end: POINTS_RECORD["New York"] },
        { start: POINTS_RECORD["London"], end: POINTS_RECORD["Miami"] },
        { start: POINTS_RECORD["London"], end: POINTS_RECORD["Denver"] },
        { start: POINTS_RECORD["London"], end: POINTS_RECORD["Chicago"] },
        { start: POINTS_RECORD["London"], end: POINTS_RECORD["San Fran"] },
        { start: POINTS_RECORD["London"], end: POINTS_RECORD["Lima"] },
        { start: POINTS_RECORD["London"], end: POINTS_RECORD["Stockholm"] },


        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["Chicago"] },
        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["Denver"] },
        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["New York"] },
        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["Miami"] },
        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["Perth"] },
        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["Reykjavik"] },
        { start: POINTS_RECORD["San Fran"], end: POINTS_RECORD["Osaka"] },


        { start: POINTS_RECORD["Miami"], end: POINTS_RECORD["Chicago"] },
        { start: POINTS_RECORD["Miami"], end: POINTS_RECORD["Denver"] },
        { start: POINTS_RECORD["Miami"], end: POINTS_RECORD["New York"] },
        { start: POINTS_RECORD["Miami"], end: POINTS_RECORD["San Antonio"] },

        { start: POINTS_RECORD["LA"], end: POINTS_RECORD["Brisbane"] },
        { start: POINTS_RECORD["LA"], end: POINTS_RECORD["Tokyo"] },

        { start: POINTS_RECORD["Brisbane"], end: POINTS_RECORD["Perth"] },

        { start: POINTS_RECORD["Barcelona"], end: POINTS_RECORD["Riyadh"] },

        { start: POINTS_RECORD["Helsinki"], end: POINTS_RECORD["Osaka"] },
        { start: POINTS_RECORD["Helsinki"], end: POINTS_RECORD["Tokyo"] },

        { start: POINTS_RECORD["Buenos Aires"], end: POINTS_RECORD["Lima"] },
        { start: POINTS_RECORD["Buenos Aires"], end: POINTS_RECORD["Rio de Janeiro"] },

        { start: POINTS_RECORD["Beijing"], end: POINTS_RECORD["Osaka"] },
        { start: POINTS_RECORD["Beijing"], end: POINTS_RECORD["Kathmandu"] },
        { start: POINTS_RECORD["Riyadh"], end: POINTS_RECORD["Kathmandu"] },

        { start: POINTS_RECORD["Cairo"], end: POINTS_RECORD["Kathmandu"] },
        { start: POINTS_RECORD["Cairo"], end: POINTS_RECORD["Istanbul"] },

        { start: POINTS_RECORD["Lagos"], end: POINTS_RECORD["Rio de Janeiro"] },
        { start: POINTS_RECORD["Lagos"], end: POINTS_RECORD["Cairo"] },
        { start: POINTS_RECORD["Lagos"], end: POINTS_RECORD["New York"] },
    ];

    return (
        <div
            className="h-full min-h-screen flex flex-col items-center justify-center bg-white relative w-full">
            <div className="h-full mx-auto w-full relative overflow-hidden px-4">
                <div className="h-full absolute w-full  md:h-full z-10">
                    <World data={sampleArcs} globeConfig={globeConfig}/>
                </div>
            </div>
        </div>
    );
}

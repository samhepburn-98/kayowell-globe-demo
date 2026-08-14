"use client";
import { useEffect, useRef, useState } from "react";
import { Color, Fog, Group, PerspectiveCamera, Scene, Vector3 } from "three";
import ThreeGlobe from "three-globe";
import { Canvas, extend, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import countries from "@/assets/globe.json";

declare module "@react-three/fiber" {
    interface ThreeElements {
        threeGlobe: ThreeElements["mesh"] & {
            new(): ThreeGlobe;
        };
    }
}

extend({ ThreeGlobe: ThreeGlobe });

const RING_PROPAGATION_SPEED = 3;
const aspect = 1.2;
const cameraZ = 300;

const colors = ["#F6BE18", "#E34947", "#1B75BC", "#22C55E"];

export type Position = {
    start: {
        lat: number;
        lng: number;
    };
    end: {
        lat: number;
        lng: number;
    }
    color?: string;
};

export type GlobeConfig = {
    pointSize?: number;
    globeColor?: string;
    showAtmosphere?: boolean;
    atmosphereColor?: string;
    atmosphereAltitude?: number;
    emissive?: string;
    emissiveIntensity?: number;
    shininess?: number;
    polygonColor?: string;
    ambientLight?: string;
    directionalLeftLight?: string;
    directionalTopLight?: string;
    pointLight?: string;
    arcTime?: number;
    arcLength?: number;
    rings?: number;
    maxRings?: number;
    initialPosition?: {
        lat: number;
        lng: number;
    };
    autoRotate?: boolean;
    autoRotateSpeed?: number;
};

interface WorldProps {
    globeConfig: GlobeConfig;
    data: Position[];
}

type GlobePoint = {
    lat: number;
    lng: number;
    size: number;
    color: string;
    order: number;
};

export function Globe({ globeConfig, data }: WorldProps) {
    const globeRef = useRef<ThreeGlobe | null>(null);
    const groupRef = useRef<Group>(null);
    const [isInitialized, setIsInitialized] = useState(false);

    const defaultProps = {
        pointSize: 1,
        atmosphereColor: "#ffffff",
        showAtmosphere: true,
        atmosphereAltitude: 0.1,
        polygonColor: "rgba(255,255,255,0.7)",
        globeColor: "#1d072e",
        emissive: "#000000",
        emissiveIntensity: 0.1,
        shininess: 0.9,
        arcTime: 2000,
        arcLength: 0.9,
        rings: 1,
        maxRings: 3,
        ...globeConfig,
    };

    // Initialize globe only once
    useEffect(() => {
        if (!globeRef.current && groupRef.current) {
            globeRef.current = new ThreeGlobe();
            groupRef.current.add(globeRef.current);
            setIsInitialized(true);
        }
    }, []);

    // Build material when globe is initialized or when relevant props change
    useEffect(() => {
        if (!globeRef.current || !isInitialized) return;

        const globeMaterial = globeRef.current.globeMaterial() as unknown as {
            color: Color;
            emissive: Color;
            emissiveIntensity: number;
            shininess: number;
        };
        globeMaterial.color = new Color(defaultProps.globeColor);
        globeMaterial.emissive = new Color(defaultProps.emissive);
        globeMaterial.emissiveIntensity = 0.4;
        // globeMaterial.emissiveIntensity = defaultProps.emissiveIntensity || 0.1;
        globeMaterial.shininess = defaultProps.shininess || 0.9;
    }, [
        isInitialized,
        defaultProps.globeColor,
        defaultProps.emissive,
        defaultProps.emissiveIntensity,
        defaultProps.shininess,
    ]);

    // Build data when globe is initialized or when data changes
    useEffect(() => {
        if (!globeRef.current || !isInitialized || !data) return;

        const arcs = data;

        // 1. Count connections per location
        const connectionCount: Record<string, number> = {};
        arcs.forEach((arc) => {
            const startKey = `${arc.start.lat},${arc.start.lng}`;
            const endKey = `${arc.end.lat},${arc.end.lng}`;

            connectionCount[startKey] = (connectionCount[startKey] || 0) + 1;
            connectionCount[endKey] = (connectionCount[endKey] || 0) + 1;
        });

        const maxConnections = Math.max(...Object.values(connectionCount));

        const points: GlobePoint[] = [];
        arcs.forEach((arc) => {
            const startKey = `${arc.start.lat},${arc.start.lng}`;
            const endKey = `${arc.end.lat},${arc.end.lng}`;

            const startRadius = 0.2 + 1.8 * (connectionCount[startKey] / maxConnections);
            const endRadius = 0.2 + 1.8 * (connectionCount[endKey] / maxConnections);

            const color = arc.color ?? colors[Math.floor(Math.random() * colors.length)];

            points.push({
                lat: arc.start.lat,
                lng: arc.start.lng,
                size: startRadius,
                color: arc.start.lat === 51.515808 ? "#F6BE18" : color,
                order: 1,
            });

            points.push({
                lat: arc.end.lat,
                lng: arc.end.lng,
                size: endRadius,
                color: arc.end.lat === 51.515808 ? "#F6BE18" : color,
                order: 1,
            });
        });

        // 3. Remove duplicate points (keep largest size)
        const filteredPoints = points.filter((v, i, a) => {
            const idx = a.findIndex((v2) => v2.lat === v.lat && v2.lng === v.lng);
            if (idx === i) return true;
            if (v.size > a[idx].size) a[idx].size = v.size; // keep largest
            return false;
        });

        globeRef.current
            .hexPolygonsData(countries.features)
            .hexPolygonResolution(4) // Make 4
            .hexPolygonMargin(0.6)
            .showAtmosphere(defaultProps.showAtmosphere)
            .atmosphereColor(defaultProps.atmosphereColor)
            .atmosphereAltitude(defaultProps.atmosphereAltitude)
            .hexPolygonColor(() => defaultProps.polygonColor);

        // 4. Apply points and arcs to globe
        globeRef.current
            .pointsData(filteredPoints)
            .pointColor((e: object) => (e as GlobePoint).color)
            .pointsMerge(true)
            .pointAltitude(0.0)
            .pointRadius((e) => (e as GlobePoint).size)
            .pointResolution(40);

        globeRef.current
            .arcsData(arcs)
            .arcStartLat((d) => (d as Position).start.lat)
            .arcStartLng((d) => (d as Position).start.lng)
            .arcEndLat((d) => (d as Position).end.lat)
            .arcEndLng((d) => (d as Position).end.lng)
            .arcColor((e: object) => (e as Position).color ?? colors[Math.floor(Math.random() * colors.length)])
            .arcAltitude((e) => {
                const { start, end } = e as Position;
                return calcArcAltitude(start, end, 0.05, 0.35);
            })
            .arcStroke(() => [0.32, 0.28, 0.3][Math.round(Math.random() * 2)])
            .arcDashLength(defaultProps.arcLength)
            .arcDashInitialGap((e) => (e as Position & { order?: number }).order ?? 0)
            .arcDashGap(15)
            .arcDashAnimateTime(() => defaultProps.arcTime);


        globeRef.current
            .ringsData([
                { //London
                    lat: 51.515808, lng: -0.176782,
                    color: "#F6BE18"
                }
            ])
            .ringColor(() => "#F6BE18")
            .ringMaxRadius(defaultProps.maxRings)
            .ringPropagationSpeed(RING_PROPAGATION_SPEED)
            .ringRepeatPeriod(
                1000
            );
    }, [
        isInitialized,
        data,
        defaultProps.pointSize,
        defaultProps.showAtmosphere,
        defaultProps.atmosphereColor,
        defaultProps.atmosphereAltitude,
        defaultProps.polygonColor,
        defaultProps.arcLength,
        defaultProps.arcTime,
        defaultProps.rings,
        defaultProps.maxRings,
    ]);

    // Handle rings animation with cleanup
    // useEffect(() => {
    //     if (!globeRef.current || !isInitialized || !data) return;
    //
    //     const interval = setInterval(() => {
    //         if (!globeRef.current) return;
    //
    //         const newNumbersOfRings = genRandomNumbers(
    //             0,
    //             data.length,
    //             Math.floor((data.length * 4) / 5),
    //         );
    //
    //         const ringsData = data
    //             .filter((d, i) => newNumbersOfRings.includes(i))
    //             .map((d) => ({
    //                 lat: d.start.lat,
    //                 lng: d.start.lng,
    //                 color: d.color,
    //             }));
    //
    //         globeRef.current.ringsData(ringsData);
    //     }, 2000);
    //
    //     return () => {
    //         clearInterval(interval);
    //     };
    // }, [isInitialized, data]);

    return <group ref={groupRef}/>;
}

export function WebGLRendererConfig() {
    const { gl, size } = useThree();

    useEffect(() => {
        gl.setPixelRatio(window.devicePixelRatio);
        gl.setSize(size.width, size.height);
        gl.setClearColor(0xffaaff, 0);
    }, [gl, size.width, size.height]);

    return null;
}

export function World(props: WorldProps) {
    const { globeConfig } = props;
    const scene = new Scene();
    scene.fog = new Fog(0xffffff, 400, 2000);
    return (
        <Canvas scene={scene} camera={new PerspectiveCamera(50, aspect, 180, 1800)}>
            <WebGLRendererConfig/>
            <ambientLight color={globeConfig.ambientLight} intensity={0.6}/>
            <directionalLight color="#ffffff" position={new Vector3(400, 200, 400)} intensity={0.5}/>
            <directionalLight color="#ffffff" position={new Vector3(-400, 200, 400)} intensity={0.5}/>
            <directionalLight color="#ffffff" position={new Vector3(400, 200, 0)} intensity={0.5}/>
            <directionalLight color="#ffffff" position={new Vector3(-400, 200, 0)} intensity={0.5}/>
            <directionalLight color="#ffffff" position={new Vector3(0, 400, 0)} intensity={0.5}/>
            <directionalLight color="#ffffff" position={new Vector3(400, 0, 400)} intensity={0.5}/>
            {/*<pointLight*/}
            {/*    color={globeConfig.pointLight}*/}
            {/*    position={new Vector3(-200, 500, 200)}*/}
            {/*    intensity={0.8}*/}
            {/*/>*/}
            <Globe {...props} />
            <OrbitControls
                enablePan={false}
                enableZoom={false}
                minDistance={cameraZ}
                maxDistance={cameraZ}
                autoRotateSpeed={globeConfig.autoRotateSpeed ?? 0}
                autoRotate={globeConfig.autoRotate ?? false}
                minPolarAngle={Math.PI / 3.5}
                maxPolarAngle={Math.PI - Math.PI / 3}
            />
        </Canvas>
    );
}

function calcArcAltitude(
    start: {
        lat: number;
        lng: number
    },
    end: {
        lat: number;
        lng: number
    },
    baseAlt = 0.1,
    maxAlt = 0.25
) {
    const toRad = (deg: number) => (deg * Math.PI) / 180;

    const lat1 = toRad(start.lat);
    const lat2 = toRad(end.lat);
    const dLat = toRad(end.lat - start.lat);
    const dLng = toRad(end.lng - start.lng);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

    const angularDistance = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    // Normalize (0..π → 0..1)
    const t = angularDistance / Math.PI;

    // Ease curve (so short hops don’t look flat, and long hops don’t get crazy high)
    const eased = Math.sqrt(t);

    return baseAlt + eased * (maxAlt - baseAlt);
}

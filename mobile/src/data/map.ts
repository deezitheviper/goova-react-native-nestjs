import type { Pt } from "@/lib/geo";


// Pickup destination route
export const ROUTE: Pt[] = [
    [130,525],
    [130, 450],
    [250, 450],
    [250, 300],
    [310, 300],
    [310, 190]
];


export const RLEN = 515;


// Driver approach part -> pickup
export const DPath: Pt[] = [
    [250,675],
    [250,600],
    [130,600],
    [130,525],
] 

export const DLEN = 270;


//  Ambient cars that ping-pong along a road: [from,to,phase offset]
export const NEAR:[Pt, Pt, number][] = [
    [[10,450], [130,450], 0],
    [[190, 555], [190, 690], 0.7],
    [[40, 600], [175, 600], 1.3],
    [[70,380], [70, 520], 0.4],
    [[250, 470], [250, 585], 1.1],
    [[-50, 520], [-50, 650], 0.2],
    [[190, 330], [190, 440], 1.6]
]

export type RidePhase = 'home' | 'choose' | 'pickup' | 'finding' | 'arriving' | 'trip'

// Camera per phase: [scale, tx, ty] for the 390 X 844 reference frame
export const CAM: Record<RidePhase, [number, number, number]> = {
    home: [1, 65, -310],
    pickup: [1.3, 26, -382],
    choose: [0.6, 63, -2],
    finding: [1.15, 45, -344],
    arriving: [1.15, -23, -440],
    trip: [1, -25, -80]
} 



// Ride sheet height per phase (px) on the 844pt reference frame
export const SHEET_H: Record<RidePhase, number> = {
    home: 490,
    choose: 500,
    pickup: 262,
    finding: 330,
    arriving: 456,
    trip: 376
}

// Reference frame the camera values were authored for
export const REF = {w:390, h:844}

// Street Labels: [text, x, y, rotate?, fontSize?]
export const MAP_LABELS: [string, number, number, number?, number?][] = [
    ['Valencia St', 190, 560, -90],
    ['Mission St', 310, 660, -90],
    ['Guerrero St', 70, 250, -90],
    ['16th St', 390, 450],
    ['18th Street',40,300],
    ['14th Street', 200, 150],
    ['20th Street', 80, 600],
    ['Mission Dolores Street', 190, 372, 0, 9]
]



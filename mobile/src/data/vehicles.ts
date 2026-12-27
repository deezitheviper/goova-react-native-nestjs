import { IconName } from "@/components/ui/icon-glyphs";

// Lighten (p > 0) or darken (p < 0) a hex colour.
export const shade = (hex: string, p: number) => {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16;
    let g = (n >> 8) & 255;
    let b = n & 255;

    const target = p < 0 ? 0 : 255;
    const amount = Math.abs(p);
    r = Math.round((target - r) * amount + r);
    g = Math.round((target - g) * amount + g);
    b = Math.round((target - b) * amount + b);

    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

export type VehicleKind =
    | 'sedan'
    | 'hatch'
    | 'suv'
    | 'van'
    | 'lux'
    | 'exotic'
    | 'moto'
    | 'bike';

// Side-profile vehicle artwork (200x92 viewBox) as raw SVG XML.
export const vArt = (kind: VehicleKind, col: string, rim?: string) => {
    const hi = shade(col, 0.35);
    const lo = shade(col, -0.35);
    const R = rim || '#A9B0B8';

    const defs =
        '<defs>' +
        '<linearGradient id="b" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="' + hi + '"/>' +
        '<stop offset=".55" stop-color="' + col + '"/>' +
        '<stop offset="1" stop-color="' + lo + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#5E6B7A"/>' +
        '<stop offset=".5" stop-color="#252C35"/>' +
        '<stop offset="1" stop-color="#11161C"/>' +
        '</linearGradient>' +
        '<radialGradient id="r" cx=".5" cy=".5" r=".5">' +
        '<stop offset="0" stop-color="#F2F4F6"/>' +
        '<stop offset=".6" stop-color="' + R + '"/>' +
        '<stop offset="1" stop-color="' + shade(R, -0.4) + '"/>' +
        '</radialGradient>' +
        '<radialGradient id="s" cx=".5" cy=".5" r=".5">' +
        '<stop offset="0" stop-color="#000" stop-opacity=".35"/>' +
        '<stop offset="1" stop-color="#000" stop-opacity="0"/>' +
        '</radialGradient>' +
        '</defs>';

    const shadow =
        '<ellipse cx="100" cy="82" rx="90" ry="7" fill="url(#s)"/>';

    const wheel = (cx: number, r: number) =>
        '<circle cx="' + cx + '" cy="74" r="' + r + '" fill="#15181C"/>' +
        '<circle cx="' + cx + '" cy="74" r="' + r * 0.6 + '" fill="url(#r)"/>' +
        '<circle cx="' + cx + '" cy="74" r="' + r * 0.18 + '" fill="#3A4048"/>';

    const car = (
        body: string,
        glass: string,
        w1: number,
        w2: number,
        wr: number,
        extra?: string,
    ) =>
        shadow +
        '<path d="' + body + '" fill="url(#b)"/>' +
        '<path d="' + glass + '" fill="url(#g)"/>' +
        (extra || '') +
        wheel(w1, wr) +
        wheel(w2, wr);

    const lights = (fx: number, fy: number, rx: number, ry: number) =>
        '<rect x="' + fx + '" y="' + fy + '" width="7" height="3.5" rx="1.75" fill="#FFF7D6"/>' +
        '<rect x="' + rx + '" y="' + ry + '" width="7" height="3.5" rx="1.75" fill="#FF4B4B"/>';

    let artwork: string;

    switch (kind) {
        case 'hatch':
            artwork = car(
                'M13 70 L18 58 L39 53 L53 38 Q57 34 64 34 L111 34 Q119 34 124 40 L139 54 L169 57 Q180 59 184 68 L186 72 Z',
                'M59 39 L108 39 Q114 39 118 44 L129 54 L59 54 Z',
                52,
                151,
                13,
                lights(17, 61, 177, 61) +
                    '<path d="M139 55 L139 70" fill="none" stroke="#3A4048" stroke-width="1"/>',
            );
            break;
        case 'suv':
            artwork = car(
                'M12 70 L18 56 L46 52 L56 38 Q60 34 68 34 L128 34 Q137 34 143 40 L157 54 L178 58 Q187 61 189 70 Z',
                'M61 39 L127 39 Q134 39 139 44 L149 54 L61 54 Z',
                51,
                154,
                14,
                lights(16, 61, 181, 61) +
                    '<path d="M157 55 L157 70" fill="none" stroke="#3A4048" stroke-width="1"/>',
            );
            break;
        case 'van':
            artwork = car(
                'M10 72 L15 54 L35 49 L47 35 Q51 31 59 31 L133 31 Q143 31 149 38 L163 53 L181 57 Q188 60 190 69 L190 72 Z',
                'M53 37 L91 37 L91 53 L48 53 Z M97 37 L130 37 Q137 37 142 43 L152 53 L97 53 Z',
                48,
                157,
                14,
                lights(14, 61, 182, 61) +
                    '<path d="M91 37 L91 53 M163 54 L163 72" fill="none" stroke="#3A4048" stroke-width="1"/>',
            );
            break;
        case 'lux':
            artwork = car(
                'M10 70 L18 57 L41 52 L58 39 Q63 35 72 35 L119 35 Q128 35 135 41 L153 55 L177 58 Q186 60 190 69 L190 72 Z',
                'M64 40 L115 40 Q122 40 127 44 L140 54 L64 54 Z',
                52,
                154,
                13,
                lights(14, 61, 182, 61) +
                    '<path d="M153 56 L153 70" fill="none" stroke="#3A4048" stroke-width="1"/>',
            );
            break;
        case 'exotic':
            artwork = car(
                'M8 70 L15 59 L49 53 L67 43 Q74 39 82 39 L124 39 Q133 39 141 45 L158 55 L181 59 Q188 61 192 69 L192 72 Z',
                'M72 43 L121 43 Q128 43 134 48 L145 55 L72 55 Z',
                54,
                157,
                12,
                lights(12, 62, 184, 62) +
                    '<path d="M158 56 L158 70" fill="none" stroke="#3A4048" stroke-width="1"/>',
            );
            break;
        case 'moto':
            artwork =
                shadow +
                '<circle cx="49" cy="73" r="17" fill="#15181C"/>' +
                '<circle cx="49" cy="73" r="11" fill="url(#r)"/>' +
                '<circle cx="151" cy="73" r="17" fill="#15181C"/>' +
                '<circle cx="151" cy="73" r="11" fill="url(#r)"/>' +
                '<path d="M49 73 L82 44 L110 73 L49 73 L73 73 L96 44 L130 44 L151 73" fill="none" stroke="#3A4048" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
                '<path d="M74 42 L94 42 L109 53 L91 58 Z" fill="url(#b)"/>' +
                '<path d="M117 39 L137 39 M130 44 L139 52" fill="none" stroke="#3A4048" stroke-width="4" stroke-linecap="round"/>' +
                '<circle cx="99" cy="35" r="7" fill="#15181C"/>' +
                '<path d="M91 35 L107 35" fill="none" stroke="#3A4048" stroke-width="3"/>';
            break;
        case 'bike':
            artwork =
                shadow +
                '<circle cx="49" cy="73" r="17" fill="none" stroke="#15181C" stroke-width="3"/>' +
                '<circle cx="151" cy="73" r="17" fill="none" stroke="#15181C" stroke-width="3"/>' +
                '<path d="M49 73 L76 45 L108 73 L49 73 L82 73 L107 45 L151 73 M76 45 L107 45" fill="none" stroke="url(#b)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
                '<path d="M102 40 L115 40 M107 45 L116 52" fill="none" stroke="#3A4048" stroke-width="3" stroke-linecap="round"/>' +
                '<circle cx="108" cy="73" r="5" fill="#3A4048"/>';
            break;
        case 'sedan':
        default:
            artwork = car(
                'M12 70 L18 57 L42 52 L57 39 Q62 35 71 35 L119 35 Q128 35 135 41 L153 55 L178 58 Q186 60 190 69 L190 72 Z',
                'M64 40 L115 40 Q122 40 127 45 L140 55 L64 55 Z',
                52,
                155,
                13,
                lights(16, 61, 182, 61) +
                    '<path d="M153 56 L153 70" fill="none" stroke="#3A4048" stroke-width="1"/>',
            );
            break;
    }

    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 92">' +
        defs +
        artwork +
        '</svg>'
    );
};

// [name, rating, trips, years, languages]
export type Owner = [string, number, number, number, string]
export type Vehicle = {
    id:string;
    name: string;
    kind: VehicleKind;
    col: string;
    rim?: string;
    icon: IconName;
    seats: number;
    bags: number;
    power: string;
    // Price multiplier
    m: number;
    // minutes away
    eta: number;
    tag: string;
    desc: string;
    feats: string[];
    model: string;
    year: number;
    colour: string;
    plate: string;
    owner: Owner;

    // svg xml art work
    art: string;
}

const RAW: Omit<Vehicle, 'art'>[] = [
    {id:'go', name: 'Goova Go', kind: 'sedan', col:"#C9CED6", icon:'directions_car',
        seats:4, bags:2, power: 'Hybrid', m:1, eta:3, tag: 'Popular', desc: 'Affordable everyday rides',
        feats: ['Everyday sedans', 'up tp 4 riders', 'PIN verification'], model: 'Toyota Camry Hybrid', year:2024,
        colour: 'Silver', plate: '8KRB421', owner: ['Daniel Okafor', 4.92, 3214, 5, 'English, Yoruba']
    },
    {id:"saver", name: "Wait & Save", kind: 'sedan', col: '#E6E8EB', icon: 'savings', seats:4,
    bags:2, power: 'Gas', m: 0.82, eta: 12, tag: 'Save 18%',desc: 'Wait a little longer, pay less', feats: ['Pickup in 10-15 min', 'Same Go cars', 'Locked price'],
    model: 'Honda Civic', year: 2023, colour: 'White',plate:"9KCV350",owner:['Marisol Vega',4.89, 1840, 3, 'English, Spanish']
    },
    {
     id: 'green', name: 'Green', kind: 'hatch', col: '#F4F6F8', icon: 'electric_car', seats:4, bags:2, power:'Electric',m:1.04, eta:5,
     tag: 'Eco', desc:"Electric and hybrid vehicles only", feats: ['Zero tailpipe emissions', 'Whisper quite ride', 'USB-C chargers'], model: 'Tesla Model 3',
     year:2025,colour: 'Pearl White',plate: '9KEV207', owner: ['Aaron Kim', 4.95, 2210, 4, 'English, Korean'], rim: "#7FD6A0"
    },
    {
        id:"comfort", name: 'Comfort',kind: 'sedan', col: '#2C3E66', icon:'local_taxi', seats:4, bags:3, power: 'Hybrid', m:1.32, eta:4, tag: '', desc: 'Newer cars with extra legroom',
        feats: ['Extra legroom', '4.85*+ drivers', 'Quite mode on request'], model: 'Honda Accord Touring', year:2025, colour: 'Deep Blue', plate: '8KCF118',
        owner: ['Daniel Okafor', 4.92, 3214,5,'English, Yoruba']
    },
    {
        id:'xl', name: 'XL', kind:'van',col:'#5B6470', icon:'airport_shuttle',seats:6,bags:5,power:'Hybrid',m:1.62,eta:6,tag:'',desc:'Affordable rides for groups up to 6',
        feats: ['6 seats','Room for luggage','Sliding doors'], model: 'Toyota Sienna', year:2024, colour: 'Graphite', plate:'8KXL552', owner: ['Priya Shah', 4.9, 2610, 6, 'English, Hindi']
    },
    {
        id:'black', name:'Black', kind:'lux', col:'#16191D', icon:'workspace_premium', seats:4, bags:3, power:'Gas', m:2.25,eta:7,tag:'Premium',desc:'Luxury sedans with top-rated drivers',
        feats: ['Professional drivers','Water & chargers', 'Leather interior'], model:'Mercedes-Benz E-class',year:2025, colour:"Obsidian Black", plate:"7KBK901", owner:['Victor Hale',4.97, 5120,9,'English, French'],
        rim: '#D8DCE1'
    },
    {
        id:"blacksuv", name:"Black SUV", kind:'suv', col:"#1D2126", icon:'directions_car',seats:6,bags:6, power:"Gas", m:2.9, eta:9, tag:'',desc:'Premium SUVs for groups up to 6', 
        feats: ['Leather seats', '6 seats + luggage', 'Airport meet & greet'], model: 'Cadillac Escalade', year:2025,colour:'Black Raven',plate:'7KSV330', owner: ['Grace Liu', 4.96, 3980,7, 'English Mandarin'],
        rim: '#D8DCE1'
    },
    {
        id:'exotic', name:'Exotic', kind: 'exotic', col: '#FFC400', icon: 'speed',seats:2, bags:1, power: 'V10 Gas', m:6.5, eta:14, tag:'new',desc:'Supercar rides for the moments that matter',
        feats: ['Lamborghini & Ferrari', 'Chauffeur in suit', 'Photo stop included'], model: 'Lamborghini Huracan EV0', year:2024, colour: 'Giallo Yellow', plate: 'LAMBO24', owner: ['Marco Bellini',
            5.0,612,4,'English, Italian'], rim: '#2B2F35'
    },
    {
        id:'moto', name:"Moto", kind:'moto', col:'#D7263D', icon: 'two_wheeler',seats:1, bags:0, power:'Gas', m:0.55, eta:2, tag: 'Fastest', desc: 'Beat traffic on two wheels', feats: ['Helmet provided', '1 rider', 'Lane-splitting legal in CA'],
        model:'Honda CB500F',year:2024,colour:'grand Prix Red', plate:'M22904', owner: ['Kenji Mori', 4.95, 940, 2, 'English, Japanese']
    },
    {
        id:'bike', name: 'E-Bike', kind:'bike', col: '#9BCB1B', icon: 'pedal_bike',seats:1, bags:0, power:'Electric', m:0.38, eta:3, tag:'Cheapest',desc:'Unlock a pedal-assist bike nearby',
        feats:['Up to 20mph assist', 'Helmet in basket', 'Park at any rack'], model: 'Goova E-Bike Gen 3', year: 2026, colour: 'Signal Lime',plate:'B-4471',owner:['Goova Fleet', 4.8, 18200,3,'Self-ride']
    }

]

export const VEH:Vehicle[] = RAW.map(v => ({...v,art:vArt(v.kind, v.col,v.rim)}))
 
export const COURIER: Vehicle = {
    id:'courier',
    name: 'Courier',
    kind: 'moto',
    col: '#2F343A',
    art: vArt('moto','#2F343A'),
    model: 'Honda PCX',
    year: 2024,
    colour: 'Black',
    plate: 'm10021',
    owner: ['Sam Rivera', 4.97, 2300, 3, 'English'],
    bags: 1,
    power: 'Gas',
    icon: "package_2",
    seats: 0,
    m:0.8,
    eta:4,
    tag:'',
    desc: 'Same hour package delivery',
    feats: []
}


export const v0f = (id:string) => VEH.find(v => v.id === id) ?? COURIER


// Car description shown for the assigned driver per vehicle class: [model, colour]]
export const CARS:Record<string, [string, string]> = {
    exotic: ['lamborghini Huracan', 'Giallo'],
    bike: ['Goova E-Bike', 'Lime'],
    saver: ['Toyota Camry', 'Silver'],
    blacksuv: ['Cadillac Escalade', 'Black'],
    go: ['Toyota Camry', 'Silver'],
    green: ['Tesla Model 3', 'white'],
    comfort: ['Honda Accord', 'Black'],
    xl: ['Toyota Sienna', 'Grey'],
    black: ['Mercedes E-Class', 'Black'],
    moto: ['Honda PCX', 'Red'],
    Courier: ['Honda PCX', 'Red'],
}


// Black Honda Accord
export const carLabel = (vid:string) => {
    const c = CARS[vid] ?? CARS.go;
    return c[1] + '' + c[0]
}


// The assigned driver in the prototype
export const Driver = {
    name: 'Daniel Okafor',
    first: 'Daniel',
    ini: 'DO',
    rating: '4.92',
    plate: '8KRB421',
    trips: '3.214 trips',
    pin: '4821'
}
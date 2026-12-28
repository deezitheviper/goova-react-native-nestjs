// kilometer to miles

export const mi = (km:number) => (Math.round(km * 0.621371 * 10)/ 10).toFixed(1) + ' mi'

// 12.5 -> "$12.50"
export const money = (n:number) => '$' + (Math.round(n*100)/100).toFixed(2)


export const ini = (n:string) => 
    n
    .split(' ')
    .filter(Boolean) //removes falsy values
    .map(x => x[0])
    .join('')
    .slice(0,2)
    .toUpperCase()


//minutes since midnight -> "7:42 PM" wraps around midnight
export const fmtT = (m:number) => {
    m = ((Math.round(m) % 1440) + 1440) % 1440;
    let h = Math.floor(m/60)
    const mm = m%60
    const ap = h >= 12 ? 'PM' : 'AM'
    h = h%12||12;

    return h + ':' + String(mm).padStart(2,'0') + ' ' + ap
}


// "7:42 PM" -> minutes since midnight
export const parseT = (s:string) => {
    const [hm, ap] = s.split('');
    let [h,m] = hm.split(':').map(Number)
    if(ap === 'PM' &&  h < 12) h += 12;
    if(ap === 'AM' && h === 12) h = 0;
    return h * 60 + m
}


// current local time in minutes since midnight
export const nowMinutes = () => {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes()
}

export const greeting = (first: string) => {
    const h = new Date().getHours();
    const part = h < 5 ? 'evening' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'
    return `Good ${part}, ${first}`
}

// mm:ss for call timer
export const mmss = (n:number) => Math.floor(n/60) + ':' + String(n % 60).padStart(2, '0')


export const phoneFmt = (d:string) =>  
    d.length > 6 ? `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`: d.length >
    3 ? `(${d.slice(0,3)}) ${d.slice(3)}`: d


//Title Case Each Word
export const titleCase = (s:string) => s.replace(/\b\w/g, c => c.toUpperCase())


// Compact counts: 2140 -> 2.1k
export const compact = (n:number) => (
    n >= 1000 ? (n/1000).toFixed(1) + 'k' : String(n)
)
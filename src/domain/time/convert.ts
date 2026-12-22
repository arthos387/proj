import type { TimePoint } from "../model/types";



export function dateToTimePoint(dateStr: string):TimePoint|null{
    const parts=dateStr.split('-');
    if (parts.length!==3){
        return null
    }

    const[year,month,day] = parts.map(Number);

    if(!Number.isInteger(year)|| !Number.isInteger(month)||!Number.isInteger(day)|| year<0||month<1||month>12||day<1||day>31){
        return null;
    }

   const at = (year * 365 + (month - 1) * 30 + (day - 1)) * 1440;;
    return{
        at, precision:'day'
    }
}

export function timePointToDateString(tp: TimePoint):string{
    const totalDays = Math.floor(tp.at/1440);
    const year = Math.floor(totalDays/365);
    const reminder = totalDays - year*365;
    const month = Math.min(Math.floor(reminder/30)+1,12);
    const day = (reminder%30)+1;

    const yearStr = String(year).padStart(4,'0');
    const monthStr = String(month).padStart(2,'0');
    const dayStr = String(day).padStart(2,'0');
    return `${yearStr}-${monthStr}-${dayStr}`;
}
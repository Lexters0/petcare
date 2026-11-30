export type Kind='vaccine'|'medication'|'feeding'|'appointment';
export type Pet={id:string;name:string;photo?:string;species:string;breed?:string;birth?:string;weight?:string;sex?:string;notes?:string};
export type CareRecord={id:string;petId:string;kind:Kind;title:string;date?:string;nextDate?:string;time?:string;detail?:string;extra?:string;done?:boolean;doneDates?:string[]};

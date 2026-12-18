export interface BlockData{
    id:string;
    type:string;
    title:string;
    delaySec?:number;
    cancelable?: boolean;
}
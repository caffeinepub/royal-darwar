import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface OpeningHours {
    day: string;
    closeTime: string;
    openTime: string;
}
export interface MenuItem {
    name: string;
    price: bigint;
}
export interface ContactInfo {
    email: string;
    address: string;
    phone: string;
}
export interface backendInterface {
    getContactInfo(): Promise<ContactInfo>;
    getMenuItems(): Promise<Array<MenuItem>>;
    getOpeningHours(): Promise<Array<OpeningHours>>;
    getRestaurantName(): Promise<string>;
    getTagline(): Promise<string>;
}

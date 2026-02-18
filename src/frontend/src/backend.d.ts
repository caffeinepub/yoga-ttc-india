import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface School {
    id: bigint;
    country: string;
    city: string;
    name: string;
    stateOrProvince: string;
    programHours: Array<ProgramHour>;
}
export enum ProgramHour {
    p100 = "p100",
    p200 = "p200",
    p300 = "p300",
    p500 = "p500"
}
export interface backendInterface {
    addSchool(name: string, city: string, stateOrProvince: string, country: string, programHours: Array<ProgramHour>): Promise<bigint>;
    filterSchoolsByProgramHour(programHour: ProgramHour): Promise<Array<School>>;
    getAllSchools(): Promise<Array<School>>;
    getSchoolById(id: bigint): Promise<School | null>;
    searchSchoolsByName(searchText: string): Promise<Array<School>>;
}

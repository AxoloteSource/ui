export interface ICountry {
    iso2: string;
    name: string;
    dialCode: string;
    lengths: number[];
}
export declare const COUNTRIES: ICountry[];
export declare const getCountryByIso2: (iso2?: string | null) => ICountry | undefined;
export declare const getCountryByDialCode: (dialCode?: string | number | null) => ICountry | undefined;
export declare const getCountryLengths: (iso2?: string | null) => number[];
export declare const isValidNationalLength: (iso2: string | null | undefined, value: string) => boolean;
export declare const countryFlag: (iso2: string) => string;

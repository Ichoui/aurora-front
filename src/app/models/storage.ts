import type { KpCurrent, KpForecastSample, SolarCycle, SolarWind } from './aurorav3';
import type { CityCoords, LocationSelection } from './cities';
import type { ELocales } from './locales';
import type { Currently, Daily, HourClock, Hourly, MeasureUnits, TemperatureUnits } from './weather';

export interface CachedWeather {
  coords?: CityCoords;
  locale?: ELocales;
  dataCurrentWeather: Currently | null;
  dataHourly: Hourly[];
  dataSevenDay: Daily[];
  city: string;
  country: string;
  date: Date | string;
  timezoneOffset: number;
}

export interface StorageSchema {
  location: LocationSelection;
  previousLocation: CityCoords;
  weather: CachedWeather;
  locale: ELocales;
  measure: MeasureUnits;
  temperature: TemperatureUnits;
  clock: HourClock;
  ACEdate: Date | string;
  solarCycle: SolarCycle[];
  solarWind: SolarWind[];
  kpForecast: KpForecastSample[];
  kp27day: string;
  localNowcast: { coords: CityCoords; probability: number | null; updatedAt: number };
  kpCurrent: KpCurrent | null;
}

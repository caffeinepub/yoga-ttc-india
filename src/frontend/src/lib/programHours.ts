import { ProgramHour } from '@/backend';

export function programHourToLabel(hour: ProgramHour): string {
  switch (hour) {
    case ProgramHour.p100:
      return '100 Hours';
    case ProgramHour.p200:
      return '200 Hours';
    case ProgramHour.p300:
      return '300 Hours';
    case ProgramHour.p500:
      return '500 Hours';
    default:
      return 'Unknown';
  }
}

export function programHourToNumber(hour: ProgramHour): number {
  switch (hour) {
    case ProgramHour.p100:
      return 100;
    case ProgramHour.p200:
      return 200;
    case ProgramHour.p300:
      return 300;
    case ProgramHour.p500:
      return 500;
    default:
      return 0;
  }
}

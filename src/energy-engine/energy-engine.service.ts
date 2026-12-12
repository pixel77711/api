import { Injectable } from '@nestjs/common';
import { Weather } from './weather.enum.js';

@Injectable()
export class EnergyEngineService {
  calculatePvYield(
    panelWatts: number,
    peakSunHours: number,
    systemEfficiency: number,
    weather: Weather
  ): number {
    return panelWatts * peakSunHours * systemEfficiency;
  }
  calculateUsableBatteryEnergy(
  batteryVoltage: number,
  batteryCapacityAh: number,
  batteryChemistry: string,
): number {
  const depthOfDischarge =
    batteryChemistry === 'LIFEPO4' ? 0.8 : 0.5;

  return batteryVoltage * batteryCapacityAh * depthOfDischarge;
}
calculateApplianceConsumption(appliances: any[]) {
  let dayConsumption = 0;
  let nightConsumption = 0;

  for (const appliance of appliances) {
    if (!appliance.isActive) {
      continue;
    }

    dayConsumption += appliance.watts * appliance.dayHours;
    nightConsumption += appliance.watts * appliance.nightHours;
  }

  return {
    dayConsumption,
    nightConsumption,
    totalConsumption: dayConsumption + nightConsumption,
  };
}
calculateNighttimeDoD(
  nightConsumption: number,
  usableBatteryEnergy: number,
): number {
  if (usableBatteryEnergy <= 0) {
    return 0;
  }

  return (nightConsumption / usableBatteryEnergy) * 100;
}
calculateEnergyBalance(
  pvYield: number,
  totalConsumption: number,
) {
  const balance = pvYield - totalConsumption;

  return {
    surplus: balance > 0 ? balance : 0,
    deficit: balance < 0 ? Math.abs(balance) : 0,
  };
}
calculateWeatherAdjustedPvYield(
  pvYield: number,
  weather: Weather,
): number {
  const weatherFactors: Record<Weather, number> = {
    [Weather.SUNNY]: 1,
    [Weather.PARTLY_CLOUDY]: 0.75,
    [Weather.RAINY]: 0.4,
  };

  const factor =
    weatherFactors[weather] ?? 1;

  return pvYield * factor;
}
simulate(system: any, weather: Weather) {
  const pvYield = this.calculatePvYield(
    system.panelWatts,
    system.peakSunHours,
    system.systemEfficiency,
    weather
  );

  const adjustedPvYield =
    this.calculateWeatherAdjustedPvYield(
      pvYield,
      weather,
    );

  const usableBatteryEnergy =
    this.calculateUsableBatteryEnergy(
      system.batteryVoltage,
      system.batteryCapacityAh,
      system.batteryChemistry,
    );

  const consumption =
    this.calculateApplianceConsumption(system.appliances);

  const nighttimeDoD =
    this.calculateNighttimeDoD(
      consumption.nightConsumption,
      usableBatteryEnergy,
    );

  const energyBalance =
    this.calculateEnergyBalance(
      adjustedPvYield,
      consumption.totalConsumption,
    );

  return {
    weather,
    pvYield: adjustedPvYield,
    usableBatteryEnergy,
    ...consumption,
    nighttimeDoD,
    ...energyBalance,
  };
}
}
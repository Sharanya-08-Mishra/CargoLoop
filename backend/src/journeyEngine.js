import { haversineKm } from './matching.js';

// Cargo Compatibility Engine rules
// Prevents unsafe co-loading (e.g., pharma with recyclables/industrial waste)
const INCOMPATIBLE_PAIRS = [
  ['pharma', 'recyclables'],
  ['pharma', 'industrial'],
  ['food', 'recyclables'],
  ['food', 'industrial'],
  ['electronics', 'recyclables'],
];

export function checkCargoCompatibility(cargoTypeA, cargoTypeB) {
  const a = (cargoTypeA || 'general').toLowerCase();
  const b = (cargoTypeB || 'general').toLowerCase();
  for (const [x, y] of INCOMPATIBLE_PAIRS) {
    if ((a === x && b === y) || (a === y && b === x)) {
      return {
        compatible: false,
        reason: `Safety separation rule: ${a} cannot be co-loaded with ${b}`,
      };
    }
  }
  return { compatible: true, reason: 'Compatible for co-loading' };
}

export function buildJourneyIntelligence(vehicle, allPendingShipments) {
  const DIESEL_PRICE_INR = 92;
  const TRUCK_KM_PER_LITER = 4.2;

  // 1. Predictive Return-Load Intelligence
  const arrivalDate = new Date(vehicle.arrival_time);
  const predictedAvailableAt = Number.isNaN(arrivalDate.getTime())
    ? '2026-12-18T02:00:00'
    : new Date(arrivalDate.getTime() + 45 * 60 * 1000).toISOString();

  const predictedLocation = vehicle.destination_city;
  const returnOrigin = vehicle.destination_city;
  const returnDestination = vehicle.origin_city;

  // 2. Evaluate every pending shipment for Profitability + Compatibility + Pooling
  let remainingWeight = vehicle.available_weight_kg;
  let remainingVolume = vehicle.available_volume_m3;
  const pooledCargoTypes = [];
  const pooledShipments = [];
  const profitabilityAnalysis = [];

  for (const s of allPendingShipments) {
    // Check detour relative to either current corridor OR predicted return corridor
    const forwardDetour = Math.round(
      haversineKm(vehicle.origin_lat, vehicle.origin_lng, s.pickup_lat, s.pickup_lng) +
      haversineKm(vehicle.destination_lat, vehicle.destination_lng, s.destination_lat, s.destination_lng)
    );
    const returnDetour = Math.round(
      haversineKm(vehicle.destination_lat, vehicle.destination_lng, s.pickup_lat, s.pickup_lng) +
      haversineKm(vehicle.origin_lat, vehicle.origin_lng, s.destination_lat, s.destination_lng)
    );

    const isReturnLegMatch = returnDetour < forwardDetour;
    const detourKm = Math.min(forwardDetour, returnDetour);

    // Dynamic Multi-Stop Profitability Calculation
    const fuelCostInr = Math.round((detourKm / TRUCK_KM_PER_LITER) * DIESEL_PRICE_INR);
    const handlingTimePenaltyInr = 450; // loading/unloading time cost
    const incrementalCostInr = fuelCostInr + handlingTimePenaltyInr;
    const ratePerKg = vehicle.base_rate_per_kg || 6.5;
    const revenueInr = Math.round(s.total_weight_kg * ratePerKg * (s.is_reverse_logistics ? 0.85 : 0.92));
    const netProfitInr = revenueInr - incrementalCostInr;

    // Compatibility check against already pooled shipments
    let compatOk = true;
    let compatReason = 'Safe to co-load';
    for (const existingType of pooledCargoTypes) {
      const check = checkCargoCompatibility(existingType, s.cargo_type);
      if (!check.compatible) {
        compatOk = false;
        compatReason = check.reason;
        break;
      }
    }

    const fitsCapacity = s.total_weight_kg <= remainingWeight && s.total_volume_m3 <= remainingVolume;
    const isProfitable = netProfitInr >= 800 && detourKm <= 260;

    let decision = 'RECOMMENDED';
    let decisionReason = isReturnLegMatch
      ? `Predicted return-leg match (${returnOrigin} → ${returnDestination})`
      : `Forward corridor multi-stop pool (${vehicle.origin_city} → ${vehicle.destination_city})`;

    if (!isProfitable) {
      decision = 'REJECTED_UNPROFITABLE';
      decisionReason =
        detourKm > 260
          ? `Excessive detour (+${detourKm} km) makes stop unprofitable`
          : `Net profit (₹${netProfitInr}) below minimum ₹800 threshold`;
    } else if (!compatOk) {
      decision = 'REJECTED_INCOMPATIBLE';
      decisionReason = compatReason;
    } else if (!fitsCapacity) {
      decision = 'REJECTED_CAPACITY';
      decisionReason = `Exceeds remaining pooled capacity (${remainingWeight} kg left)`;
    } else {
      // Add to multi-business pool
      remainingWeight = Math.max(0, Number((remainingWeight - s.total_weight_kg).toFixed(1)));
      remainingVolume = Math.max(0, Number((remainingVolume - s.total_volume_m3).toFixed(1)));
      pooledCargoTypes.push(s.cargo_type);
      pooledShipments.push({
        shipmentId: s.id,
        trackingCode: s.tracking_code,
        businessName: s.business_name,
        title: s.title,
        cargoType: s.cargo_type,
        isReverseLogistics: Boolean(s.is_reverse_logistics),
        leg: isReturnLegMatch ? 'Predicted Return Leg' : 'Active Corridor Pool',
        weightKg: s.total_weight_kg,
        volumeM3: s.total_volume_m3,
        detourKm,
        revenueInr,
        incrementalCostInr,
        netProfitInr,
      });
    }

    profitabilityAnalysis.push({
      shipmentId: s.id,
      trackingCode: s.tracking_code,
      businessName: s.business_name,
      title: s.title,
      cargoType: s.cargo_type,
      corridor: `${s.pickup_city} → ${s.destination_city}`,
      detourKm,
      fuelCostInr,
      revenueInr,
      netProfitInr,
      decision,
      decisionReason,
    });
  }

  const currentUtilizationPct = Math.round(
    ((vehicle.max_weight_kg - vehicle.available_weight_kg) / vehicle.max_weight_kg) * 100
  );
  const pooledWeightAdded = pooledShipments.reduce((acc, s) => acc + s.weightKg, 0);
  const projectedUtilizationPct = Math.min(
    100,
    Math.round(((vehicle.max_weight_kg - remainingWeight) / vehicle.max_weight_kg) * 100)
  );
  const totalNetProfitInr = pooledShipments.reduce((acc, s) => acc + s.netProfitInr, 0);
  const emptyKmAvoided = pooledShipments.length > 0 ? Math.round(vehicle.distance_km * 0.72) : 0;
  const co2SavedKg = Math.round(emptyKmAvoided * 0.26 * 10) / 10;

  return {
    vehicle: {
      id: vehicle.vehicle_id,
      code: vehicle.code,
      type: vehicle.type,
      driverName: vehicle.driver_name,
      originCity: vehicle.origin_city,
      destinationCity: vehicle.destination_city,
      distanceKm: vehicle.distance_km,
      maxWeightKg: vehicle.max_weight_kg,
      availableWeightKg: vehicle.available_weight_kg,
    },
    prediction: {
      predictedAvailableAt,
      predictedLocation,
      predictedReturnCorridor: `${returnOrigin} → ${returnDestination}`,
      status: 'Proactive return-load search active before delivery completion',
    },
    pooling: {
      pooledCount: pooledShipments.length,
      pooledWeightAddedKg: pooledWeightAdded,
      currentUtilizationPct,
      projectedUtilizationPct,
      totalNetProfitInr,
      emptyKmAvoided,
      co2SavedKg,
      shipments: pooledShipments,
    },
    profitabilityAnalysis,
  };
}

export function simulateDisruption(scenario, targetVehicle, affectedShipments, allOtherVehicles) {
  if (scenario === 'HIGHWAY_CLOSURE') {
    const extraKm = 68;
    const extraFuelInr = Math.round((extraKm / 4.2) * 92);
    return {
      scenario: 'HIGHWAY_CLOSURE',
      vehicleCode: targetVehicle.code,
      summary: `Simulated highway closure on ${targetVehicle.origin_city} → ${targetVehicle.destination_city}. Alternate state highway adds +${extraKm} km (+1.5 hrs ETA, +₹${extraFuelInr} diesel cost).`,
      extraKm,
      extraFuelInr,
      etaDelayMinutes: 90,
      redistributions: [],
      notifications: [
        `Route diversion advisory sent to driver ${targetVehicle.driver_name} (${targetVehicle.code})`,
        `Updated ETA (+90 mins) sent to ${Math.max(1, affectedShipments.length)} affected business(es)`,
      ],
    };
  }

  // VEHICLE_BREAKDOWN -> Emergency Load Redistribution
  const redistributions = [];
  const notifications = [];
  const backupPool = allOtherVehicles.map((v) => ({
    ...v,
    remWeight: v.available_weight_kg,
    remVol: v.available_volume_m3,
  }));

  const shipmentsToMove =
    affectedShipments.length > 0
      ? affectedShipments
      : [
          {
            id: 0,
            tracking_code: 'SIM-LOAD-01',
            title: `Active cargo manifest on ${targetVehicle.code}`,
            total_weight_kg: Math.max(400, Math.round((targetVehicle.max_weight_kg - targetVehicle.available_weight_kg) * 0.5)),
            total_volume_m3: 4.5,
            business_name: 'Deccan Electronics Pvt Ltd',
            destination_city: targetVehicle.destination_city,
          },
        ];

  for (const s of shipmentsToMove) {
    // Pick nearest backup vehicle with sufficient spare capacity
    const candidate = backupPool
      .filter((v) => v.remWeight >= s.total_weight_kg && v.remVol >= (s.total_volume_m3 || 2))
      .sort((a, b) => {
        const distA = haversineKm(targetVehicle.current_lat, targetVehicle.current_lng, a.current_lat, a.current_lng);
        const distB = haversineKm(targetVehicle.current_lat, targetVehicle.current_lng, b.current_lat, b.current_lng);
        return distA - distB;
      })[0];

    if (candidate) {
      const pickupDistanceKm = Math.round(
        haversineKm(targetVehicle.current_lat, targetVehicle.current_lng, candidate.current_lat, candidate.current_lng)
      );
      candidate.remWeight -= s.total_weight_kg;
      candidate.remVol -= s.total_volume_m3 || 2;
      redistributions.push({
        trackingCode: s.tracking_code,
        title: s.title,
        weightKg: s.total_weight_kg,
        reassignedTo: candidate.code,
        backupDriver: candidate.driver_name,
        backupCorridor: `${candidate.origin_city} → ${candidate.destination_city}`,
        distanceToTransferKm: pickupDistanceKm,
        status: 'REASSIGNED',
      });
      notifications.push(
        `Notified ${s.business_name}: ${s.tracking_code} reassigned from ${targetVehicle.code} to ${candidate.code} (${pickupDistanceKm} km away).`
      );
    } else {
      redistributions.push({
        trackingCode: s.tracking_code,
        title: s.title,
        weightKg: s.total_weight_kg,
        reassignedTo: 'NONE',
        status: 'ESCALATED_TO_DISPATCH',
      });
      notifications.push(
        `Alert: No single backup truck has ${s.total_weight_kg} kg spare capacity for ${s.tracking_code}; escalated to regional dispatch.`
      );
    }
  }

  return {
    scenario: 'VEHICLE_BREAKDOWN',
    vehicleCode: targetVehicle.code,
    summary: `Simulated breakdown of ${targetVehicle.code} near ${targetVehicle.current_city}. Evaluated ${backupPool.length} active fleet vehicles and redistributed ${redistributions.filter((r) => r.status === 'REASSIGNED').length}/${redistributions.length} shipments.`,
    redistributions,
    notifications,
  };
}

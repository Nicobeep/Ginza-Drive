/* Ginza Drive: deterministic 2D spatial bins for proximity decisions. */
(function (scope) {
  'use strict';
  // Uses tuple strings rather than arithmetic hashes: adjacent bins cannot alias.
  function createNeighborhood(cars, people, lights, cellSize = 24) {
    const bins = new Map(),spares=[];
    const cell = (value) => Math.floor(value / cellSize);
    const key = (x, z) => x + ',' + z;
    for (const signal of lights) signal.walkers = people.filter(p => p.j === signal);
    function nearby(actor, range, group,result=[]) {
      result.length=0;
      const minX = cell(actor.x - range), maxX = cell(actor.x + range);
      const minZ = cell(actor.z - range), maxZ = cell(actor.z + range);
      for (let x = minX; x <= maxX; x++) for (let z = minZ; z <= maxZ; z++) {
        const bin = bins.get(key(x, z));
        if (!bin) continue;
        for (const item of bin[group]) {
          if (item !== actor && Math.abs(actor.x - item.x) < range &&
              Math.abs(actor.z - item.z) < range) result.push(item);
        }
      }
      return result;
    }
    return function refreshNeighborhood() {
      for(const bin of bins.values()){bin.people.length=bin.cars.length=0;spares.push(bin)}
      bins.clear();
      for (const [items, group] of [[cars, 'cars'], [people, 'people']]) {
        for (const item of items) {
          const id = key(cell(item.x), cell(item.z));
          let bin = bins.get(id);
          if (!bin) { bin = spares.pop() || { cars: [], people: [] }; bins.set(id, bin); }
          bin[group].push(item);
        }
      }
      // The 13 m pedestrian vehicle test lies inside each driver's 24 m search.
      for(const p of people){if(p.vehicles)p.vehicles.length=0;else p.vehicles=[]}
      for (let i=0;i<cars.length;i++){
        const vehicle=cars[i];vehicle.order=i;
        vehicle.walkers = nearby(vehicle,24,'people',vehicle.walkers);
        for(const p of vehicle.walkers)if(Math.abs(p.x-vehicle.x)<13&&Math.abs(p.z-vehicle.z)<13)p.vehicles.push(vehicle);
        vehicle.neighbors = nearby(vehicle,38,'cars',vehicle.neighbors);
      }

    };
  }
  // Broadphase for rigid vehicle collision. Six-metre bins with 3-by-3
  // neighboring cells cover the five-metre conservative narrowphase envelope.
  // Iterating in input order preserves deterministic pair resolution order.
  function forEachNearVehiclePair(vehicles, resolve, cellSize = 6) {
    const bins = new Map();
    const bucketKey = (x, z) => x + ',' + z;
    for (let i = 0; i < vehicles.length; i++) {
      const a = vehicles[i], x = Math.floor(a.x / cellSize), z = Math.floor(a.z / cellSize);
      for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
        const candidates = bins.get(bucketKey(x + dx, z + dz));
        if (!candidates) continue;
        for (const j of candidates) {
          const b = vehicles[j];
          if (Math.abs(a.x - b.x) <= 4.65 && Math.abs(a.z - b.z) <= 4.65) resolve(a, b);
        }
      }
      const id = bucketKey(x, z);
      let bucket = bins.get(id);
      if (!bucket) { bucket = []; bins.set(id, bucket); }
      bucket.push(i);
    }
  }
  scope.GinzaSpatial = Object.freeze({ createNeighborhood, forEachNearVehiclePair });
})(window);

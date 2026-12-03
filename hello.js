console.log("PlantPal is growing!");

const plants = ["🌱 Monstera", "🪴 Snake Plant", "🌿 Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Peace Lily", moisture: 18 },
  { name: "Aloe Vera", moisture: 45 },
  { name: "Spider Plant", moisture: 30 },
];

/**
The fix I made is that the logical was it was printing the plants with 
moisture ABOVE 30 (p.moisture > 30) so I just changed the greater than 
sign to less than sign
**/

/**
Since the func needsWater is looking for below 30 moisture, then a plant 
that has 30 moisture should not need water
**/

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
import type { DiagnosisInput, DiagnosisPossibility, DiagnosisResult } from '@/types/agri';

export const CROP_OPTIONS = [
  'Tomato',
  'Paddy (Rice)',
  'Groundnut',
  'Banana',
  'Chilli',
  'Brinjal',
  'Cotton',
];

export const GROWTH_STAGE_OPTIONS = [
  'Nursery / Seedling',
  'Vegetative / Tillering',
  'Flowering / Panicle Initiation',
  'Fruiting / Pod Filling',
  'Maturation / Near Harvest',
];

export const SYMPTOM_OPTIONS = [
  'Brown concentric spots on older leaves',
  'Yellow halo around leaf spots',
  'Curled / cupped young leaves',
  'Fine webbing or tiny insects under leaves',
  'Uniform yellowing of older lower leaves',
  'Sudden daytime wilting despite moist soil',
  'White powdery coating on leaf surface',
  'Water-soaked dark patches or stem rot',
];

export function evaluateCropDiagnosis(input: DiagnosisInput): DiagnosisResult {
  const symptomsLower = input.selectedSymptoms.join(' ').toLowerCase();
  const notesLower = input.notes.toLowerCase();
  const combined = `${symptomsLower} ${notesLower} ${input.cropName.toLowerCase()}`;

  const possibilities: DiagnosisPossibility[] = [];

  if (
    combined.includes('concentric') ||
    combined.includes('halo') ||
    combined.includes('blight') ||
    combined.includes('spot')
  ) {
    possibilities.push({
      conditionName:
        input.cropName.toLowerCase().includes('paddy')
          ? 'Possible Brown Spot or Leaf Blast (Fungal Leaf Spot)'
          : 'Possible Early Blight (Alternaria) or Target Leaf Spot',
      conditionType: 'Fungal',
      confidenceLevel: input.hasImage ? 'Moderate' : 'Low',
      confidencePercent: input.hasImage ? 68 : 48,
      matchingSymptoms: input.selectedSymptoms.filter(
        (s) => s.toLowerCase().includes('spot') || s.toLowerCase().includes('halo')
      ),
      possibleCauses: [
        'High humidity, morning dew, or soil splash during irrigation onto lower leaves',
        'Dense canopy with limited airflow around lower stems',
        'Previous crop residue harbouring fungal spores in soil',
      ],
      recommendedActions: [
        'Remove and safely dispose of severely spotted lower leaves away from the field.',
        'Switch to morning root-zone irrigation; avoid overhead watering in late evening.',
        'Monitor spread across 10–15 neighbouring plants over 48 hours.',
      ],
      naturalOptions: [
        'Preventive foliar spray of Pseudomonas fluorescens (5g/L) or Neem Oil 1500 ppm (3 ml/L) in late afternoon.',
        'Apply dry straw mulch around plant bases to stop soil-borne spore splash.',
      ],
      precautions: [
        'Do not spray copper or chemical fungicides mixed with live Trichoderma/Pseudomonas.',
        'If lesions spread rapidly to stems or fruits, verify with local KVK/agri officer before selecting targeted treatment.',
      ],
    });
  }

  if (
    combined.includes('curl') ||
    combined.includes('webbing') ||
    combined.includes('insects') ||
    combined.includes('mite') ||
    combined.includes('whitefly')
  ) {
    possibilities.push({
      conditionName: 'Possible Sucking Pest Pressure (Whitefly / Thrips / Mites) or Viral Leaf Curl',
      conditionType: 'Pest',
      confidenceLevel: input.hasImage ? 'Moderate' : 'Low',
      confidencePercent: input.hasImage ? 62 : 44,
      matchingSymptoms: input.selectedSymptoms.filter(
        (s) => s.toLowerCase().includes('curl') || s.toLowerCase().includes('insect') || s.toLowerCase().includes('webbing')
      ),
      possibleCauses: [
        'Whiteflies, thrips, or red spider mites feeding on leaf undersides',
        'Possible begomovirus/tospovirus transmitted earlier by sucking insects (cannot be confirmed from photo alone)',
        'Dry warm spells favouring rapid mite & thrips multiplication',
      ],
      recommendedActions: [
        'Inspect leaf undersides with a hand lens in morning light for whiteflies, thrips, or tiny mites.',
        'Install 12–15 yellow and blue sticky traps per acre just above canopy height.',
        'Rogue out isolated plants showing severe stunted leaf curl early to reduce vector spread.',
      ],
      naturalOptions: [
        'Spray 5% NSKE or Cold-Pressed Neem Oil (3 ml/L + 1 ml mild soap emulsifier) targeting leaf undersides.',
        'Spray plain water jet or wettable sulphur (for mites only, not during >35°C heat) after local confirmation.',
      ],
      precautions: [
        'If viral leaf curl is already systemic, sprays will NOT reverse existing curled leaves—focus on vector control and protecting healthy plants.',
      ],
    });
  }

  if (combined.includes('yellowing') || combined.includes('nutrient')) {
    possibilities.push({
      conditionName: 'Possible Nitrogen / Magnesium Deficiency or Root Zone Stress',
      conditionType: 'Nutrient Deficiency',
      confidenceLevel: 'Low',
      confidencePercent: 45,
      matchingSymptoms: input.selectedSymptoms.filter((s) => s.toLowerCase().includes('yellow')),
      possibleCauses: [
        'Low available soil nitrogen or leached nutrients after heavy rain/excess irrigation',
        'Compacted or waterlogged root zone reducing nutrient uptake even when soil has fertilizer',
        'Early root nematode or root-rot injury mimicking nutrient deficiency',
      ],
      recommendedActions: [
        'Gently dig 1 healthy and 1 yellowing plant root to check for white root growth vs brown rot or root knots.',
        'Check drainage and avoid standing water in non-paddy crops.',
      ],
      naturalOptions: [
        'Top-dress well-cured vermicompost (250g/plant) or apply Panchagavya / Jeevamrutham with soil moisture.',
        'For acute deficiency verified by soil test, organic manures release slowly so consult local agronomist for balanced correction.',
      ],
      precautions: [
        'Yellowing caused by root rot or waterlogging worsens if extra nitrogen is dumped onto wet soil.',
      ],
    });
  }

  if (combined.includes('wilt') || combined.includes('rot') || combined.includes('water-soaked')) {
    possibilities.push({
      conditionName: 'Possible Vascular Wilt (Fusarium / Bacterial) or Collar Root Rot',
      conditionType: 'Fungal',
      confidenceLevel: input.hasImage ? 'Moderate' : 'Low',
      confidencePercent: input.hasImage ? 58 : 42,
      matchingSymptoms: input.selectedSymptoms.filter(
        (s) => s.toLowerCase().includes('wilt') || s.toLowerCase().includes('rot')
      ),
      possibleCauses: [
        'Soil-borne Fusarium, Ralstonia (bacterial wilt), or Pythium/Sclerotium collar rot',
        'Poor bed drainage or repeated planting of same Solanaceous crop (tomato/brinjal/chilli) without rotation',
      ],
      recommendedActions: [
        'Perform a simple clean-glass stem ooze test: suspend a cut lower stem in clear water—milky threads suggest bacterial wilt (cannot be cured by fungicides).',
        'Avoid flooding from infected rows into healthy rows.',
      ],
      naturalOptions: [
        'Drench surrounding healthy root zones preventively with Trichoderma viride + Pseudomonas fluorescens enriched slurry.',
        'Plan crop rotation with marigold, paddy, or pulses before the next cycle.',
      ],
      precautions: [
        'Do not compost wilted stems back into the vegetable bed; burn or bury deeply away from fields.',
      ],
    });
  }

  if (possibilities.length === 0) {
    possibilities.push({
      conditionName: 'General Early Leaf Stress / Mixed Biotic & Environmental Factors',
      conditionType: 'Water / Environmental Stress',
      confidenceLevel: 'Low',
      confidencePercent: 38,
      matchingSymptoms: input.selectedSymptoms.length > 0 ? input.selectedSymptoms : ['General field observation'],
      possibleCauses: [
        'Early-stage pest feeding, localized moisture stress, or heat/wind scorch',
        'Insufficient symptom specificity from current inputs alone',
      ],
      recommendedActions: [
        'Upload a sharp close-up of both the upper and lower leaf surface plus the stem base.',
        'Check soil moisture 5 cm below surface and inspect 10 plants across the plot.',
      ],
      naturalOptions: [
        'Maintain balanced soil moisture and mulch; avoid unnecessary broad-spectrum spraying until cause is clearer.',
      ],
      precautions: [
        'Never apply strong pesticides blindly without identifying the target pest or disease.',
      ],
    });
  }

  return {
    confirmedObservations: {
      cropName: input.cropName,
      growthStage: input.growthStage,
      location: input.location || 'Not specified',
      reportedSymptoms: input.selectedSymptoms,
      imageProvided: input.hasImage,
      imageName: input.imageName,
    },
    disclaimer:
      'An image and symptom checklist alone CANNOT confirm a plant disease, pest, or nutrient deficiency with certainty. Lab microscopy, stem/root inspection, and local Krishi Vigyan Kendra (KVK) guidance are recommended before major interventions.',
    possibilities,
    whenToSeekExpert:
      'Contact your nearest KVK or Block Agriculture Officer immediately if more than 15–20% of plants show sudden wilting, spreading leaf necrosis, or unknown stem lesions.',
  };
}

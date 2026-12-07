import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });

const recipe = [
  'Ayam Rica-Rica (Manado) - serves 3',
  '',
  'Chicken: 600 g bone-in skin-on thighs; 3 tbsp coconut oil; 1 tsp salt; juice of 1 lime.',
  'Paste: 8 large red chillies, seeded, 6 bird\'s-eye chillies, 7 shallots, 4 garlic cloves, 4 cm ginger.',
  'Aromatics: 2 lemongrass stalks bruised, 6 kaffir lime leaves torn, 2 tomatoes chopped, 1/2 tsp palm sugar, 150 ml water, 30 g lemon basil (kemangi).',
  '',
  '1. Rub chicken with salt and lime; rest 15 min. Pound or pulse paste coarsely.',
  '2. Heat oil in a wok over medium-high; brown chicken 4 min a side, then remove. Fry paste, lemongrass and lime leaves in the same oil over medium heat 7 min, stirring, until dark red and glossy, the raw smell gone.',
  '3. Return chicken with tomatoes, palm sugar and water. Simmer uncovered over medium-low 18 min, turning twice, until the sauce is thick and oily and the meat is opaque at the bone. Fold in kemangi 30 sec until wilted.',
  'Serve over hot rice: glossy red sauce, fierce chilli first, then warm ginger, bright tomato and lemon basil.'
].join('\n') + '\n';

writeFileSync(join(outputDir, 'entry.txt'), recipe, 'utf8');

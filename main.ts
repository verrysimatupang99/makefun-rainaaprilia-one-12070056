import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const recipe = [
  'Ayam Goreng Lengkuas (Sundanese), serves 4',
  'Chicken: 4 bone-in skin-on thighs (800g); 270ml water; 600ml neutral oil.',
  'Paste: 80g shallots; 20g garlic; 3 toasted candlenuts; 15g turmeric; 10g ginger; 2 tsp toasted coriander seeds; 1 1/2 tsp salt; 30ml water.',
  'Aromatics: 150g galangal, grated; 2 lemongrass stalks, bruised; 2 daun salam leaves; 3 kaffir lime leaves.',
  '1. Grind the paste smooth. In a wide pot, coat chicken with paste, aromatics and remaining water.',
  '2. Ungkep: cover; simmer over medium-low heat 25 min, turning once. Uncover; cook 8-10 min, stirring, until almost dry and galangal coats the chicken.',
  '3. Discard stalks and leaves. Scrape coating into a sieve; press dry. Cool chicken 10 min; pat dry.',
  '4. Heat oil in a wok to 170C. Fry chicken in 2 batches, 5-7 min each, turning once, until deep golden, crisp and 75C at the bone; drain. Reduce heat to medium. Fry galangal 60-90 sec, stirring, until golden; lift out and drain.',
  'Serve juicy chicken on rice under crisp citrus-pine floss.'
].join('\n');

writeFileSync(join(outputDir, 'entry.txt'), recipe, 'utf8');

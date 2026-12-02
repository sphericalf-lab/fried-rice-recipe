// Fried rice recipe entry: writes the recipe text to /output/entry.txt.
// Gate: 1-1000 characters; recipe is 994 characters, 12 ingredients, 7 steps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const recipe = "Miso Butter Fried Rice\nSauce: 1 tbsp white miso, 1 tbsp sweet soy sauce, 1 tbsp soy sauce, 1 tsp sesame oil. Mix.\nYou need: 2 cups day-old jasmine rice, 2 eggs, 150 g chicken thigh diced, 3 garlic cloves minced, 2 shallots sliced, 1 red chili sliced, 2 spring onions chopped, 1 tbsp butter.\n1. Whisk the sauce. 2. Fry eggs in hot oil 1 min, edges crisp; set aside. 3. Sear chicken on highest heat 3 min until browned. 4. Add garlic, shallots, chili; fry 30 sec. 5. Add rice, press flat, leave untouched 60 sec to char and smoke. 6. Pour sauce, toss hard 2 min. 7. Melt butter through, fold eggs and spring onions back in. Serve hot.\nTwist: a miso-butter glaze, savoury, nutty and caramelised, lifts plain rice somewhere new.\nVariations: swap chicken for prawns or firm tofu; stir in kimchi for heat and tang.\nTips: use cold day-old rice so grains stay separate; keep the wok screaming hot and let the rice sit still to get smoky; toss the sauce in fast at the end so the rice never goes soggy.\n";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), recipe);

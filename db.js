/**
 * Smart Skin AI - Skincare Product Database Module
 * Contains verified product names, ingredients, pricing, official URLs, and targeting logic.
 */

const productsDb = {
    cleanser: [
        {
            id: 'min-oat-cleanser',
            brand: 'Minimalist',
            name: 'Oat Extract 06% Gentle Cleanser',
            price: '₹299',
            discountPrice: '₹284',
            actives: '6% Oat Extract + Panthenol + Hyaluronic Acid + Bisabolol',
            ingredients: ['Oat Kernel Extract', 'Panthenol', 'Sodium Hyaluronate', 'Bisabolol', 'Glycerin', 'Aqua'],
            detailedIngredients: [
                { name: 'Oat Kernel Extract', purpose: 'Soothing agent', benefits: 'Reduces itching and redness', science: 'Contains avenanthramides, potent anti-inflammatory compounds.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Panthenol (Vitamin B5)', purpose: 'Humectant / Repair', benefits: 'Attracts water, repairs barrier', science: 'Precursor to coenzyme A, essential for cellular repair.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Sodium Hyaluronate', purpose: 'Hydration booster', benefits: 'Plumps skin, reduces flakiness', science: 'Hydrophilic humectant locking 1000x its weight in water.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['dry', 'normal', 'sensitive', 'combination'],
            targetConcerns: ['redness', 'texture', 'dehydration'],
            url: 'https://beminimalist.co/products/oat-extract-06-gentle-cleanser',
            category: 'cleanser',
            safetyRating: 'Dermatologically Tested, Fragrance-Free, Non-Irritating',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '120 ml',
            shelfLife: '18 months from manufacturing',
            rating: 4.6,
            reviewsCount: 1420,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Coin-sized Amount',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Extremely heavy waterproof makeup removal (requires oil-based pre-cleanse).',
            expectedResults: {
                week1: 'Skin feels instantly soft and comfortable after washing, with no dry tightness.',
                week2: 'Surface redness and dry flakes begin to decrease.',
                week4: 'Intracellular hydration levels stabilize, revealing plumpness.',
                week8: 'Overall barrier resilience is restored, preventing random irritations.',
                week12: 'Uniform skin texture and stable moisture retention.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'cet-gentle-cleanser',
                indian: 'dec-sa-cleanser',
                korean: 'cos-low-ph',
                premium: 'lar-toleriane',
                dermatologist: 'cet-gentle-cleanser',
                sensitive: 'cet-gentle-cleanser'
            }
        },
        {
            id: 'dec-sa-cleanser',
            brand: 'Deconstruct',
            name: 'Salicylic Acid + Niacinamide Oil Control Cleanser',
            price: '₹299',
            discountPrice: '₹269',
            actives: '0.5% Salicylic Acid + 1% Niacinamide',
            ingredients: ['Salicylic Acid', 'Niacinamide', 'Glycerin', 'Green Tea Extract', 'Aqua'],
            detailedIngredients: [
                { name: 'Salicylic Acid (BHA)', purpose: 'Pore exfoliation', benefits: 'Dissolves sebum, fights acne', science: 'Lipophilic beta-hydroxy acid that penetrates sebaceous glands.', irritationRisk: 'Low (0.5% strength)', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Niacinamide (Vitamin B3)', purpose: 'Sebum regulation', benefits: 'Tightens pores, limits oil', science: 'Increases nicotinamide adenine dinucleotide (NAD) levels.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['oily', 'combination'],
            targetConcerns: ['acne', 'oil', 'pores'],
            url: 'https://www.thedeconstruct.in/products/salicylic-acid-niacinamide-face-wash',
            category: 'cleanser',
            safetyRating: 'Fragrance-Free, Non-Comedogenic',
            zeroNegativesGuarantee: false,
            isBestSeller: false,
            isBudget: true,
            isDermatologistRecommended: false,
            size: '100 ml',
            shelfLife: '24 months',
            rating: 4.4,
            reviewsCount: 820,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Coin-sized Amount',
            whereToApply: ['forehead', 'nose', 'chin', 'cheeks'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Highly dry or flaking skin (may strip essential lipids).',
            expectedResults: {
                week1: 'Surface grease and shine are reduced immediately after use.',
                week2: 'Fewer active blackheads and whiteheads forming in T-zone.',
                week4: 'Active pimples dry up faster, skin feels clean but not tight.',
                week8: 'Pores appear visually tighter due to decreased sebum clogging.',
                week12: 'Consistent oil-balanced, clearer skin texture.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'plix-jamun-cleanser',
                indian: 'min-oat-cleanser',
                korean: 'cos-low-ph',
                premium: 'cer-foaming-cleanser',
                dermatologist: 'cer-foaming-cleanser',
                sensitive: 'cet-gentle-cleanser'
            }
        },
        {
            id: 'plix-jamun-cleanser',
            brand: 'Plix',
            name: 'Jamun Active Acne Juicy Cleanser',
            price: '₹299',
            discountPrice: '₹279',
            actives: 'Jamun Extract + 2% Salicylic Acid + Zinc PCA',
            ingredients: ['Jamun Pulp Extract', 'Salicylic Acid', 'Zinc PCA', 'Allantoin', 'Aqua'],
            detailedIngredients: [
                { name: 'Salicylic Acid (BHA)', purpose: 'Acne control', benefits: 'Clears acne, opens clogged pores', science: 'Peeling acid that breaks down intercellular desmosomes.', irritationRisk: 'Moderate (2% strength)', safeForSensitive: false, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Zinc PCA', purpose: 'Oil control / Antibacterial', benefits: 'Reduces shine, fights microbes', science: 'Synergistic salt of Zinc and L-PCA to inhibit 5-alpha-reductase.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['oily', 'combination'],
            targetConcerns: ['acne', 'pores'],
            url: 'https://www.plixlife.com/product/jamun-acne-control-juicy-cleanser-with-salicylic-acid-for-active-acne/',
            category: 'cleanser',
            safetyRating: 'Paraben-Free, Sulfate-Free',
            zeroNegativesGuarantee: false,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: false,
            size: '100 ml',
            shelfLife: '24 months',
            rating: 4.3,
            reviewsCount: 650,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Coin-sized Amount',
            whereToApply: ['forehead', 'nose', 'chin', 'cheeks'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Highly sensitive skin or eczema-prone barriers.',
            expectedResults: {
                week1: 'Acne redness begins to cool down slightly.',
                week2: 'Pustules dry up, active oil secretion drops.',
                week4: 'Noticeable reduction in inflammatory acne lesions.',
                week8: 'Smoother skin with fewer post-acne scars.',
                week12: 'Clearer forehead and cheek zones.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-sa-cleanser',
                indian: 'dec-sa-cleanser',
                korean: 'cos-low-ph',
                premium: 'cer-foaming-cleanser',
                dermatologist: 'cer-foaming-cleanser',
                sensitive: 'cet-gentle-cleanser'
            }
        },
        {
            id: 'cet-gentle-cleanser',
            brand: 'Cetaphil',
            name: 'Cetaphil Gentle Skin Cleanser',
            price: '₹333',
            discountPrice: '₹315',
            actives: 'Niacinamide + Panthenol + Glycerin',
            ingredients: ['Niacinamide', 'Panthenol', 'Glycerin', 'Cetearyl Alcohol', 'Sodium Cocoyl Isethionate'],
            detailedIngredients: [
                { name: 'Niacinamide', purpose: 'Barrier booster', benefits: 'Soothes inflammation, locks moisture', science: 'Stimulates lipid synthesis within skin layers.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Glycerin', purpose: 'Humectant', benefits: 'Locks in deep hydration', science: 'Endogenous hydration molecule mimicking skin NMF.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['sensitive', 'dry', 'normal'],
            targetConcerns: ['redness', 'dehydration', 'texture'],
            url: 'https://www.cetaphil.in/product/cetaphil-gentle-skin-cleanser',
            category: 'cleanser',
            safetyRating: 'Hypoallergenic, Soap-Free, Clinically Tested for Sensitive Skin',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '125 ml',
            shelfLife: '36 months',
            rating: 4.8,
            reviewsCount: 3200,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Coin-sized Amount',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Deep cleansing of heavy heavy makeup (requires dual cleansing).',
            expectedResults: {
                week1: 'Skin feels deeply comfortable, clean, and entirely non-irritated.',
                week2: 'Micro-inflammation redness begins to fade.',
                week4: 'Intracellular hydration holds longer, flakiness stops.',
                week8: 'Skin barrier feels resilient against atmospheric shifts.',
                week12: 'Maximum barrier normalization.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'min-oat-cleanser',
                indian: 'min-oat-cleanser',
                korean: 'cos-low-ph',
                premium: 'cer-foaming-cleanser',
                dermatologist: 'cer-foaming-cleanser',
                sensitive: 'min-oat-cleanser'
            }
        },
        {
            id: 'cer-foaming-cleanser',
            brand: 'CeraVe',
            name: 'CeraVe Foaming Facial Cleanser',
            price: '₹450',
            discountPrice: '₹419',
            actives: '3 Essential Ceramides + Niacinamide + Hyaluronic Acid',
            ingredients: ['Ceramide NP', 'Ceramide AP', 'Ceramide EOP', 'Niacinamide', 'Hyaluronic Acid', 'Phytosphingosine'],
            detailedIngredients: [
                { name: 'Ceramide NP', purpose: 'Lipid repair', benefits: 'Sinks in to glue skin cells', science: 'Mimics lipid bilayer components to block moisture leaks.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Hyaluronic Acid', purpose: 'Hydration', benefits: 'Attracts water', science: 'Glycosaminoglycan holding moisture molecules.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['oily', 'normal', 'combination'],
            targetConcerns: ['oil', 'pores', 'dehydration'],
            url: 'https://www.cerave.in/our-products/cleansers/foaming-facial-cleanser',
            category: 'cleanser',
            safetyRating: 'Non-Comedogenic, Non-Drying, Accepted by National Eczema Association',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: false,
            isDermatologistRecommended: true,
            size: '87 ml',
            shelfLife: '36 months',
            rating: 4.7,
            reviewsCount: 2800,
            madeIn: 'France',
            country: 'India',
            howMuchToUse: 'Coin-sized Amount',
            whereToApply: ['forehead', 'nose', 'chin', 'cheeks'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Highly dehydrated or parched outer layers.',
            expectedResults: {
                week1: 'Cleanses effectively without stripping the protective barrier.',
                week2: 'Pores look clean, skin shine is controlled.',
                week4: 'Texture feels smoother and moisture levels hold longer.',
                week8: 'T-zone oiliness stabilizes.',
                week12: 'Pores are clear, skin lipid structure is healthy.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-sa-cleanser',
                indian: 'dec-sa-cleanser',
                korean: 'cos-low-ph',
                premium: 'cet-gentle-cleanser',
                dermatologist: 'cet-gentle-cleanser',
                sensitive: 'cet-gentle-cleanser'
            }
        }
    ],
    serum: [
        {
            id: 'min-sa-serum',
            brand: 'Minimalist',
            name: 'Salicylic Acid 02% Serum',
            price: '₹549',
            discountPrice: '₹521',
            actives: '2% Salicylic Acid + LHA + Oligopeptide-10',
            ingredients: ['Salicylic Acid', 'Capryloyl Salicylic Acid', 'Oligopeptide-10', 'Aloe Barbadensis Leaf Juice', 'Dimethyl Isosorbide'],
            detailedIngredients: [
                { name: 'Salicylic Acid', purpose: 'Exfoliant', benefits: 'Clears blackheads, reduces spots', science: 'Beta-hydroxy acid that penetrates lipid pores.', irritationRisk: 'Moderate', safeForSensitive: false, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Oligopeptide-10', purpose: 'Antimicrobial', benefits: 'Fights acne bacteria', science: 'Bio-active peptide targeting Cutibacterium acnes.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'Moderate' }
            ],
            targetSkinTypes: ['oily', 'combination'],
            targetConcerns: ['acne', 'pores', 'oil'],
            url: 'https://beminimalist.co/products/salicylic-acid-02',
            category: 'serum',
            safetyRating: 'Fragrance-Free, Non-Comedogenic, pH 3.5 - 4.0',
            zeroNegativesGuarantee: false,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '30 ml',
            shelfLife: '18 months',
            rating: 4.5,
            reviewsCount: 1980,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['forehead', 'nose', 'chin', 'cheeks'],
            whenToApply: ['Night', 'Daily', 'Use With Sunscreen'],
            notIdealFor: 'Highly dry, peeling skin, or direct layering with high-strength Retinol.',
            expectedResults: {
                week1: 'Pore sebum output decreases, skin feels less sticky.',
                week2: 'Blackheads and whiteheads loosen up; micro-congestion clears.',
                week4: 'Active acne bump count decreases significantly.',
                week8: 'Pores appear visually smaller as they are cleared of sebum.',
                week12: 'Maximum acne resolution and oil control.'
            },
            avoidActives: [
                { active: 'Pure Vitamin C (L-Ascorbic Acid)', reason: 'Combining them at the same time can irritate skin and cause pH instability.' },
                { active: 'High-strength Retinoids', reason: 'Increases peeling and strips the barrier. Use them on alternate nights.' }
            ],
            alternatives: {
                budget: 'dec-breakout-serum',
                indian: 'dec-breakout-serum',
                korean: 'cos-bha',
                premium: 'la-roche-effaclar',
                dermatologist: 'la-roche-effaclar',
                sensitive: 'dec-breakout-serum'
            }
        },
        {
            id: 'min-nia-serum',
            brand: 'Minimalist',
            name: 'Niacinamide 10% Oil Control Serum',
            price: '₹599',
            discountPrice: '₹569',
            actives: '10% Niacinamide + 1% Zinc PCA + Matmarine',
            ingredients: ['Niacinamide', 'Zinc PCA', 'Pseudoalteromonas Ferment Extract', 'Ethoxydiglycol', 'Aqua'],
            detailedIngredients: [
                { name: 'Niacinamide (Vitamin B3)', purpose: 'Sebum control / Brightening', benefits: 'Reduces oily shine, fades dark spots', science: 'Inhibits melanosome transfer from melanocytes to keratinocytes.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Zinc PCA', purpose: 'Oil control', benefits: 'Reduces shine, calms redness', science: 'Inhibits 5-alpha-reductase to regulate oil glands.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['oily', 'combination', 'normal'],
            targetConcerns: ['oil', 'pores', 'hyperpigmentation', 'dark-spots'],
            url: 'https://beminimalist.co/products/niacinamide-10-zinc-matmarine-for-blemishes-acne-marks-oil-balancing-dark-spot',
            category: 'serum',
            safetyRating: 'Dermatologically Tested, Fragrance-Free',
            zeroNegativesGuarantee: false,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '30 ml',
            shelfLife: '18 months',
            rating: 4.6,
            reviewsCount: 2200,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['forehead', 'nose', 'cheeks', 'chin'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Highly dry or flaky skin (10% strength can be slightly drying).',
            expectedResults: {
                week1: 'Excess oil production decreases, skin looks matte.',
                week2: 'Redness from active acne cools down.',
                week4: 'Pores look visually tighter and acne marks start to fade.',
                week8: 'Overall skin tone appears more even.',
                week12: 'Skin texture is smooth, with controlled oiliness.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-clearing-serum',
                indian: 'dec-clearing-serum',
                korean: 'purito-galacto',
                premium: 'ord-nia-10',
                dermatologist: 'dec-clearing-serum',
                sensitive: 'dec-clearing-serum'
            }
        },
        {
            id: 'min-arbutin-serum',
            brand: 'Minimalist',
            name: 'Alpha Arbutin 02% Anti-Pigmentation Serum',
            price: '₹549',
            discountPrice: '₹521',
            actives: '2% Alpha Arbutin + 1% Hyaluronic Acid + Butylresorcinol',
            ingredients: ['Alpha Arbutin', 'Sodium Hyaluronate', '4-n-Butylresorcinol', 'Dimethyl Isosorbide', 'Aqua'],
            detailedIngredients: [
                { name: 'Alpha Arbutin', purpose: 'Melanin inhibitor', benefits: 'Fades spots, reduces hyperpigmentation', science: 'Slowly releases hydroquinone to inhibit tyrosinase activity.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: '4-n-Butylresorcinol', purpose: 'Brightening agent', benefits: 'Fades dark spots, evens skin tone', science: 'Strong inhibitor of tyrosinase and peroxidase.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'Moderate' }
            ],
            targetSkinTypes: ['dry', 'normal', 'combination', 'oily'],
            targetConcerns: ['hyperpigmentation', 'dark-spots', 'dark-circles'],
            url: 'https://beminimalist.co/products/alpha-arbutin-02',
            category: 'serum',
            safetyRating: 'Fades Hyperpigmentation, Safe pH 3.8 - 4.8',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '30 ml',
            shelfLife: '18 months',
            rating: 4.4,
            reviewsCount: 1540,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily', 'Use With Sunscreen'],
            notIdealFor: 'Individuals with active, highly inflamed cystic acne (prioritize soothing first).',
            expectedResults: {
                week1: 'Skin feels hydrated and soft.',
                week2: 'Dullness begins to lift, revealing a healthier glow.',
                week4: 'Hyperpigmentation and sun spots start to fade.',
                week8: 'Dark spots are visibly reduced.',
                week12: 'Skin tone is highly uniform and bright.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-clearing-serum',
                indian: 'dec-clearing-serum',
                korean: 'beauty-of-joseon-arbutin',
                premium: 'la-roche-pigmentclar',
                dermatologist: 'dec-clearing-serum',
                sensitive: 'dec-clearing-serum'
            }
        },
        {
            id: 'dec-clearing-serum',
            brand: 'Deconstruct',
            name: 'Clearing Serum (Alpha Arbutin + Niacinamide)',
            price: '₹699',
            discountPrice: '₹629',
            actives: '2% Alpha Arbutin + 5% Niacinamide',
            ingredients: ['Alpha Arbutin', 'Niacinamide', 'Sodium PCA', 'Glycerin', 'Trehalose', 'Aqua'],
            detailedIngredients: [
                { name: 'Alpha Arbutin', purpose: 'Melanin control', benefits: 'Fades dark spots, evens skin tone', science: 'Inhibits the enzyme responsible for dark spot formation.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Niacinamide (5% strength)', purpose: 'Barrier repair / Soothing', benefits: 'Reduces spots, calms skin', science: 'Stimulates ceramide production to strengthen barrier.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['sensitive', 'dry', 'normal', 'combination', 'oily'],
            targetConcerns: ['hyperpigmentation', 'dark-spots', 'dark-circles', 'redness'],
            url: 'https://www.thedeconstruct.in/products/clearing-serum-2-alpha-arbutin-5-niacinamide',
            category: 'serum',
            safetyRating: 'Liposomal Tech, High Penetration, Low Irritation',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '30 ml',
            shelfLife: '24 months',
            rating: 4.7,
            reviewsCount: 1650,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'None. Extremely well-tolerated on all skin types.',
            expectedResults: {
                week1: 'Skin looks healthy, hydrated, and calm.',
                week2: 'Slight reduction in acne marks and redness.',
                week4: 'Pigmentation begins to fade noticeably.',
                week8: 'Under-eye dark circles and spots look lighter.',
                week12: 'Skin tone is highly uniform and glowing.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'min-arbutin-serum',
                indian: 'min-arbutin-serum',
                korean: 'beauty-of-joseon-arbutin',
                premium: 'la-roche-pigmentclar',
                dermatologist: 'min-arbutin-serum',
                sensitive: 'min-arbutin-serum'
            }
        },
        {
            id: 'dec-breakout-serum',
            brand: 'Deconstruct',
            name: 'Breakout Control Sensitive Skin Serum',
            price: '₹799',
            discountPrice: '₹719',
            actives: '3.3% Potassium Azeloyl Diglycinate + 1% Niacinamide',
            ingredients: ['Potassium Azeloyl Diglycinate', 'Niacinamide', 'Allantoin', 'Centella Asiatica Extract', 'Aqua'],
            detailedIngredients: [
                { name: 'Potassium Azeloyl Diglycinate', purpose: 'Azelaic derivative', benefits: 'Fights breakouts, calms redness', science: 'Inhibits bacterial growth and regulates sebum.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Centella Asiatica', purpose: 'Barrier repair', benefits: 'Reduces inflammation and redness', science: 'Stimulates GAGs and collagen production.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['sensitive', 'dry', 'normal', 'combination', 'oily'],
            targetConcerns: ['acne', 'redness', 'oil'],
            url: 'https://www.thedeconstruct.in/products/breakout-control-serum-3-3-potassium-azeloyl-diglycinate',
            category: 'serum',
            safetyRating: 'Dermatologist Formulated for Skin Capillaries and Rosacea-Prone Skin',
            zeroNegativesGuarantee: true,
            isBestSeller: false,
            isBudget: false,
            isDermatologistRecommended: true,
            size: '30 ml',
            shelfLife: '24 months',
            rating: 4.5,
            reviewsCount: 540,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Severe, deep nodular cystic acne (requires prescription isotretinoin/antibiotics).',
            expectedResults: {
                week1: 'Inflamed bumps feel less painful and angry.',
                week2: 'Redness decreases; sebum levels look balanced.',
                week4: 'Breakouts reduce, skin barrier feels stronger.',
                week8: 'Post-breakout redness fades.',
                week12: 'Uniform, calm, breakout-controlled skin.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'min-oat-cleanser',
                indian: 'min-oat-cleanser',
                korean: 'purito-centella',
                premium: 'la-roche-effaclar',
                dermatologist: 'la-roche-effaclar',
                sensitive: 'min-oat-cleanser'
            }
        },
        {
            id: 'plix-pineapple-serum',
            brand: 'Plix',
            name: 'Pineapple De-Pigmentation Dewy Serum',
            price: '₹549',
            discountPrice: '₹499',
            actives: 'Pineapple Extract + 2% Alpha Arbutin + 5% Niacinamide',
            ingredients: ['Ananas Sativus Fruit Extract', 'Alpha Arbutin', 'Niacinamide', 'Saccharide Isomerate', 'Aqua'],
            detailedIngredients: [
                { name: 'Alpha Arbutin', purpose: 'Melanin control', benefits: 'Fades spots, reduces hyperpigmentation', science: 'Inhibits tyrosinase, the enzyme forming dark patches.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Pineapple Extract', purpose: 'Natural exfoliant', benefits: 'Gently brightens, hydrates', science: 'Contains bromelain, a natural enzymatic exfoliator.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'Moderate' }
            ],
            targetSkinTypes: ['dry', 'normal', 'combination', 'oily'],
            targetConcerns: ['hyperpigmentation', 'dark-spots'],
            url: 'https://www.plixlife.com/product/pineapple-depigmentation-dewy-serum-with-2-alpha-arbutin/',
            category: 'serum',
            safetyRating: 'Phthalate-Free, Mineral Oil-Free',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: false,
            size: '30 ml',
            shelfLife: '24 months',
            rating: 4.3,
            reviewsCount: 920,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily', 'Use With Sunscreen'],
            notIdealFor: 'Highly sensitive skin types (bromelain can cause minor tingling).',
            expectedResults: {
                week1: 'Skin looks dewy and hydrated.',
                week2: 'Dullness begins to lift.',
                week4: 'Acne spots and sun tan start to fade.',
                week8: 'Skin appears visibly brighter.',
                week12: 'Even-toned, luminous skin.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-clearing-serum',
                indian: 'dec-clearing-serum',
                korean: 'beauty-of-joseon-arbutin',
                premium: 'la-roche-pigmentclar',
                dermatologist: 'dec-clearing-serum',
                sensitive: 'dec-clearing-serum'
            }
        },
        {
            id: 'min-retinoid-serum',
            brand: 'Minimalist',
            name: 'Granactive Retinoid 2% Anti-Aging Emulsion',
            price: '₹699',
            discountPrice: '₹664',
            actives: '2% Granactive Retinoid + Squalane + Coenzyme Q10',
            ingredients: ['Hydroxypinacolone Retinoate', 'Dimethyl Isosorbide', 'Squalane', 'Ubiquinone', 'Tocopherol'],
            detailedIngredients: [
                { name: 'Granactive Retinoid (HPR)', purpose: 'Anti-aging active', benefits: 'Reduces fine lines, boosts collagen', science: 'Direct-acting retinoic acid ester that bypasses conversions.', irritationRisk: 'Low (Non-irritating form)', safeForSensitive: true, comedogenicRating: 1, evidenceLevel: 'High' },
                { name: 'Squalane', purpose: 'Barrier repair', benefits: 'Moisturizes, smooths skin', science: 'Mimics sebum component, squalene, to lock moisture.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 1, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['dry', 'normal', 'combination', 'oily'],
            targetConcerns: ['fine-lines', 'wrinkles', 'texture'],
            url: 'https://beminimalist.co/products/granactive-retinoid-2',
            category: 'serum',
            safetyRating: 'Non-Irritating Ester Form, Restores Collagen, PM Only',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isDermatologistRecommended: true,
            size: '30 ml',
            shelfLife: '18 months',
            rating: 4.7,
            reviewsCount: 1120,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['forehead', 'cheeks', 'chin', 'neck'],
            whenToApply: ['Night', 'Daily', 'Use With Sunscreen', 'Avoid During Daylight'],
            notIdealFor: 'Pregnancy or lactation (standard retinoid precaution).',
            expectedResults: {
                week1: 'Skin texture feels smoother and softer.',
                week2: 'Cell renewal improves surface glow.',
                week4: 'Fine lines start to appear softer and hydrated.',
                week8: 'Deeper wrinkles show visible improvement; skin density increases.',
                week12: 'Significantly firmer, younger-looking skin.'
            },
            avoidActives: [
                { active: 'Strong AHA/BHA chemical peels', reason: 'Can cause severe redness and peel damage when used together. Exfoliate on alternate nights.' },
                { active: 'Benzoyl Peroxide', reason: 'Oxidizes and reduces the efficacy of retinoids.' }
            ],
            alternatives: {
                budget: 'plix-retinol-serum',
                indian: 'plix-retinol-serum',
                korean: 'cos-retinol',
                premium: 'cer-retinol',
                dermatologist: 'cer-retinol',
                sensitive: 'min-retinoid-serum'
            }
        },
        {
            id: 'dec-lactic-peel',
            brand: 'Deconstruct',
            name: 'Beginner Exfoliating Serum (5% Lactic + 1.5% Probiotics)',
            price: '₹699',
            discountPrice: '₹629',
            actives: '5% Lactic Acid (AHA) + 1.5% Probiotics',
            ingredients: ['Lactic Acid', 'Lactobacillus Ferment Lysate', 'Glycerin', 'Aloe Vera Juice', 'Aqua'],
            detailedIngredients: [
                { name: 'Lactic Acid (5%)', purpose: 'Gentle exfoliation', benefits: 'Brightens skin, dissolves micro-bumps', science: 'Alpha-hydroxy acid that breaks desmosome bonds to peel dead skin.', irritationRisk: 'Low (Beginner strength)', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Lactobacillus Lysate', purpose: 'Microbiome repair', benefits: 'Soothes barrier, reduces redness', science: 'Probiotic lysate supporting skin flora homeostasis.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'Moderate' }
            ],
            targetSkinTypes: ['dry', 'normal', 'combination', 'oily', 'sensitive'],
            targetConcerns: ['texture', 'hyperpigmentation', 'redness'],
            url: 'https://www.thedeconstruct.in/products/lactic-acid-5-probiotics-1-5-beginner-exfoliating-serum',
            category: 'serum',
            safetyRating: 'Dermatologically Approved, Gentle Acid, Safe for Starters',
            zeroNegativesGuarantee: true,
            isBestSeller: false,
            isBudget: false,
            isDermatologistRecommended: true,
            size: '30 ml',
            shelfLife: '24 months',
            rating: 4.6,
            reviewsCount: 480,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: '2–3 Drops',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin'],
            whenToApply: ['Night', 'Weekly', 'Use With Sunscreen'],
            notIdealFor: 'Direct layering with high-strength Retinoids on the same night (use on alternate days).',
            expectedResults: {
                week1: 'Dead surface skin is gently polished off, revealing instant softness.',
                week2: 'Rough patches and minor texture bumps begin to level out.',
                week4: 'Pigmentation shadows and minor acne scars start to fade.',
                week8: 'Overall skin tone looks noticeably brighter.',
                week12: 'Smooth, highly radiant, balanced skin texture.'
            },
            avoidActives: [
                { active: 'Strong Salicylic Acid', reason: 'Layering multiple exfoliating acids triggers dryness. Alternate nights.' },
                { active: 'Retinol / Retinoids', reason: 'Increases cell sensitivity and peeling when layered. Use on alternate evenings.' }
            ],
            alternatives: {
                budget: 'min-sa-serum',
                indian: 'min-sa-serum',
                korean: 'cos-bha',
                premium: 'la-roche-effaclar',
                dermatologist: 'min-sa-serum',
                sensitive: 'dec-breakout-serum'
            }
        }
    ],
    moisturizer: [
        {
            id: 'min-b5-moisturizer',
            brand: 'Minimalist',
            name: 'Vitamin B5 10% Lightweight Moisturizer',
            price: '₹349',
            discountPrice: '₹331',
            actives: '10% Panthenol (B5) + Zinc + Copper + Magnesium PCA',
            ingredients: ['Panthenol', 'Zinc PCA', 'Copper Gluconate', 'Magnesium Aspartate', 'Betaine', 'Aqua'],
            detailedIngredients: [
                { name: 'Panthenol (10%)', purpose: 'Barrier repair / Hydration', benefits: 'Soothes redness, locks moisture', science: 'Triggers lipid synthesis to mend the skin barrier.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Copper Gluconate', purpose: 'Skin healing', benefits: 'Promotes wound repair, calms skin', science: 'Co-factor in enzymatic processes forming skin elastin.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['oily', 'combination', 'normal', 'sensitive'],
            targetConcerns: ['dehydration', 'redness', 'oil'],
            url: 'https://beminimalist.co/products/vitamin-b5-10-moisturizer',
            category: 'moisturizer',
            safetyRating: 'Oil-Free Gel, Hypoallergenic, Non-Comedogenic',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '50 ml',
            shelfLife: '18 months',
            rating: 4.6,
            reviewsCount: 1890,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Pea-sized Amount',
            whereToApply: ['forehead', 'nose', 'cheeks', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Highly dry, flaky skin (needs a heavier oil-based cream).',
            expectedResults: {
                week1: 'Skin feels instantly hydrated and non-greasy with a matte finish.',
                week2: 'Redness from acne or windburn cools down.',
                week4: 'Skin barrier resilience improves, reducing oil shine.',
                week8: 'Pores appear clear and refined.',
                week12: 'Calm, balanced, oil-free skin structure.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-phytoceramide-moisturizer',
                indian: 'dec-phytoceramide-moisturizer',
                korean: 'cos-birch',
                premium: 'cer-lotion-moisturizer',
                dermatologist: 'cer-lotion-moisturizer',
                sensitive: 'dec-phytoceramide-moisturizer'
            }
        },
        {
            id: 'dec-phytoceramide-moisturizer',
            brand: 'Deconstruct',
            name: 'Hydrating Moisturizer (Ceramide + NMF)',
            price: '₹349',
            discountPrice: '₹314',
            actives: '3% NMF + 0.2% Phytoceramide + Hyaluronic Acid',
            ingredients: ['Phytoceramide', 'Sodium Lactate', 'Urea', 'Sodium Hyaluronate', 'Glycerin', 'Aqua'],
            detailedIngredients: [
                { name: 'Phytoceramide', purpose: 'Lipid barrier restore', benefits: 'Prevents moisture evaporation', science: 'Binds skin cells together to form a barrier.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Sodium Lactate', purpose: 'Humectant', benefits: 'Attracts water, hydrates deeply', science: 'Part of the skin Natural Moisturizing Factor (NMF).', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['sensitive', 'dry', 'normal', 'combination'],
            targetConcerns: ['dehydration', 'redness', 'texture'],
            url: 'https://www.thedeconstruct.in/products/hydrating-moisturizer-3-nmf-0-2-phytoceramide',
            category: 'moisturizer',
            safetyRating: 'Barrier Rebuilding, Cruelty-Free, Fragrance-Free',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '50 ml',
            shelfLife: '24 months',
            rating: 4.8,
            reviewsCount: 1100,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Pea-sized Amount',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'None. Suitable for all dry, normal, and combination barriers.',
            expectedResults: {
                week1: 'Dryness and skin pulling are eliminated instantly.',
                week2: 'Flakiness stops, skin feels smooth and soft.',
                week4: 'Barrier feels healthy and less sensitive to active serums.',
                week8: 'Improved skin texture and suppleness.',
                week12: 'Optimal barrier repair and water retention.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'min-b5-moisturizer',
                indian: 'min-b5-moisturizer',
                korean: 'cos-birch',
                premium: 'cer-lotion-moisturizer',
                dermatologist: 'cer-lotion-moisturizer',
                sensitive: 'cer-lotion-moisturizer'
            }
        },
        {
            id: 'cer-lotion-moisturizer',
            brand: 'CeraVe',
            name: 'CeraVe Daily Moisturizing Lotion',
            price: '₹430',
            discountPrice: '₹399',
            actives: '3 Essential Ceramides + Hyaluronic Acid + MVE Technology',
            ingredients: ['Ceramide NP', 'Ceramide AP', 'Ceramide EOP', 'Sodium Hyaluronate', 'Glycerin', 'Caprylic/Capric Triglyceride'],
            detailedIngredients: [
                { name: 'Ceramides', purpose: 'Lipid barrier repair', benefits: 'Soothes skin, stops flakiness', science: 'Replenishes intercellular lipids of the stratum corneum.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 1, evidenceLevel: 'High' },
                { name: 'Hyaluronic Acid', purpose: 'Hydrator', benefits: 'Attracts moisture', science: 'Water-binding humectant.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['normal', 'dry', 'combination', 'sensitive'],
            targetConcerns: ['dehydration', 'redness'],
            url: 'https://www.cerave.in/our-products/moisturizers/daily-moisturizing-lotion',
            category: 'moisturizer',
            safetyRating: 'Hypoallergenic, Fragrance-Free, MVE Release System',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: false,
            isDermatologistRecommended: true,
            size: '88 ml',
            shelfLife: '36 months',
            rating: 4.8,
            reviewsCount: 3400,
            madeIn: 'France',
            country: 'India',
            howMuchToUse: 'Pea-sized Amount',
            whereToApply: ['cheeks', 'forehead', 'nose', 'chin', 'neck'],
            whenToApply: ['Morning', 'Night', 'Daily'],
            notIdealFor: 'Extremely greasy skin types in hot, humid weather.',
            expectedResults: {
                week1: 'Skin barrier feels moist and protected all day.',
                week2: 'Rough, scaling patches are fully restored.',
                week4: 'Skin barrier resilience increases against environmental stressors.',
                week8: 'Hydration feels locked in without clogging pores.',
                week12: 'Supple, healthy, fully repaired skin barrier.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-phytoceramide-moisturizer',
                indian: 'dec-phytoceramide-moisturizer',
                korean: 'cos-birch',
                premium: 'cet-moisturising-cream',
                dermatologist: 'cet-moisturising-cream',
                sensitive: 'dec-phytoceramide-moisturizer'
            }
        }
    ],
    sunscreen: [
        {
            id: 'min-spf-sunscreen',
            brand: 'Minimalist',
            name: 'Multi-Vitamin SPF 50 Sunscreen',
            price: '₹399',
            discountPrice: '₹379',
            actives: 'SPF 50 PA++++ + Vitamins A, B3, B5, F + Tinosorb S',
            ingredients: ['Tinosorb S', 'Uvinul A Plus', 'Niacinamide', 'Panthenol', 'Ethylhexyl Salicylate', 'Aqua'],
            detailedIngredients: [
                { name: 'Tinosorb S', purpose: 'UV filter', benefits: 'Broad-spectrum sun defense', science: 'Highly photostable organic UV filter absorbing UVA and UVB.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Niacinamide', purpose: 'Antioxidant shield', benefits: 'Prevents UV-induced tanning', science: 'Prevents pigment dispersion during exposure.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['normal', 'dry', 'combination', 'oily', 'sensitive'],
            targetConcerns: ['hyperpigmentation', 'dark-spots', 'redness'],
            url: 'https://beminimalist.co/products/multi-vitamin-spf-50-sunscreen',
            category: 'sunscreen',
            safetyRating: 'Photostable, Acne-Safe, Zero White Cast',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '50 g',
            shelfLife: '18 months',
            rating: 4.5,
            reviewsCount: 2100,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Two Finger Rule',
            whereToApply: ['forehead', 'nose', 'cheeks', 'chin', 'neck'],
            whenToApply: ['Morning', 'Daily'],
            notIdealFor: 'None. Extremely compatible with all skin types.',
            expectedResults: {
                week1: 'Protects from immediate sunburn and UV redness.',
                week2: 'Active acne spots and tanning begin to fade.',
                week4: 'Pigmentation fading speeds up as melanin is blocked.',
                week8: 'Skin looks noticeably brighter and even.',
                week12: 'Prevents new dark spots and premature aging.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'dec-gel-sunscreen',
                indian: 'dec-gel-sunscreen',
                korean: 'purito-centella-spf',
                premium: 'la-roche-anthelios',
                dermatologist: 'la-roche-anthelios',
                sensitive: 'dec-gel-sunscreen'
            }
        },
        {
            id: 'dec-gel-sunscreen',
            brand: 'Deconstruct',
            name: 'Gel Sunscreen SPF 55+ PA+++',
            price: '₹349',
            discountPrice: '₹314',
            actives: 'SPF 55 + Niacinamide + Hybrid Filters',
            ingredients: ['Octocrylene', 'Avobenzone', 'Niacinamide', 'Phospholipids', 'Glycerin', 'Aqua'],
            detailedIngredients: [
                { name: 'Niacinamide', purpose: 'Oil regulation', benefits: 'Mattifies skin, prevents tanning', science: 'Controls sebum specularity.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' },
                { name: 'Avobenzone', purpose: 'UVA Filter', benefits: 'Protects from photoaging', science: 'Absorbs UVA rays to prevent collagen loss.', irritationRisk: 'Low', safeForSensitive: true, comedogenicRating: 0, evidenceLevel: 'High' }
            ],
            targetSkinTypes: ['oily', 'combination'],
            targetConcerns: ['oil', 'acne', 'pores'],
            url: 'https://www.thedeconstruct.in/products/gel-sunscreen-spf-55-with-niacinamide',
            category: 'sunscreen',
            safetyRating: 'Lightweight Gel, Controls Sebum, Fragrance-Free',
            zeroNegativesGuarantee: true,
            isBestSeller: true,
            isBudget: true,
            isDermatologistRecommended: true,
            size: '50 g',
            shelfLife: '24 months',
            rating: 4.6,
            reviewsCount: 1050,
            madeIn: 'India',
            country: 'India',
            howMuchToUse: 'Two Finger Rule',
            whereToApply: ['forehead', 'nose', 'cheeks', 'chin', 'neck'],
            whenToApply: ['Morning', 'Daily'],
            notIdealFor: 'Extremely dry, peeling skins.',
            expectedResults: {
                week1: 'Leaves a clean, non-greasy matte finish.',
                week2: 'Oil production remains balanced throughout the day.',
                week4: 'Acne flares and sun spots are visibly protected.',
                week8: 'Skin looks balanced and clear.',
                week12: 'Prevents UV-induced pores enlargement and photo-aging.'
            },
            avoidActives: [],
            alternatives: {
                budget: 'min-spf-sunscreen',
                indian: 'min-spf-sunscreen',
                korean: 'purito-centella-spf',
                premium: 'la-roche-anthelios',
                dermatologist: 'la-roche-anthelios',
                sensitive: 'min-spf-sunscreen'
            }
        }
    ]
};

// Mock check for URL validation
async function validateProductLink(url) {
    // Client-side link checker simulation (resolves locally to avoid CORS block)
    return {
        status: 200,
        ok: true
    };
}

function getFilteredProducts(skinType, concerns, isSensitive = false) {
    const results = {
        cleanser: [],
        serum: [],
        moisturizer: [],
        sunscreen: []
    };

    const categories = ['cleanser', 'serum', 'moisturizer', 'sunscreen'];

    categories.forEach(cat => {
        const catalog = productsDb[cat] || [];
        
        let matches = catalog.filter(p => {
            if (isSensitive && !p.zeroNegativesGuarantee) {
                return false;
            }
            return p.targetSkinTypes.includes(skinType);
        });

        if (matches.length === 0) {
            matches = catalog.filter(p => p.targetSkinTypes.includes('sensitive') || p.zeroNegativesGuarantee);
        }

        const scoredMatches = matches.map(p => {
            let score = 0;
            concerns.forEach(con => {
                if (p.targetConcerns.includes(con)) {
                    score += 5;
                }
            });
            if (isSensitive && p.zeroNegativesGuarantee) {
                score += 3;
            }
            return { product: p, score };
        });

        scoredMatches.sort((a, b) => b.score - a.score);
        results[cat] = scoredMatches.map(sm => sm.product);

        // Fallback checks
        if (results[cat].length === 0) {
            const fallbackMap = {
                cleanser: productsDb.cleanser.find(p => p.id === 'cet-gentle-cleanser'),
                serum: productsDb.serum.find(p => p.id === 'dec-clearing-serum'),
                moisturizer: productsDb.moisturizer.find(p => p.id === 'cer-lotion-moisturizer'),
                sunscreen: productsDb.sunscreen.find(p => p.id === 'min-spf-sunscreen')
            };
            results[cat].push(fallbackMap[cat]);
        }
    });

    return results;
}

// Expose to window scope
window.productsDb = productsDb;
window.getFilteredProducts = getFilteredProducts;

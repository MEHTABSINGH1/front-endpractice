export const products = [
  { slug: "summit-pack", name: "Summit Pack 45L", price: 7499, tagline: "A weatherproof 45 litre pack for multi-day treks.", detail: "Ventilated back panel, rain cover and two hip-belt pockets." },
  { slug: "ridge-tent", name: "Ridge Two-Person Tent", price: 11999, tagline: "A 2.1 kg tent that stays upright in mountain wind.", detail: "Aluminium poles, sealed seams and two vestibules." },
  { slug: "ember-stove", name: "Ember Trail Stove", price: 2299, tagline: "Boils a litre of water in under four minutes.", detail: "Folds to the size of a fist and weighs 98 g." },
];

export const getProduct = async (slug) => products.find((p) => p.slug === slug);

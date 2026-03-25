import { useState, useEffect, useRef } from "react";
import { FaShoppingCart} from 'react-icons/fa'

const WHATSAPP_NUMBER = "9080058886";

const skinConcerns = [
  {
    id: "acne", label: "Acne", emoji: "🫧", desc: "Clarifying & deep-cleansing",
    color: "#dcfce7", accent: "#16a34a",
    botanicals: [
      { id: "teatree", label: "Tea Tree", emoji: "🌿", scent: "Purifying · Antiseptic", color: "#dcfce7" },
      { id: "charcoal_acne", label: "Activated Charcoal", emoji: "🖤", scent: "Deep Cleanse · Detox", color: "#e5e7eb" },
      { id: "neem", label: "Neem", emoji: "🍃", scent: "Antibacterial · Healing", color: "#d1fae5" },
      { id: "witchhazel", label: "Witch Hazel", emoji: "🌱", scent: "Astringent · Pore-tightening", color: "#ecfdf5" },
      { id: "saliclay", label: "Salicylic Clay", emoji: "🧱", scent: "Exfoliating · Balancing", color: "#f1f5f9" },
      { id: "peppermint_acne", label: "Peppermint", emoji: "❄️", scent: "Cooling · Anti-inflammatory", color: "#d1fae5" },
    ],
  },
  {
    id: "tan", label: "Tan Removal", emoji: "☀️", desc: "Brightening & de-pigmenting",
    color: "#fef9c3", accent: "#ca8a04",
    botanicals: [
      { id: "turmeric_tan", label: "Turmeric", emoji: "🟡", scent: "Brightening · Earthy", color: "#fef08a" },
      { id: "kojic", label: "Kojic Acid", emoji: "✨", scent: "De-pigmenting · Glow", color: "#fef9c3" },
      { id: "licorice", label: "Licorice Root", emoji: "🌾", scent: "Even-toning · Soothing", color: "#fef3c7" },
      { id: "vitc", label: "Vitamin C", emoji: "🍋", scent: "Brightening · Antioxidant", color: "#fef9c3" },
      { id: "orange_tan", label: "Orange Peel", emoji: "🍊", scent: "Zesty · Uplifting", color: "#ffedd5" },
      { id: "papaya", label: "Papaya Enzyme", emoji: "🧡", scent: "Gentle Exfoliant · Fresh", color: "#ffedd5" },
    ],
  },
  {
    id: "oily", label: "Oily", emoji: "💧", desc: "Mattifying & pore-refining",
    color: "#e0f2fe", accent: "#0284c7",
    botanicals: [
      { id: "charcoal_oily", label: "Activated Charcoal", emoji: "🖤", scent: "Deep Cleanse · Detox", color: "#e5e7eb" },
      { id: "kaolin", label: "Kaolin Clay", emoji: "🪨", scent: "Mattifying · Pore-refining", color: "#f1f5f9" },
      { id: "peppermint_oily", label: "Peppermint", emoji: "🌿", scent: "Fresh · Cooling", color: "#dcfce7" },
      { id: "teatree_oily", label: "Tea Tree", emoji: "🌱", scent: "Purifying · Antibacterial", color: "#dcfce7" },
      { id: "lemon", label: "Lemon Peel", emoji: "🍋", scent: "Astringent · Brightening", color: "#fef9c3" },
      { id: "cedar_oily", label: "Cedarwood", emoji: "🌲", scent: "Balancing · Woody", color: "#d1fae5" },
    ],
  },
  {
    id: "dry", label: "Dry", emoji: "🌵", desc: "Intensely nourishing & hydrating",
    color: "#fef3c7", accent: "#d97706",
    botanicals: [
      { id: "shea_dry", label: "Shea Butter", emoji: "🌰", scent: "Rich · Nourishing", color: "#fde68a" },
      { id: "honey_dry", label: "Raw Honey", emoji: "🍯", scent: "Humectant · Sweet", color: "#fef3c7" },
      { id: "oats_dry", label: "Colloidal Oats", emoji: "🌾", scent: "Soothing · Gentle", color: "#fef9c3" },
      { id: "rosehip_dry", label: "Rosehip Oil", emoji: "🌹", scent: "Vitamin A · Omega-3", color: "#fce7f3" },
      { id: "cocoa", label: "Cocoa Butter", emoji: "🍫", scent: "Deeply Moisturising", color: "#fde68a" },
      { id: "aloe_dry", label: "Aloe Vera", emoji: "🌿", scent: "Hydrating · Soothing", color: "#dcfce7" },
    ],
  },
  {
    id: "sensitive", label: "Sensitive", emoji: "🌸", desc: "Gentle, calming & fragrance-minimal",
    color: "#fce7f3", accent: "#ec4899",
    botanicals: [
      { id: "aloe_sen", label: "Aloe Vera", emoji: "🌿", scent: "Cooling · Calming", color: "#dcfce7" },
      { id: "lavender_sen", label: "Lavender", emoji: "💜", scent: "Calming · Anti-inflammatory", color: "#ede9fe" },
      { id: "oatmilk", label: "Oat Milk", emoji: "🥛", scent: "Ultra-gentle · Soothing", color: "#fef9c3" },
      { id: "chamomile", label: "Chamomile", emoji: "🌼", scent: "Calming · Anti-redness", color: "#fef9c3" },
      { id: "rose_sen", label: "Rose Petals", emoji: "🌹", scent: "Gentle · Anti-oxidant", color: "#fce7f3" },
      { id: "calendula", label: "Calendula", emoji: "🌻", scent: "Healing · Gentle", color: "#fef3c7" },
    ],
  },
];

const products = [
  { id: 1, name: "Lavender Dream", price: "₹14.00", tag: "Bestseller", description: "Calming lavender with oat milk — deeply nourishing for sensitive skin.", longDescription: "Handcrafted with certified organic lavender essential oil and colloidal oat milk, this cold-pressed bar is designed to soothe, calm, and deeply nourish sensitive or reactive skin. Rich in skin-loving fatty acids from a blend of olive and coconut oils, each bar is cured for 6 weeks for the gentlest lather.", scent: "Floral · Earthy", ingredients: ["Organic Lavender Oil", "Oat Milk", "Olive Oil", "Coconut Oil", "Shea Butter"], skinType: "Sensitive · Dry", weight: "110g", color: "from-purple-100 to-purple-200", bgLight: "#f3f0ff", accent: "#a78bfa", emoji: "🌿", categories: ["sensitive", "dry"] },
  { id: 2, name: "Citrus Bloom", price: "₹13.00", tag: "New", description: "Zesty lemon & orange peel infused with sweet almond oil.", longDescription: "A morning pick-me-up in bar form. Sun-dried lemon zest and orange peel are cold-infused into sweet almond oil for a bright, energising cleanse. Naturally high in Vitamin C, this bar gently brightens and revives dull skin. Perfect for your morning ritual.", scent: "Bright · Citrus", ingredients: ["Lemon Zest", "Orange Peel", "Sweet Almond Oil", "Coconut Oil", "Castor Oil"], skinType: "Normal · Oily", weight: "105g", color: "from-yellow-100 to-orange-100", bgLight: "#fff7ed", accent: "#fb923c", emoji: "🍊", categories: ["tan", "oily"] },
  { id: 3, name: "Forest Ritual", price: "₹15.00", tag: "Limited", description: "Cedarwood, pine & activated charcoal for a deep forest cleanse.", longDescription: "Inspired by a walk through an ancient cedar forest, this bar uses activated charcoal to draw out impurities and pine tar for its centuries-old skin benefits. Cedarwood essential oil grounds the mind while deeply cleansing the skin. A limited seasonal edition.", scent: "Woody · Smoky", ingredients: ["Activated Charcoal", "Cedarwood Essential Oil", "Pine Tar", "Olive Oil", "Shea Butter"], skinType: "Oily · Combination", weight: "115g", color: "from-green-100 to-emerald-200", bgLight: "#f0fdf4", accent: "#34d399", emoji: "🌲", categories: ["acne", "oily"] },
  { id: 4, name: "Rose Petal", price: "₹14.50", tag: "Fan Fave", description: "Rose hip oil and pink clay — a luxurious glow for all skin types.", longDescription: "Our most-loved bar. Cold-pressed rosehip oil, rich in Vitamin A and Omega-3, is blended with kaolin pink clay for a gentle detox that leaves skin visibly radiant. Dried rose petals are pressed into each bar by hand. A true luxury for every skin type.", scent: "Floral · Soft", ingredients: ["Rosehip Oil", "Pink Kaolin Clay", "Dried Rose Petals", "Jojoba Oil", "Castor Oil"], skinType: "All Skin Types", weight: "110g", color: "from-rose-100 to-pink-200", bgLight: "#fff1f2", accent: "#f472b6", emoji: "🌹", categories: ["dry", "sensitive", "tan"] },
  { id: 5, name: "Coconut Shore", price: "₹12.50", tag: "Everyday", description: "Coconut milk and sea salt to cleanse and hydrate sun-kissed skin.", longDescription: "A tropical daily bar made for sun-kissed skin. Creamy coconut milk hydrates deeply while fine Atlantic sea salt gently exfoliates. Lightweight coconut and almond oils rinse clean without stripping the skin's natural moisture barrier. Your everyday essential.", scent: "Tropical · Fresh", ingredients: ["Coconut Milk", "Atlantic Sea Salt", "Coconut Oil", "Almond Oil", "Vitamin E"], skinType: "Normal · Dry", weight: "100g", color: "from-sky-100 to-cyan-100", bgLight: "#f0f9ff", accent: "#22d3ee", emoji: "🥥", categories: ["dry", "tan"] },
  { id: 6, name: "Honey & Oat", price: "₹13.50", tag: "Soothing", description: "Raw honey, colloidal oats and shea butter — gentle as a morning hug.", longDescription: "As gentle as it gets. Raw Manuka honey acts as a natural humectant, drawing moisture into the skin, while colloidal oats soothe redness and irritation. Whipped shea butter gives a rich, creamy lather that leaves skin feeling velvety soft. Ideal for eczema-prone skin.", scent: "Sweet · Warm", ingredients: ["Raw Manuka Honey", "Colloidal Oats", "Shea Butter", "Olive Oil", "Lavender Oil"], skinType: "Sensitive · Eczema-prone", weight: "110g", color: "from-amber-100 to-yellow-200", bgLight: "#fffbeb", accent: "#fbbf24", emoji: "🍯", categories: ["sensitive", "dry"] },
  { id: 7, name: "Neem & Tea Tree", price: "₹14.00", tag: "Acne Care", description: "Neem oil and tea tree — a powerful duo for blemish-prone skin.", longDescription: "Formulated specifically for acne-prone skin. Cold-pressed neem oil, known for centuries in Ayurvedic skincare, pairs with Australian tea tree essential oil to reduce blemishes, unclog pores, and prevent breakouts. Activated charcoal draws out excess sebum while keeping the formula gentle enough for daily use.", scent: "Herbal · Earthy", ingredients: ["Neem Oil", "Tea Tree Essential Oil", "Activated Charcoal", "Witch Hazel", "Coconut Oil"], skinType: "Acne-prone · Oily", weight: "110g", color: "from-green-100 to-teal-200", bgLight: "#f0fdf4", accent: "#14b8a6", emoji: "🍃", categories: ["acne", "oily"] },
  { id: 8, name: "Turmeric Glow", price: "₹15.00", tag: "Brightening", description: "Turmeric, kojic acid & papaya enzyme for visible tan removal.", longDescription: "Our most-requested new formula. Food-grade turmeric is combined with kojic acid (a natural de-pigmenting agent from fermented rice) and papaya enzyme for gentle, effective brightening. Licorice root extract evens skin tone while a coconut oil base keeps skin from drying out. Visible results in 2–3 weeks of daily use.", scent: "Earthy · Warm", ingredients: ["Turmeric", "Kojic Acid", "Papaya Enzyme", "Licorice Root", "Coconut Oil"], skinType: "Tan · Uneven Tone", weight: "110g", color: "from-yellow-100 to-amber-200", bgLight: "#fefce8", accent: "#eab308", emoji: "🟡", categories: ["tan", "oily"] },
];

const ingredients = [
  { icon: "🌿", label: "Plant-Based Oils" },
  { icon: "🧴", label: "Shea & Cocoa Butter" },
  { icon: "🌸", label: "Botanical Extracts" },
  { icon: "🚫", label: "No Parabens" },
  { icon: "🌱", label: "Vegan Friendly" },
  { icon: "♻️", label: "Eco Packaging" },
];

const testimonials = [
  { name: "Afra", location: "Trichy, TN", text: "My skin has never felt softer. The Honey & Oat bar is a staple in my routine now.", rating: 5 },
  { name: "Hari", location: "Chennai, TN", text: "I love that Zyvera uses real botanicals. The Rose Petal soap smells divine.", rating: 5 },
  { name: "Marry.", location: "Toronto, CA", text: "Switched from commercial soap two months ago. My eczema has calmed down so much.", rating: 5 },
];

const soapTypes = [
  { id: "bar", label: "Bar Soap", emoji: "🧼", desc: "Classic cold-pressed bar", basePrice: 12 },
  { id: "liquid", label: "Liquid Soap", emoji: "🫧", desc: "Silky pump-bottle formula", basePrice: 16 },
  { id: "scrub", label: "Scrub Bar", emoji: "✨", desc: "Exfoliating texture blend", basePrice: 14 },
  { id: "shampoo", label: "Shampoo Bar", emoji: "💧", desc: "Low-waste hair care bar", basePrice: 15 },
];

const baseOils = [
  { id: "coconut", label: "Coconut Oil", emoji: "🥥", benefit: "Cleansing · Lathering", color: "#fef9c3" },
  { id: "olive", label: "Olive Oil", emoji: "🫒", benefit: "Moisturising · Gentle", color: "#d9f99d" },
  { id: "shea", label: "Shea Butter", emoji: "🌰", benefit: "Rich · Nourishing", color: "#fde68a" },
  { id: "almond", label: "Sweet Almond", emoji: "🌾", benefit: "Softening · Light", color: "#fef3c7" },
  { id: "castor", label: "Castor Oil", emoji: "🌿", benefit: "Conditioning · Glossy", color: "#d1fae5" },
  { id: "jojoba", label: "Jojoba Oil", emoji: "🫙", benefit: "Balancing · Silky", color: "#e0f2fe" },
];

const scentProfiles = [
  { id: "floral", label: "Floral", emoji: "🌸", desc: "Soft and romantic", bg: "#fce7f3" },
  { id: "fresh", label: "Fresh", emoji: "🌊", desc: "Light and clean", bg: "#e0f2fe" },
  { id: "earthy", label: "Earthy", emoji: "🍂", desc: "Grounded and warm", bg: "#fef3c7" },
  { id: "citrus", label: "Citrus", emoji: "🍋", desc: "Bright and energising", bg: "#fef9c3" },
  { id: "woody", label: "Woody", emoji: "🌿", desc: "Deep and smoky", bg: "#d1fae5" },
  { id: "unscented", label: "Unscented", emoji: "⬜", desc: "Pure and minimal", bg: "#f3f4f6" },
];

const skinTypes = [
  { id: "normal", label: "Normal", emoji: "✨" },
  { id: "dry", label: "Dry", emoji: "🌵" },
  { id: "oily", label: "Oily", emoji: "💧" },
  { id: "sensitive", label: "Sensitive", emoji: "🌸" },
  { id: "combo", label: "Combo", emoji: "☯️" },
];

function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
}

const WA_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

function WhatsAppBtn({ message, label = "Ask on WhatsApp", extraStyle = {} }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={() => openWhatsApp(message)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
        background: hover ? "#1ebe5d" : "#25D366",
        color: "#fff", border: "none", borderRadius: "2px",
        padding: "11px 18px", fontFamily: "'Jost', sans-serif", fontSize: "0.74rem",
        letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", fontWeight: 500,
        transition: "background 0.2s", ...extraStyle,
      }}
    >{WA_ICON}{label}</button>
  );
}

// ─── PRODUCT MODAL ────────────────────────────────────────────────────────────
function ProductModal({ product, onClose, onAddToCart }) {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  const handleAdd = () => { setAdded(true); onAddToCart(); setTimeout(() => setAdded(false), 1800); };
  const waMessage = `Hi! I'm interested in *${product.name}* (${product.price}) from Zyvera.\n\n• Scent: ${product.scent}\n• Best for: ${product.skinType}\n\nCould you share more details? 🌿`;
  const concernLabels = (product.categories || []).map(c => skinConcerns.find(x => x.id === c)).filter(Boolean);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(20,14,5,0.7)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", animation: "fadeInOv 0.22s ease" }}>
      <style>{`
        @keyframes fadeInOv { from{opacity:0} to{opacity:1} }
        @keyframes slideUpM { from{opacity:0;transform:translateY(28px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
        @media(max-width:620px){.modal-inner{grid-template-columns:1fr!important}}
      `}</style>
      <div onClick={e => e.stopPropagation()} className="modal-inner" style={{ background: "#faf7f2", borderRadius: "6px", maxWidth: 860, width: "100%", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 50px 120px rgba(0,0,0,0.35)", animation: "slideUpM 0.3s cubic-bezier(0.34,1.3,0.64,1)", display: "grid", gridTemplateColumns: "1fr 1fr", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, zIndex: 10, background: "rgba(255,255,255,0.9)", border: "1px solid #ede5d8", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: "1.1rem", color: "#5c4830", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif", lineHeight: 1 }}>×</button>
        <div style={{ background: `radial-gradient(ellipse at 55% 40%, ${product.bgLight} 0%, #f0e4d0 100%)`, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 340, position: "relative", overflow: "hidden", borderRadius: "6px 0 0 6px" }}>
          <div style={{ position: "absolute", width: 200, height: 200, background: product.bgLight, borderRadius: "50%", top: -60, right: -60, opacity: 0.7, filter: "blur(40px)" }} />
          <div style={{ position: "absolute", width: 140, height: 140, background: product.bgLight, borderRadius: "50%", bottom: -30, left: -30, opacity: 0.5, filter: "blur(25px)" }} />
          <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: "6rem", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.1))", marginBottom: "1rem" }}>{product.emoji}</div>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.82rem", fontStyle: "italic", color: "#7a5c38", background: "rgba(255,255,255,0.72)", padding: "4px 14px", borderRadius: "50px", backdropFilter: "blur(4px)", letterSpacing: "0.08em" }}>{product.weight} · Cold Pressed</span>
          </div>
          <div style={{ position: "absolute", top: 14, left: 14, fontFamily: "'Jost', sans-serif", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase", padding: "3px 10px", borderRadius: "50px", background: "rgba(255,255,255,0.88)", color: "#7a5c38", fontWeight: 500 }}>{product.tag}</div>
        </div>
        <div style={{ padding: "2.4rem 2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b89070", marginBottom: 4 }}>{product.scent}</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 300, color: "#1e160c", lineHeight: 1.1, marginBottom: 4 }}>{product.name}</h2>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", color: "#8a6840", fontWeight: 400 }}>{product.price}</p>
          </div>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.87rem", lineHeight: 1.75, color: "#5c4830", fontWeight: 300 }}>{product.longDescription}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a08060" }}>Best for:</span>
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", background: "#f0e4d0", color: "#7a5c38", padding: "2px 10px", borderRadius: "50px", fontWeight: 500 }}>{product.skinType}</span>
          </div>
          {concernLabels.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a08060" }}>Targets:</span>
              {concernLabels.map(c => <span key={c.id} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", background: c.color, color: "#5c4830", padding: "2px 10px", borderRadius: "50px" }}>{c.emoji} {c.label}</span>)}
            </div>
          )}
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a08060", marginBottom: "0.5rem" }}>Key Ingredients</p>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {product.ingredients.map((ing, i) => <span key={i} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", background: "#fff", border: "1px solid #ede5d8", color: "#6b5740", padding: "2px 9px", borderRadius: "50px" }}>{ing}</span>)}
            </div>
          </div>
          <div style={{ height: 1, background: "linear-gradient(to right, #ede5d8, transparent)", margin: "0.2rem 0" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <button onClick={handleAdd} style={{ background: added ? "#b89070" : "#2c2416", color: "#faf7f2", border: "none", padding: "12px", borderRadius: "2px", fontFamily: "'Jost', sans-serif", fontSize: "0.76rem", letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer", transition: "background 0.2s" }}>{added ? "✓ Added to Cart!" : "Add to Cart"}</button>
            <WhatsAppBtn message={waMessage} label="Enquire on WhatsApp" extraStyle={{ width: "100%", padding: "12px" }} />
          </div>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", color: "#b0a090", textAlign: "center", letterSpacing: "0.04em" }}>🌿 Hand-poured · Ships in 2–4 days · Free returns</p>
        </div>
      </div>
    </div>
  );
}

// ─── SOAP PREVIEW ─────────────────────────────────────────────────────────────
function SoapPreview({ config, onAddToCart }) {
  const { soapType, selectedBotanicals, scentProfile, skinType, skinConcern } = config;
  const type = soapTypes.find(t => t.id === soapType) || soapTypes[0];
  const scent = scentProfiles.find(s => s.id === scentProfile);
  const concern = skinConcerns.find(c => c.id === skinConcern);
  const bgColor = concern ? concern.color : (scent ? scent.bg : "#f0e4d0");
  const allBotanicals = concern ? concern.botanicals : [];
  const topBots = (selectedBotanicals || []).slice(0, 3);
  const [added, setAdded] = useState(false);

  const calcPrice = () => {
    let base = type.basePrice;
    base += (selectedBotanicals || []).length * 0.75;
    return `₹${base.toFixed(2)}`;
  };

  const buildWAMessage = () => {
    const oilLabels = (config.selectedOils || []).map(id => baseOils.find(o => o.id === id)?.label).filter(Boolean).join(", ");
    const botLabels = (selectedBotanicals || []).map(id => allBotanicals.find(b => b.id === id)?.label).filter(Boolean).join(", ");
    return `Hi! I'd like to order a *Custom Zyvera Soap* 🧼\n\n• Type: ${type.label}\n• Skin Concern: ${concern?.label || "—"}\n• Base Oils: ${oilLabels || "—"}\n• Botanicals: ${botLabels || "—"}\n• Scent: ${scent?.label || "—"}\n• Skin Type: ${skinTypes.find(s => s.id === skinType)?.label || "—"}\n• Price: ${calcPrice()}\n\nCould you help me complete this order?`;
  };

  const handleAddToCart = () => {
    const oilLabels = (config.selectedOils || []).map(id => baseOils.find(o => o.id === id)?.label).filter(Boolean).join(", ");
    const botLabels = (selectedBotanicals || []).map(id => allBotanicals.find(b => b.id === id)?.label).filter(Boolean).join(", ");
    const customItem = {
      id: `custom-${Date.now()}`,
      isCustom: true,
      name: `Custom ${type.label}`,
      price: calcPrice(),
      scent: scent?.label || "Unscented",
      emoji: type.emoji,
      bgLight: bgColor,
      tag: "Custom",
      qty: 1,
      customDetails: {
        type: type.label,
        concern: concern?.label || "—",
        oils: oilLabels || "—",
        botanicals: botLabels || "—",
        scent: scent?.label || "—",
        skinType: skinTypes.find(s => s.id === skinType)?.label || "—",
      },
    };
    onAddToCart(customItem);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div style={{ background: "#fff", border: "1px solid #ede5d8", borderRadius: "4px", overflow: "hidden", position: "sticky", top: 100 }}>
      <div style={{ height: 250, background: `radial-gradient(ellipse at 60% 40%, ${bgColor} 0%, #f0e4d0 100%)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ width: 150, height: 90, background: "linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.4) 100%)", borderRadius: type.id === "liquid" ? "50px" : "12px", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.9)", boxShadow: "0 20px 40px rgba(140,100,50,0.15)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, position: "relative", zIndex: 2 }}>
          <span style={{ fontSize: "2.2rem", animation: "bobFloat 3.6s 0s ease-in-out infinite" }}>{type.emoji}</span>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.72rem", color: "#5c3d1e", letterSpacing: "0.15em", fontStyle: "italic" }}>Custom Bar</span>
        </div>
        {topBots.map((bId, i) => {
          const b = allBotanicals.find(x => x.id === bId);
          if (!b) return null;
          const pos = [{ top: "15%", left: "10%" }, { top: "12%", right: "12%" }, { bottom: "18%", left: "8%" }];
          const delays = ["0s", "1.1s", "2s"];
          const durations = ["3.6s", "4.1s", "3.8s"];
          return (
            <div key={bId} style={{ position: "absolute", ...pos[i], width: 38, height: 38, background: "rgba(255,255,255,0.7)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", animation: `bobFloat ${durations[i]} ${delays[i]} ease-in-out infinite` }}>{b.emoji}</div>
          );
        })}
        <div style={{ position: "absolute", top: 14, left: 14, fontFamily: "'Jost', sans-serif", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", padding: "3px 10px", borderRadius: "50px", background: "rgba(255,255,255,0.85)", color: "#7a5c38", fontWeight: 500 }}>✦ Your Creation</div>
      </div>
      <div style={{ padding: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.9rem" }}>
          <div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 400, color: "#1e160c", marginBottom: 2 }}>{type.label}</h3>
            {concern && <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", color: "#a08060", letterSpacing: "0.1em", textTransform: "uppercase" }}>{concern.emoji} {concern.label} Formula</span>}
            {skinType && !concern && <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", color: "#a08060", letterSpacing: "0.1em", textTransform: "uppercase" }}>For {skinTypes.find(s => s.id === skinType)?.label} Skin</span>}
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", color: "#8a6840", fontWeight: 400 }}>{calcPrice()}</div>
        </div>
        {scent && <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.7rem" }}><span style={{ fontSize: "0.85rem" }}>{scent.emoji}</span><span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", color: "#6b5740" }}>{scent.label} scent profile</span></div>}
        {selectedBotanicals?.length > 0 && (
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: "1rem" }}>
            {selectedBotanicals.map(bId => { const b = allBotanicals.find(x => x.id === bId); return b ? <span key={bId} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.66rem", padding: "2px 8px", borderRadius: "50px", background: b.color, color: "#5c4830" }}>{b.emoji} {b.label}</span> : null; })}
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          <button
            onClick={handleAddToCart}
            style={{ background: added ? "#b89070" : "#2c2416", color: "#faf7f2", border: "none", padding: "12px", borderRadius: "2px", fontFamily: "'Jost', sans-serif", fontSize: "0.76rem", letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer", transition: "background 0.2s" }}
          >{added ? "✓ Added to Cart!" : `Add to Cart — ${calcPrice()}`}</button>
          <WhatsAppBtn message={buildWAMessage()} label="Order via WhatsApp" extraStyle={{ width: "100%", padding: "11px" }} />
        </div>
        <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", color: "#a08060", textAlign: "center", marginTop: "0.8rem" }}>Hand-poured within 5–7 days</p>
      </div>
    </div>
  );
}

// ─── STEP INDICATOR ───────────────────────────────────────────────────────────
function StepIndicator({ current, total }) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "2.5rem" }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${i < current ? "#b89070" : i === current ? "#2c2416" : "#ddd0bf"}`, background: i < current ? "#b89070" : i === current ? "#2c2416" : "transparent", color: i <= current ? "#fff" : "#b0a090", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 500, transition: "all 0.3s", flexShrink: 0 }}>
            {i < current ? "✓" : i + 1}
          </div>
          {i < total - 1 && <div style={{ width: 30, height: 1, background: i < current ? "#b89070" : "#ddd0bf", transition: "background 0.3s" }} />}
        </div>
      ))}
    </div>
  );
}

const STEPS = ["Type", "Skin Concern", "Base Oils", "Botanicals", "Scent", "Skin Type"];

// ─── SOAP CUSTOMIZER ──────────────────────────────────────────────────────────
function SoapCustomizer({ onAddToCart }) {
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState({ soapType: "bar", skinConcern: "", selectedOils: [], selectedBotanicals: [], scentProfile: "", skinType: "" });

  const setConcern = (id) => setConfig(c => ({ ...c, skinConcern: id, selectedBotanicals: [] }));
  const activeConcern = skinConcerns.find(c => c.id === config.skinConcern);
  const activeBotanicals = activeConcern ? activeConcern.botanicals : [];

  const toggle = (key, id, max = 99) => setConfig(prev => {
    const arr = prev[key];
    if (arr.includes(id)) return { ...prev, [key]: arr.filter(x => x !== id) };
    if (arr.length >= max) return { ...prev, [key]: [...arr.slice(1), id] };
    return { ...prev, [key]: [...arr, id] };
  });

  const canGo = () => {
    if (step === 0) return !!config.soapType;
    if (step === 1) return !!config.skinConcern;
    if (step === 2) return config.selectedOils.length >= 1;
    if (step === 3) return config.selectedBotanicals.length >= 1;
    if (step === 4) return !!config.scentProfile;
    if (step === 5) return !!config.skinType;
    return true;
  };

  const stepTitles = ["Choose Your Soap Type", "Your Skin Concern", "Select Base Oils", "Add Botanicals", "Pick a Scent Profile", "Your Skin Type"];
  const stepDescs = ["Select the format that suits your lifestyle.", "We'll tailor botanicals and the formula to your concern.", "Pick 1–3 nourishing base oils.", "Choose up to 4 botanicals curated for your concern.", "Define the aroma of your custom bar.", "We'll fine-tune the formula just for you."];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "2.5rem", alignItems: "flex-start" }} className="customizer-grid">
      <div>
        <StepIndicator current={step} total={STEPS.length} />
        <div style={{ marginBottom: "2rem" }}>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", color: "#c9974a", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>Step {step + 1} of {STEPS.length}</p>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 300, color: "#1e160c", fontStyle: "italic" }}>{stepTitles[step]}</h3>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.83rem", color: "#7a6248", marginTop: 4, fontWeight: 300 }}>{stepDescs[step]}</p>
        </div>

        {step === 0 && (
          <div className="step-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {soapTypes.map(t => (
              <button key={t.id} onClick={() => setConfig(c => ({ ...c, soapType: t.id }))} style={{ background: config.soapType === t.id ? "#2c2416" : "#fff", border: `1px solid ${config.soapType === t.id ? "#2c2416" : "#ede5d8"}`, borderRadius: "4px", padding: "1.4rem 1.2rem", textAlign: "left", cursor: "pointer", color: config.soapType === t.id ? "#faf7f2" : "#2c2416", transition: "all 0.25s" }}>
                <div style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>{t.emoji}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", marginBottom: 2 }}>{t.label}</div>
                <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", opacity: 0.7, fontWeight: 300, marginBottom: 8 }}>{t.desc}</div>
                <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", color: config.soapType === t.id ? "#d4b896" : "#a08060" }}>From ₹{t.basePrice}.00</div>
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="step-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {skinConcerns.map(c => {
              const sel = config.skinConcern === c.id;
              return (
                <button key={c.id} onClick={() => setConcern(c.id)} style={{ background: sel ? c.color : "#fff", border: `1px solid ${sel ? c.accent : "#ede5d8"}`, borderRadius: "4px", padding: "1.4rem 1.2rem", textAlign: "left", cursor: "pointer", transition: "all 0.25s", position: "relative" }}>
                  {sel && <div style={{ position: "absolute", top: 10, right: 10, width: 18, height: 18, background: c.accent, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", color: "#fff" }}>✓</div>}
                  <div style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>{c.emoji}</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", color: "#1e160c", marginBottom: 3 }}>{c.label}</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.73rem", color: "#7a6248", fontWeight: 300 }}>{c.desc}</div>
                  <div style={{ marginTop: 10, display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {c.botanicals.slice(0, 3).map(b => <span key={b.id} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.62rem", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(0,0,0,0.07)", color: "#5c4830", padding: "1px 7px", borderRadius: "50px" }}>{b.emoji} {b.label}</span>)}
                    {c.botanicals.length > 3 && <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.62rem", color: "#a08060" }}>+{c.botanicals.length - 3} more</span>}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div className="step-grid-oils" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.9rem" }}>
            {baseOils.map(oil => {
              const sel = config.selectedOils.includes(oil.id);
              return (
                <button key={oil.id} onClick={() => toggle("selectedOils", oil.id, 3)} style={{ background: sel ? oil.color : "#fff", border: `1px solid ${sel ? "#b89070" : "#ede5d8"}`, borderRadius: "4px", padding: "1.1rem 0.8rem", cursor: "pointer", textAlign: "center", transition: "all 0.2s", position: "relative" }}>
                  {sel && <div style={{ position: "absolute", top: 7, right: 7, width: 16, height: 16, background: "#b89070", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", color: "#fff" }}>✓</div>}
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.4rem" }}>{oil.emoji}</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", fontWeight: 500, color: "#2c2416", marginBottom: 2 }}>{oil.label}</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", color: "#a08060" }}>{oil.benefit}</div>
                </button>
              );
            })}
          </div>
        )}

        {step === 3 && (
          <div>
            {activeConcern && (
              <div style={{ background: activeConcern.color, border: `1px solid ${activeConcern.accent}22`, borderRadius: "4px", padding: "0.9rem 1.1rem", marginBottom: "1.2rem", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: "1.3rem" }}>{activeConcern.emoji}</span>
                <div>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", fontWeight: 500, color: "#2c2416", marginBottom: 1 }}>{activeConcern.label} Formula</p>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", color: "#6b5740", fontWeight: 300 }}>Curated for {activeConcern.label.toLowerCase()} skin. Choose up to 4.</p>
                </div>
              </div>
            )}
            <div className="step-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.9rem" }}>
              {activeBotanicals.map(b => {
                const sel = config.selectedBotanicals.includes(b.id);
                return (
                  <button key={b.id} onClick={() => toggle("selectedBotanicals", b.id, 4)} style={{ background: sel ? b.color : "#fff", border: `1px solid ${sel ? "#b89070" : "#ede5d8"}`, borderRadius: "4px", padding: "1rem 1.1rem", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 10, transition: "all 0.2s" }}>
                    <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{b.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#2c2416" }}>{b.label}</div>
                      <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", color: "#a08060" }}>{b.scent}</div>
                    </div>
                    {sel && <div style={{ width: 16, height: 16, background: "#b89070", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", color: "#fff", flexShrink: 0 }}>✓</div>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="step-grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.9rem" }}>
            {scentProfiles.map(s => {
              const sel = config.scentProfile === s.id;
              return (
                <button key={s.id} onClick={() => setConfig(c => ({ ...c, scentProfile: s.id }))} style={{ background: sel ? s.bg : "#fff", border: `1px solid ${sel ? "#b89070" : "#ede5d8"}`, borderRadius: "4px", padding: "1.3rem 1rem", cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}>
                  <div style={{ fontSize: "1.8rem", marginBottom: "0.4rem" }}>{s.emoji}</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#2c2416", marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", color: "#a08060" }}>{s.desc}</div>
                </button>
              );
            })}
          </div>
        )}

        {step === 5 && (
          <div className="step-grid-skin" style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
            {skinTypes.map(s => {
              const sel = config.skinType === s.id;
              return (
                <button key={s.id} onClick={() => setConfig(c => ({ ...c, skinType: s.id }))} style={{ background: sel ? "#2c2416" : "#fff", border: `1px solid ${sel ? "#2c2416" : "#ede5d8"}`, borderRadius: "4px", padding: "1.2rem 1.6rem", cursor: "pointer", textAlign: "center", color: sel ? "#faf7f2" : "#2c2416", transition: "all 0.25s", minWidth: 100 }}>
                  <div style={{ fontSize: "1.6rem", marginBottom: "0.4rem" }}>{s.emoji}</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", fontWeight: 500 }}>{s.label}</div>
                </button>
              );
            })}
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #ede5d8" }}>
          <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", background: "none", border: "1px solid #ddd0bf", color: step === 0 ? "#ccc" : "#7a5c38", padding: "10px 20px", borderRadius: "2px", cursor: step === 0 ? "default" : "pointer" }}>← Back</button>
          <button onClick={() => setStep(s => Math.min(STEPS.length - 1, s + 1))} disabled={!canGo()} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", background: canGo() ? "#2c2416" : "#e0d8cc", color: canGo() ? "#faf7f2" : "#b0a090", border: "none", padding: "11px 26px", borderRadius: "2px", cursor: canGo() ? "pointer" : "default" }}>
            {step < STEPS.length - 1 ? "Continue →" : "Review ✓"}
          </button>
        </div>
      </div>
      <SoapPreview config={config} onAddToCart={onAddToCart} />
      <style>{`
        @media(max-width:820px){
          .customizer-grid{grid-template-columns:1fr!important}
          .customizer-grid > div:last-child{order:-1}
          .step-grid-2{grid-template-columns:1fr 1fr!important}
          .step-grid-3{grid-template-columns:1fr 1fr!important}
          .step-grid-oils{grid-template-columns:1fr 1fr!important}
          .step-grid-skin{flex-wrap:wrap!important}
          .step-grid-skin button{flex:1 1 calc(33% - 0.6rem)!important;min-width:80px!important}
        }
        @media(max-width:480px){
          .step-grid-2{grid-template-columns:1fr!important}
          .step-grid-3{grid-template-columns:1fr 1fr!important}
          .step-grid-oils{grid-template-columns:1fr 1fr 1fr!important}
        }
      `}</style>
    </div>
  );
}

// ─── CART DRAWER ──────────────────────────────────────────────────────────────
function CartDrawer({ items, onClose, onRemove, onQty }) {
  const total = items.reduce((s, i) => s + i.qty * parseFloat(i.price.replace("₹", "")), 0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(20,14,5,0.5)", backdropFilter: "blur(4px)", animation: "fadeInOv 0.22s ease" }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 201, width: "min(420px, 100vw)", background: "#faf7f2", boxShadow: "-20px 0 60px rgba(0,0,0,0.18)", display: "flex", flexDirection: "column", animation: "slideInCart 0.3s cubic-bezier(0.34,1.2,0.64,1)" }}>
        <style>{"@keyframes slideInCart{from{transform:translateX(100%)}to{transform:translateX(0)}}"}</style>
        <div style={{ padding: "1.6rem 1.8rem", borderBottom: "1px solid #ede5d8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 300, color: "#1e160c", fontStyle: "italic" }}>Your Cart</h2>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", color: "#a08060", letterSpacing: "0.1em", marginTop: 2 }}>
              {items.length === 0 ? "Empty" : `${items.reduce((s, i) => s + i.qty, 0)} item${items.reduce((s,i)=>s+i.qty,0)!==1?"s":""}`}
            </p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "1px solid #ede5d8", borderRadius: "50%", width: 34, height: 34, cursor: "pointer", fontSize: "1.2rem", color: "#5c4830", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "1.2rem 1.8rem" }}>
          {items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
              <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🧼</div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "#7a6248", fontStyle: "italic" }}>Your cart is empty</p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", color: "#a08060", marginTop: 6, fontWeight: 300 }}>Add some soaps to get started</p>
              <button onClick={onClose} style={{ marginTop: "1.5rem", background: "#2c2416", color: "#faf7f2", border: "none", padding: "11px 24px", borderRadius: "2px", fontFamily: "'Jost', sans-serif", fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", cursor: "pointer" }}>Browse Soaps</button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {items.map(item => (
                <div key={item.id} style={{ background: "#fff", border: `1px solid ${item.isCustom ? "#d4b896" : "#ede5d8"}`, borderRadius: "4px", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {item.isCustom && (
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", background: "#f0e4d0", color: "#7a5c38", padding: "2px 8px", borderRadius: "50px", fontWeight: 500 }}>✦ Custom Creation</span>
                    </div>
                  )}
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <div style={{ width: 56, height: 56, background: item.bgLight || "#f0e4d0", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", flexShrink: 0 }}>{item.emoji}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", fontWeight: 400, color: "#1e160c", marginBottom: 2 }}>{item.name}</p>
                      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", color: "#a08060" }}>{item.scent}</p>
                      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.82rem", color: "#8a6840", fontWeight: 500, marginTop: 4 }}>{item.price}</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", border: "1px solid #ede5d8", borderRadius: "2px", overflow: "hidden" }}>
                        <button onClick={() => onQty(item.id, -1)} style={{ background: "none", border: "none", width: 28, height: 28, cursor: "pointer", fontSize: "1rem", color: "#5c4830", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", minWidth: 20, textAlign: "center", color: "#2c2416" }}>{item.qty}</span>
                        <button onClick={() => onQty(item.id, 1)} style={{ background: "none", border: "none", width: 28, height: 28, cursor: "pointer", fontSize: "1rem", color: "#5c4830", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                      </div>
                      <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", color: "#c0a090", letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "underline", padding: 0 }}>Remove</button>
                    </div>
                  </div>
                  {/* Custom details breakdown */}
                  {item.isCustom && item.customDetails && (
                    <div style={{ borderTop: "1px solid #f0e8de", paddingTop: "0.6rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px 12px" }}>
                      {[["Type", item.customDetails.type], ["Concern", item.customDetails.concern], ["Oils", item.customDetails.oils], ["Botanicals", item.customDetails.botanicals], ["Scent", item.customDetails.scent], ["Skin", item.customDetails.skinType]].map(([k, v]) => (
                        <div key={k} style={{ display: "flex", gap: 4 }}>
                          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.62rem", color: "#b0a090", minWidth: 52 }}>{k}:</span>
                          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.62rem", color: "#6b5740", fontWeight: 500 }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        {items.length > 0 && (
          <div style={{ padding: "1.4rem 1.8rem", borderTop: "1px solid #ede5d8", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", color: "#6b5740", letterSpacing: "0.06em" }}>Subtotal</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: "#1e160c", fontWeight: 400 }}>₹{total.toFixed(2)}</span>
            </div>
            <WhatsAppBtn
              message={(() => {
                const lines = items.map(i => {
                  if (i.isCustom && i.customDetails) {
                    const d = i.customDetails;
                    return `• Custom ${d.type} x${i.qty} — ${i.price}\n  Concern: ${d.concern} | Oils: ${d.oils} | Botanicals: ${d.botanicals} | Scent: ${d.scent} | Skin: ${d.skinType}`;
                  }
                  return `• ${i.name} x${i.qty} — ${i.price}`;
                }).join("\n");
                return `Hi! I want to order these Zyvera soaps 🌿\n\n${lines}\n\nTotal: ₹${total.toFixed(2)}\n\nPlease help me complete this order!`;
              })()}
              label="Order via WhatsApp"
              extraStyle={{ width: "100%", padding: "12px" }}
            />
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.68rem", color: "#b0a090", textAlign: "center" }}>Free shipping on orders over ₹500 🌿</p>
          </div>
        )}
      </div>
    </>
  );
}

// ─── CATEGORY FILTER ──────────────────────────────────────────────────────────
function CategoryFilter({ activeCategory, onChange }) {
  const categories = [
    { id: "all", label: "All", emoji: "✦" },
    ...skinConcerns.map(c => ({ id: c.id, label: c.label, emoji: c.emoji, color: c.color, accent: c.accent })),
  ];
  return (
    <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2.5rem" }}>
      {categories.map(cat => {
        const active = activeCategory === cat.id;
        return (
          <button key={cat.id} onClick={() => onChange(cat.id)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 18px", borderRadius: "50px", border: `1px solid ${active ? (cat.accent || "#2c2416") : "#ddd0bf"}`, background: active ? (cat.id === "all" ? "#2c2416" : cat.color) : "#fff", color: active ? (cat.id === "all" ? "#faf7f2" : "#2c2416") : "#7a5c38", fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", letterSpacing: "0.08em", cursor: "pointer", transition: "all 0.2s", fontWeight: active ? 500 : 400 }}>
            <span style={{ fontSize: "0.85rem" }}>{cat.emoji}</span>{cat.label}
          </button>
        );
      })}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function Zyvera() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [added, setAdded] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [newsLetter, setNewsLetter] = useState("");

  const handleSubscribe = () => {
    if (!newsLetter) { alert("Please enter a valid email!"); }
    else { alert("Subscribed! 🌿"); }
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addToCart = (productId) => {
    const p = products.find(x => x.id === productId);
    if (!p) return;
    setCartItems(prev => {
      const existing = prev.find(x => x.id === productId);
      if (existing) return prev.map(x => x.id === productId ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...p, qty: 1 }];
    });
    setAdded(productId);
    setTimeout(() => setAdded(null), 1500);
  };

  // ─── ADD CUSTOM ITEM TO CART ───────────────────────────────────────────────
  const addCustomToCart = (customItem) => {
    setCartItems(prev => [...prev, customItem]);
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCartItems(prev => prev.filter(x => x.id !== id));
  const changeQty = (id, delta) => setCartItems(prev =>
    prev.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x)
  );

  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter(p => p.categories?.includes(activeCategory));

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#faf7f2", color: "#2c2416" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
        body { background: #faf7f2; }
        .font-display { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-body { font-family: 'Jost', sans-serif; }
        .card-hover { transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease; }
        .card-hover:hover { transform: translateY(-6px) scale(1.01); box-shadow: 0 24px 48px rgba(0,0,0,0.10); }
        .nav-link { position: relative; font-family: 'Jost', sans-serif; font-weight: 400; letter-spacing: 0.08em; font-size: 0.82rem; text-transform: uppercase; color: #5c4a32; text-decoration: none; }
        .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: #a0784a; transition: width 0.3s ease; }
        .nav-link:hover::after { width: 100%; }
        .badge { font-family: 'Jost', sans-serif; font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase; padding: 2px 10px; border-radius: 50px; background: #e8ddd0; color: #7a5c38; font-weight: 500; }
        .divider-leaf { display: flex; align-items: center; gap: 12px; color: #b89070; font-size: 1.1rem; }
        .divider-leaf::before, .divider-leaf::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, transparent, #d4b896, transparent); }
        .scroll-reveal { opacity: 0; transform: translateY(28px); animation: revealUp 0.7s ease forwards; }
        @keyframes revealUp { to { opacity: 1; transform: translateY(0); } }
        .stagger-1 { animation-delay: 0.1s; } .stagger-2 { animation-delay: 0.22s; } .stagger-3 { animation-delay: 0.36s; } .stagger-4 { animation-delay: 0.5s; }
        .marquee-track { display: flex; gap: 3rem; animation: marquee 22s linear infinite; white-space: nowrap; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .star { color: #c9974a; font-size: 0.85rem; }
        input { font-family: 'Jost', sans-serif; background: #fdf9f4; border: 1px solid #ddd0bf; border-radius: 2px; padding: 10px 14px; width: 100%; font-size: 0.9rem; color: #2c2416; outline: none; transition: border-color 0.2s; }
        input:focus { border-color: #b89070; }
        .footer-link { font-family: 'Jost', sans-serif; font-size: 0.82rem; color: #9c856a; text-decoration: none; letter-spacing: 0.04em; transition: color 0.2s; }
        .footer-link:hover { color: #c9974a; }
        .hero-blob { position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.35; pointer-events: none; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #faf7f2; } ::-webkit-scrollbar-thumb { background: #d4b896; border-radius: 10px; }
        .card-img-overlay { position: absolute; inset: 0; background: rgba(44,36,22,0); display: flex; align-items: center; justify-content: center; transition: background 0.25s; }
        .card-img-overlay:hover { background: rgba(44,36,22,0.15); }
        .card-img-overlay span { opacity: 0; transition: opacity 0.25s; font-family: 'Jost', sans-serif; font-size: 0.68rem; letter-spacing: 0.16em; text-transform: uppercase; color: #fff; background: rgba(44,36,22,0.75); padding: 5px 14px; border-radius: 50px; }
        .card-img-overlay:hover span { opacity: 1; }
        @keyframes bobFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          33%       { transform: translateY(-10px) scale(1.04); }
          66%       { transform: translateY(-5px) scale(0.97); }
        }
      `}</style>

      {viewProduct && <ProductModal product={viewProduct} onClose={() => setViewProduct(null)} onAddToCart={() => addToCart(viewProduct.id)} />}
      {cartOpen && <CartDrawer items={cartItems} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onQty={changeQty} />}

      {/* NAV */}
      <style>{`
        .nav-desktop { display: flex; gap: 1.8rem; align-items: center; }
        .nav-hamburger { display: none; }
        .nav-mobile-menu { display: none; }
        @media (max-width: 1000px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
          .nav-mobile-menu { display: block; }
        }
      `}</style>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled || menuOpen ? "rgba(250,247,242,0.98)" : "transparent", backdropFilter: scrolled || menuOpen ? "blur(14px)" : "none", borderBottom: scrolled || menuOpen ? "1px solid #ede5d8" : "none", transition: "all 0.3s ease" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", height: scrolled ? 58 : 70, display: "flex", alignItems: "center", justifyContent: "space-between", transition: "height 0.3s ease" }}>
          <a href="#" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 300, letterSpacing: "0.2em", color: "#2c2416", textDecoration: "none", fontStyle: "italic", flexShrink: 0 }}>Zyvera</a>
          <div className="nav-desktop">
            {["Story","Products","Customize","Ingredients","Journal"].map(l => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>)}
            <div style={{ width: 1, height: 16, background: "#ddd0bf" }} />
            <a href="https://instagram.com/zyvera.soap" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 4, color: "#7a5c38", textDecoration: "none", fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", letterSpacing: "0.06em" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              zyvera.soap
            </a>
            <button onClick={() => openWhatsApp("Hi! I'd like to learn more about Zyvera soaps 🌿")} style={{ display: "flex", alignItems: "center", gap: 5, background: "#25D366", color: "#fff", border: "none", borderRadius: "50px", padding: "7px 14px", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{WA_ICON} WhatsApp</button>
            <button onClick={() => setCartOpen(true)} style={{ position: "relative", background: cartCount > 0 ? "#2c2416" : "none", border: "1px solid #d4b896", borderRadius: "50px", padding: "6px 14px", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.73rem", letterSpacing: "0.08em", color: cartCount > 0 ? "#faf7f2" : "#7a5c38", display: "flex", alignItems: "center", gap: 5, transition: "all 0.2s", whiteSpace: "nowrap" }}>
              <FaShoppingCart /> {cartCount > 0 ? `Cart (${cartCount})` : "Cart"}
              {cartCount > 0 && <span style={{ position: "absolute", top: -5, right: -5, background: "#b89070", color: "#fff", borderRadius: "50%", width: 17, height: 17, fontSize: "0.6rem", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cartCount}</span>}
            </button>
          </div>
          <div className="nav-hamburger" style={{ alignItems: "center", gap: "0.8rem" }}>
            <button onClick={() => setCartOpen(true)} style={{ position: "relative", background: cartCount > 0 ? "#2c2416" : "none", border: "1px solid #d4b896", borderRadius: "50px", padding: "6px 13px", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", color: cartCount > 0 ? "#faf7f2" : "#7a5c38", display: "flex", alignItems: "center", gap: 4, transition: "all 0.2s" }}>
              <FaShoppingCart />{cartCount > 0 ? ` (${cartCount})` : ""}
              {cartCount > 0 && <span style={{ position: "absolute", top: -5, right: -5, background: "#b89070", color: "#fff", borderRadius: "50%", width: 17, height: 17, fontSize: "0.6rem", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cartCount}</span>}
            </button>
            <button onClick={() => setMenuOpen(m => !m)} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", display: "flex", flexDirection: "column", gap: "5px", justifyContent: "center" }} aria-label="Menu">
              <span style={{ display: "block", width: 22, height: 1.5, background: "#2c2416", borderRadius: 2, transition: "all 0.25s ease", transform: menuOpen ? "rotate(45deg) translate(4.5px, 4.5px)" : "none" }} />
              <span style={{ display: "block", width: 22, height: 1.5, background: "#2c2416", borderRadius: 2, transition: "all 0.25s ease", opacity: menuOpen ? 0 : 1 }} />
              <span style={{ display: "block", width: 22, height: 1.5, background: "#2c2416", borderRadius: 2, transition: "all 0.25s ease", transform: menuOpen ? "rotate(-45deg) translate(4.5px, -4.5px)" : "none" }} />
            </button>
          </div>
        </div>
        <div className="nav-mobile-menu" style={{ maxHeight: menuOpen ? 500 : 0, overflow: "hidden", transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)", borderTop: menuOpen ? "1px solid #ede5d8" : "none" }}>
          <div style={{ padding: "1.2rem 1.5rem 1.6rem", display: "flex", flexDirection: "column", gap: "0" }}>
            {["Story","Products","Customize","Ingredients","Journal"].map((l, i) => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#2c2416", textDecoration: "none", padding: "0.85rem 0", borderBottom: i < 4 ? "1px solid #f0e8de" : "none", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                {l}<span style={{ color: "#c4a882", fontSize: "0.8rem" }}>→</span>
              </a>
            ))}
            <div style={{ marginTop: "1.2rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              <a href="https://instagram.com/zyvera.soap" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, color: "#7a5c38", textDecoration: "none", fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", letterSpacing: "0.06em", padding: "0.6rem 0.9rem", background: "#f5ede0", borderRadius: "2px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                Follow @zyvera.soap
              </a>
              <button onClick={() => { openWhatsApp("Hi! I'd like to learn more about Zyvera soaps 🌿"); setMenuOpen(false); }} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, background: "#25D366", color: "#fff", border: "none", borderRadius: "2px", padding: "11px", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", width: "100%" }}>
                {WA_ICON} Chat on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </nav>
       
      {/* HERO */}
      <section id="story" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", padding: "6rem 2rem 4rem" }}>
        <div className="hero-blob" style={{ width: 500, height: 500, background: "#e8c99a", top: -100, right: -80 }} />
        <div className="hero-blob" style={{ width: 400, height: 400, background: "#c8e6c0", bottom: 0, left: -120 }} />
        <div className="hero-blob" style={{ width: 300, height: 300, background: "#f5d0a9", top: "30%", left: "40%" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", width: "100%" }} className="hero-grid">
          <div style={{ position: "relative", zIndex: 2 }}>
            <div className="scroll-reveal stagger-1"><span className="badge font-body" style={{ display: "inline-block", marginBottom: "1.5rem" }}>✦ Pure · Natural · Handcrafted</span></div>
            <h1 className="font-display scroll-reveal stagger-2" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 300, lineHeight: 1.05, color: "#1e160c", marginBottom: "1.5rem" }}>Skin care,<br /><em style={{ fontStyle: "italic", color: "#8a6840" }}>as nature</em><br />intended.</h1>
            <p className="font-body scroll-reveal stagger-3" style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#6b5740", maxWidth: 440, marginBottom: "2.5rem", fontWeight: 300 }}>Zyvera crafts small-batch, cold-processed soaps from plants, oils and botanicals — free from synthetics, full of intention.</p>
            <div className="scroll-reveal stagger-4 hero-btns" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#products" style={{ background: "#2c2416", color: "#faf7f2", padding: "14px 32px", borderRadius: "2px", fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none" }}>Shop Soaps</a>
              <a href="#customize" style={{ border: "1px solid #c4a882", color: "#7a5c38", padding: "14px 32px", borderRadius: "2px", fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none" }}>Build Yours</a>
            </div>
          </div>
          <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: 460, aspectRatio: "4/5", background: "linear-gradient(135deg, #e8d8c4 0%, #f0e4d0 40%, #dccfb8 100%)", borderRadius: "180px 180px 120px 120px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", boxShadow: "0 40px 80px rgba(140,100,50,0.18)" }}>
              <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
                <div style={{ fontSize: "7rem", marginBottom: "1rem" }}>🧼</div>
                <div className="font-display" style={{ fontSize: "1.6rem", color: "#5c3d1e", fontStyle: "italic", letterSpacing: "0.1em" }}>Cold Pressed</div>
                <div className="font-body" style={{ fontSize: "0.75rem", color: "#9c7a52", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 6 }}>Since 2024</div>
              </div>
              {[
                { emoji: "🌿", top: "12%", left: "8%",   size: 40, delay: "0s",   dur: "3.5s" },
                { emoji: "🌸", top: "15%", right: "10%", size: 36, delay: "0.8s", dur: "3.9s" },
                { emoji: "🍯", bottom: "20%", left: "12%", size: 38, delay: "1.5s", dur: "4.2s" },
                { emoji: "🌾", bottom: "18%", right: "8%", size: 34, delay: "2.2s", dur: "3.7s" },
              ].map((f, i) => (
                <div key={i} style={{ position: "absolute", top: f.top, left: f.left, right: f.right, bottom: f.bottom, width: f.size, height: f.size, background: "rgba(255,255,255,0.6)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: f.size * 0.5, backdropFilter: "blur(4px)", animation: `bobFloat ${f.dur} ${f.delay} ease-in-out infinite` }}>{f.emoji}</div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.hero-grid{grid-template-columns:1fr!important;text-align:center}.hero-grid>div:last-child{display:none}.hero-btns{justify-content:center!important}}`}</style>
      </section>

      {/* MARQUEE */}
      <div style={{ background: "#2c2416", padding: "14px 0", overflow: "hidden", borderTop: "1px solid #3d3020", borderBottom: "1px solid #3d3020" }}>
        <div className="marquee-track">
          {["✦ 100% Natural","✦ Cruelty-Free","✦ Cold Pressed","✦ Vegan Options","✦ Plastic-Free Packaging","✦ Small-Batch Made","✦ 100% Natural","✦ Cruelty-Free","✦ Cold Pressed","✦ Vegan Options","✦ Plastic-Free Packaging","✦ Small-Batch Made"].map((t, i) => (
            <span key={i} className="font-body" style={{ color: "#d4b896", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", flexShrink: 0 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* PRODUCTS */}
      <section id="products" style={{ maxWidth: 1200, margin: "0 auto", padding: "6rem 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="divider-leaf font-body" style={{ marginBottom: "1.5rem" }}>🌿</div>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 300, color: "#1e160c", marginBottom: "1rem" }}>The Collection</h2>
          <p className="font-body" style={{ color: "#7a6248", fontSize: "1rem", maxWidth: 500, margin: "0 auto", lineHeight: 1.7, fontWeight: 300 }}>Each bar is hand-poured in small batches with plant-based oils and real botanical ingredients.</p>
        </div>
        <CategoryFilter activeCategory={activeCategory} onChange={setActiveCategory} />
        {activeCategory !== "all" && (() => {
          const c = skinConcerns.find(x => x.id === activeCategory);
          return c ? (
            <div style={{ background: c.color, border: `1px solid ${c.accent}33`, borderRadius: "4px", padding: "1rem 1.4rem", marginBottom: "2rem", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: "1.5rem" }}>{c.emoji}</span>
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 500, color: "#2c2416", marginBottom: 2 }}>{c.label} — {c.desc}</p>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", color: "#6b5740", fontWeight: 300 }}>Key ingredients: {c.botanicals.map(b => b.label).join(", ")}</p>
              </div>
              <button onClick={() => setActiveCategory("all")} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", color: "#a08060", textDecoration: "underline" }}>Clear filter</button>
            </div>
          ) : null;
        })()}
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 2rem", background: "#fff", border: "1px solid #ede5d8", borderRadius: "4px" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🌿</div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", color: "#7a6248", fontStyle: "italic" }}>No products yet for this concern</p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.82rem", color: "#a08060", marginTop: 6, fontWeight: 300 }}>Check back soon or use the customizer to build your own!</p>
            <a href="#customize" style={{ display: "inline-block", marginTop: "1.2rem", background: "#2c2416", color: "#faf7f2", padding: "11px 24px", borderRadius: "2px", fontFamily: "'Jost', sans-serif", fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none" }}>Build Custom Soap</a>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.8rem" }}>
            {filteredProducts.map(p => {
              const concernTags = (p.categories || []).map(c => skinConcerns.find(x => x.id === c)).filter(Boolean);
              return (
                <div key={p.id} className="card-hover" style={{ background: "#fff", borderRadius: "4px", overflow: "hidden", border: "1px solid #ede5d8" }}>
                  <div onClick={() => setViewProduct(p)} style={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4.5rem", position: "relative", cursor: "pointer", background: p.bgLight || "#f0e4d0" }}>
                    {p.emoji}
                    <span className="badge" style={{ position: "absolute", top: 14, left: 14, background: "rgba(255,255,255,0.88)" }}>{p.tag}</span>
                    <div className="card-img-overlay"><span>Quick View</span></div>
                  </div>
                  <div style={{ padding: "1.4rem 1.6rem 1.6rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.4rem" }}>
                      <h3 className="font-display" style={{ fontSize: "1.35rem", fontWeight: 400, color: "#1e160c" }}>{p.name}</h3>
                      <span className="font-body" style={{ fontSize: "1rem", color: "#8a6840", fontWeight: 500 }}>{p.price}</span>
                    </div>
                    <p className="font-body" style={{ fontSize: "0.85rem", color: "#6b5740", lineHeight: 1.65, marginBottom: "0.6rem", fontWeight: 300 }}>{p.description}</p>
                    <p className="font-body" style={{ fontSize: "0.72rem", color: "#a08060", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.7rem" }}>{p.scent}</p>
                    {concernTags.length > 0 && (
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: "1rem" }}>
                        {concernTags.map(c => <span key={c.id} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.62rem", background: c.color, color: "#5c4830", padding: "2px 8px", borderRadius: "50px", cursor: "pointer" }} onClick={() => setActiveCategory(c.id)}>{c.emoji} {c.label}</span>)}
                      </div>
                    )}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "0.5rem" }}>
                      <button onClick={() => setViewProduct(p)} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", border: "1px solid #2c2416", background: "transparent", color: "#2c2416", padding: "9px 8px", cursor: "pointer", borderRadius: "2px", transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.background="#2c2416"; e.currentTarget.style.color="#faf7f2"; }} onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#2c2416"; }}>View</button>
                      <button onClick={() => addToCart(p.id)} style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", border: "1px solid #b89070", background: added === p.id ? "#b89070" : "transparent", color: added === p.id ? "#fff" : "#7a5c38", padding: "9px 8px", cursor: "pointer", borderRadius: "2px", transition: "all 0.2s" }}>{added === p.id ? "Added ✓" : "Add"}</button>
                      <button onClick={() => openWhatsApp(`Hi! I'm interested in *${p.name}* (${p.price}) from Zyvera. Could you share more details? 🌿`)} title="Enquire on WhatsApp" style={{ background: "#25D366", color: "#fff", border: "none", borderRadius: "2px", padding: "9px 12px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background="#1ebe5d"} onMouseLeave={e => e.currentTarget.style.background="#25D366"}>{WA_ICON}</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* CUSTOMIZER */}
      <section id="customize" style={{ background: "linear-gradient(180deg, #faf7f2 0%, #f5ede0 100%)", padding: "6rem 2rem", borderTop: "1px solid #ede5d8" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="divider-leaf font-body" style={{ marginBottom: "1.5rem" }}>✦</div>
            <span className="badge font-body" style={{ display: "inline-block", marginBottom: "1rem" }}>Build Your Own</span>
            <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 300, color: "#1e160c", marginBottom: "1rem" }}>Craft Your Perfect Bar</h2>
            <p className="font-body" style={{ color: "#7a6248", fontSize: "1rem", maxWidth: 520, margin: "0 auto", lineHeight: 1.7, fontWeight: 300 }}>Choose your soap type, pick your skin concern, select nourishing oils, add botanicals, and pick a scent — we'll hand-pour your custom creation within the week.</p>
          </div>
          <div style={{ background: "#fff", border: "1px solid #ede5d8", borderRadius: "6px", padding: "clamp(1.2rem, 4vw, 3rem)", boxShadow: "0 20px 60px rgba(140,100,50,0.07)" }}>
            <SoapCustomizer onAddToCart={addCustomToCart} />
          </div>
        </div>
      </section>

      {/* INGREDIENTS */}
      <section id="ingredients" style={{ background: "#2c2416", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 300, color: "#f0e4d0", letterSpacing: "0.04em", marginBottom: "0.8rem", fontStyle: "italic" }}>What Goes In</h2>
            <p className="font-body" style={{ color: "#9c856a", fontSize: "0.9rem" }}>We believe you deserve to know every ingredient.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1.5rem" }}>
            {ingredients.map((item, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,184,150,0.2)", borderRadius: "4px", padding: "2rem 1.2rem", textAlign: "center", cursor: "default", transition: "background 0.25s, border-color 0.25s" }} onMouseEnter={e => { e.currentTarget.style.background="rgba(212,184,150,0.12)"; e.currentTarget.style.borderColor="rgba(212,184,150,0.45)"; }} onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor="rgba(212,184,150,0.2)"; }}>
                <div style={{ fontSize: "2.2rem", marginBottom: "0.8rem" }}>{item.icon}</div>
                <p className="font-body" style={{ color: "#d4b896", fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>{item.label}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "4rem", padding: "2.5rem 3rem", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(212,184,150,0.15)", borderRadius: "4px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "2rem" }}>
            {[{ step: "01", label: "Source", desc: "We find the finest plant oils and botanicals from ethical farms." }, { step: "02", label: "Blend", desc: "Recipes are formulated for skin type, scent profile and lather." }, { step: "03", label: "Pour", desc: "Every bar is hand-poured in small batches, never mass-produced." }, { step: "04", label: "Cure", desc: "Bars cure for 4–6 weeks for a gentle, long-lasting lather." }].map(s => (
              <div key={s.step}>
                <span className="font-body" style={{ fontSize: "0.65rem", color: "#c9974a", letterSpacing: "0.2em", textTransform: "uppercase" }}>Step {s.step}</span>
                <h4 className="font-display" style={{ fontSize: "1.3rem", color: "#f0e4d0", margin: "0.3rem 0 0.5rem", fontStyle: "italic" }}>{s.label}</h4>
                <p className="font-body" style={{ fontSize: "0.82rem", color: "#7a6248", lineHeight: 1.7, fontWeight: 300 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "6rem 2rem", background: "#faf7f2" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div className="divider-leaf font-body" style={{ marginBottom: "1.5rem" }}>🌸</div>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 300, color: "#1e160c", fontStyle: "italic" }}>From Our Community</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.8rem" }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #ede5d8", borderRadius: "4px", padding: "2rem 2.2rem" }}>
                <div style={{ marginBottom: "1rem" }}>{Array.from({ length: t.rating }).map((_, j) => <span key={j} className="star">★</span>)}</div>
                <p className="font-body" style={{ fontSize: "0.92rem", lineHeight: 1.75, color: "#5c4830", fontStyle: "italic", marginBottom: "1.5rem", fontWeight: 300 }}>"{t.text}"</p>
                <div>
                  <span className="font-body" style={{ fontSize: "0.8rem", fontWeight: 500, color: "#2c2416" }}>{t.name}</span>
                  <span className="font-body" style={{ fontSize: "0.75rem", color: "#a08060", marginLeft: 8 }}>{t.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="journal" style={{ background: "linear-gradient(135deg, #f0e4d0 0%, #e8d8c4 100%)", padding: "5rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 2.8rem)", fontWeight: 300, color: "#1e160c", marginBottom: "0.8rem" }}>The Zyvera Journal</h2>
          <p className="font-body" style={{ color: "#7a6248", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "2rem", fontWeight: 300 }}>Seasonal recipes, ingredient stories, and early access to new batches. Join 100+ members.</p>
          <div style={{ display: "flex", gap: "0.8rem", maxWidth: 440, margin: "0 auto" }}>
            <input type="email" placeholder="your@email.com" style={{ flex: 1 }} onChange={(e) => setNewsLetter(e.target.value)} value={newsLetter} />
            <button style={{ background: "#2c2416", color: "#faf7f2", border: "none", padding: "10px 22px", borderRadius: "2px", fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }} onClick={handleSubscribe}>Subscribe</button>
          </div>
          <p className="font-body" style={{ fontSize: "0.72rem", color: "#a08060", marginTop: "1rem" }}>No spam, ever. Unsubscribe at any time.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1a0f05", padding: "3.5rem 2rem 2rem", color: "#9c856a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "2.5rem", paddingBottom: "2.5rem", borderBottom: "1px solid #2c1e10" }}>
          <div>
            <div className="font-display" style={{ fontSize: "1.6rem", color: "#f0e4d0", fontStyle: "italic", fontWeight: 300, letterSpacing: "0.18em", marginBottom: "0.8rem" }}>Zyvera</div>
            <p className="font-body" style={{ fontSize: "0.82rem", lineHeight: 1.7, fontWeight: 300, marginBottom: "1.2rem" }}>Handcrafted natural soaps made with love, botanical wisdom and a deep respect for your skin.</p>
            <button onClick={() => openWhatsApp("Hi! I'd like to enquire about Zyvera soaps 🌿")} style={{ display: "flex", alignItems: "center", gap: 6, background: "#25D366", color: "#fff", border: "none", borderRadius: "2px", padding: "8px 14px", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>{WA_ICON} Chat with us</button>
          </div>
          {[{ heading: "Shop", links: ["All Soaps","Face Bars","Body Bars","Gift Sets"] }, { heading: "Learn", links: ["Our Story","Ingredients","Journal","FAQ"] }, { heading: "Help", links: ["Shipping","Returns","Wholesale","Contact"] }].map(col => (
            <div key={col.heading}>
              <h5 className="font-body" style={{ fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#d4b896", marginBottom: "1rem", fontWeight: 500 }}>{col.heading}</h5>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map(l => <li key={l} style={{ marginBottom: "0.6rem" }}><a href="#" className="footer-link">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto", paddingTop: "1.8rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p className="font-body" style={{ fontSize: "0.75rem", color: "#5c4830" }}>© 2025 Zyvera. All rights reserved.</p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="https://instagram.com/zyvera.soap" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              @zyvera.soap
            </a>
            {["Pinterest","TikTok"].map(s => <a key={s} href="#" className="footer-link">{s}</a>)}
          </div>
        </div>
      </footer>
    </div>
  );
}
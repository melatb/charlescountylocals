import { useState, useMemo } from "react";

const businesses = [
  // Restaurants
  { id: 1, name: "Portabello's Italian Grille", category: "Restaurants", city: "Waldorf", phone: "301-645-0440", website: "https://portabellos.com", description: "Family Italian dining with pasta, pizza and seafood.", featured: true },
  { id: 2, name: "The Original Pancake House", category: "Restaurants", city: "Waldorf", phone: "301-932-8070", website: "", description: "Breakfast and brunch spot known for fresh, made-from-scratch pancakes.", featured: false },
  { id: 3, name: "Red Robin Gourmet Burgers", category: "Restaurants", city: "Waldorf", phone: "301-705-2700", website: "https://redrobin.com", description: "Gourmet burgers, bottomless fries and fun for the whole family.", featured: false },
  { id: 4, name: "La Plata Grille", category: "Restaurants", city: "La Plata", phone: "301-934-6561", website: "", description: "Local favorite for lunch and dinner in the heart of La Plata.", featured: false },

  // Home Services
  { id: 5, name: "Southern MD Plumbing", category: "Home Services", city: "Waldorf", phone: "301-870-1234", website: "", description: "Full-service plumbing repairs, installations and emergency service.", featured: true },
  { id: 6, name: "Charles County HVAC", category: "Home Services", city: "La Plata", phone: "301-934-5678", website: "", description: "Heating, cooling, and air quality services for residential and commercial.", featured: false },
  { id: 7, name: "Potomac Landscaping", category: "Home Services", city: "White Plains", phone: "301-645-9012", website: "", description: "Lawn care, landscaping design, and seasonal cleanup services.", featured: false },
  { id: 8, name: "MD Roofing Pros", category: "Home Services", city: "Waldorf", phone: "301-870-3456", website: "", description: "Roof installation, repair and inspection for all home types.", featured: false },

  // Childcare & Education
  { id: 9, name: "Sunshine Learning Center", category: "Childcare & Education", city: "Waldorf", phone: "301-645-1111", website: "", description: "Licensed childcare and early education for ages 6 weeks to 5 years.", featured: true },
  { id: 10, name: "La Plata Tutoring Center", category: "Childcare & Education", city: "La Plata", phone: "301-934-2222", website: "", description: "K-12 tutoring in math, reading, science and test prep.", featured: false },
  { id: 11, name: "Little Stars Daycare", category: "Childcare & Education", city: "Indian Head", phone: "301-743-3333", website: "", description: "Nurturing childcare environment focused on early childhood development.", featured: false },

  // Health & Wellness
  { id: 12, name: "Southern MD Dental Group", category: "Health & Wellness", city: "Waldorf", phone: "301-645-4444", website: "", description: "General, cosmetic and family dentistry accepting new patients.", featured: true },
  { id: 13, name: "Waldorf Urgent Care", category: "Health & Wellness", city: "Waldorf", phone: "301-870-5555", website: "", description: "Walk-in urgent care for non-emergency medical needs, open 7 days.", featured: false },
  { id: 14, name: "Charles County Chiropractic", category: "Health & Wellness", city: "La Plata", phone: "301-934-6666", website: "", description: "Chiropractic care for back pain, neck pain, and injury recovery.", featured: false },
  { id: 15, name: "FitZone Gym", category: "Health & Wellness", city: "Waldorf", phone: "301-645-7777", website: "", description: "Full-service gym with classes, personal training and modern equipment.", featured: false },

  // Retail & Shopping
  { id: 16, name: "Charles County Hardware", category: "Retail & Shopping", city: "La Plata", phone: "301-934-8888", website: "", description: "Local hardware store with tools, supplies and expert advice.", featured: false },
  { id: 17, name: "Southern MD Pet Supply", category: "Retail & Shopping", city: "Waldorf", phone: "301-870-9999", website: "", description: "Pet food, supplies and accessories for dogs, cats and small animals.", featured: true },
  { id: 18, name: "Waldorf Florist", category: "Retail & Shopping", city: "Waldorf", phone: "301-645-0001", website: "", description: "Fresh flowers, arrangements and gifts for every occasion.", featured: false },

  // Auto Services
  { id: 19, name: "La Plata Auto Repair", category: "Auto Services", city: "La Plata", phone: "301-934-1010", website: "", description: "Honest, reliable auto repair and maintenance for all makes and models.", featured: true },
  { id: 20, name: "Waldorf Tire & Auto", category: "Auto Services", city: "Waldorf", phone: "301-870-2020", website: "", description: "Tires, oil changes, brakes and full auto service.", featured: false },
  { id: 21, name: "Southern MD Car Wash", category: "Auto Services", city: "White Plains", phone: "301-645-3030", website: "", description: "Full-service car wash and detailing packages.", featured: false },

  // Legal & Financial
  { id: 22, name: "Charles County Law Office", category: "Legal & Financial", city: "La Plata", phone: "301-934-4040", website: "", description: "Local attorneys handling family law, real estate and estate planning.", featured: false },
  { id: 23, name: "Southern MD Tax Services", category: "Legal & Financial", city: "Waldorf", phone: "301-870-5050", website: "", description: "Personal and business tax preparation and year-round accounting.", featured: true },

  // Hidden Gems
  { id: 24, name: "KA'MOR BEAUTY", category: "Hidden Gems", city: "La Plata", phone: "", website: "", description: "Premium natural hair & skin care boutique redefining beauty through luxury, culture, and community empowerment. Not your average beauty supply.", featured: true, gem: true },
  { id: 25, name: "The Space by LB Innovations", category: "Hidden Gems", city: "Waldorf", phone: "", website: "", description: "An intimate event venue and content creator studio offering full-service event planning and design for small gatherings and brand shoots.", featured: false, gem: true },
  { id: 26, name: "Sodiq Yusuff MMA", category: "Hidden Gems", city: "Waldorf", phone: "301-888-7285", website: "", description: "MMA training facility named after the real UFC fighter. Classes for all levels from beginner to competitive. Located on Rockefeller Court.", featured: false, gem: true },
  { id: 27, name: "Startender Academy", category: "Hidden Gems", city: "Waldorf", phone: "", website: "", description: "Charles County's only bartending school. Learn professional mixology and bar skills in a hands-on setting at the Waldorf Mall.", featured: true, gem: true },
  { id: 28, name: "One Alkaline Life LLC", category: "Hidden Gems", city: "Waldorf", phone: "410-934-0580", website: "", description: "A one-of-a-kind hybrid wellness studio combining mental health therapy, medication management, spa services, massage, facials, and weight loss coaching.", featured: false, gem: true },
  { id: 29, name: "Blackout Investigations & Security", category: "Hidden Gems", city: "Charles County", phone: "", website: "", description: "Local private investigations and security services firm. One of the few independent agencies serving Charles County residents and businesses.", featured: false, gem: true },
  { id: 30, name: "Ready Go Promo LLC", category: "Hidden Gems", city: "White Plains", phone: "301-539-2999", website: "", description: "Branded promotional products and marketing materials for local businesses and events. 'Let Your Brand Do The Talking.'", featured: false, gem: true },
  { id: 31, name: "Mobile Pelvic Floor PT", category: "Hidden Gems", city: "Charles County", phone: "", website: "", description: "Rare specialty mobile physical therapy practice offering in-home visits for pelvic floor therapy, back, neck, and knee pain — no clinic trip needed.", featured: false, gem: true },
  { id: 32, name: "Glory Day's Antiques", category: "Hidden Gems", city: "Newburg", phone: "", website: "", description: "An eclectic antique shop in Newburg with a wide array of unique finds and one-of-a-kind treasures. A must-visit for collectors and curious browsers.", featured: false, gem: true },
  { id: 33, name: "Mr. Bubbles Power Washing", category: "Hidden Gems", city: "Charles County", phone: "", website: "", description: "Minority-owned exterior cleaning service for driveways, decks, siding, and commercial properties across Charles County.", featured: false, gem: true },
];

const categories = ["All", ...Array.from(new Set(businesses.map(b => b.category)))];
const cities = ["All Cities", ...Array.from(new Set(businesses.map(b => b.city)))];

const categoryIcons = {
  "Restaurants": "🍽️",
  "Home Services": "🏠",
  "Childcare & Education": "📚",
  "Health & Wellness": "💊",
  "Retail & Shopping": "🛍️",
  "Auto Services": "🚗",
  "Legal & Financial": "⚖️",
  "Hidden Gems": "💎",
};

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [showSubmit, setShowSubmit] = useState(false);
  const [submitForm, setSubmitForm] = useState({ name: "", category: "", city: "", phone: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const filtered = useMemo(() => {
    return businesses.filter(b => {
      const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.description.toLowerCase().includes(search.toLowerCase()) ||
        b.city.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory === "All" || b.category === selectedCategory;
      const matchCity = selectedCity === "All Cities" || b.city === selectedCity;
      return matchSearch && matchCat && matchCity;
    });
  }, [search, selectedCategory, selectedCity]);

  const featured = filtered.filter(b => b.featured);
  const regular = filtered.filter(b => !b.featured);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => { setShowSubmit(false); setSubmitted(false); setSubmitForm({ name: "", category: "", city: "", phone: "", description: "" }); }, 2500);
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#f7f4ef", minHeight: "100vh", color: "#1a1a1a" }}>

      {/* Header */}
      <div style={{ background: "#1c3a2e", padding: "0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, #2d5a3d22 0%, transparent 60%), radial-gradient(circle at 80% 20%, #c8a84b11 0%, transparent 50%)" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 40px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <div style={{ width: 36, height: 36, background: "#c8a84b", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
                <span style={{ color: "#c8a84b", fontSize: 12, fontFamily: "monospace", letterSpacing: 3, textTransform: "uppercase" }}>Charles County, Maryland</span>
              </div>
              <h1 style={{ color: "#f7f4ef", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 700, margin: "0 0 8px", lineHeight: 1.1, letterSpacing: -1 }}>
                Local Business<br />
                <span style={{ color: "#c8a84b" }}>Directory</span>
              </h1>
              <p style={{ color: "#a8c4b0", margin: 0, fontSize: 15, maxWidth: 420 }}>
                Discover and support the businesses that make Charles County home.
              </p>
            </div>
            <button
              onClick={() => setShowSubmit(true)}
              style={{ background: "#c8a84b", color: "#1c3a2e", border: "none", borderRadius: 8, padding: "12px 22px", fontWeight: 700, fontSize: 14, cursor: "pointer", letterSpacing: 0.5, alignSelf: "flex-end", whiteSpace: "nowrap" }}
            >
              + List Your Business
            </button>
          </div>

          {/* Search */}
          <div style={{ marginTop: 32, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 220, position: "relative" }}>
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search businesses, services..."
                style={{ width: "100%", padding: "13px 14px 13px 40px", borderRadius: 8, border: "none", fontSize: 15, background: "#f7f4ef", color: "#1a1a1a", boxSizing: "border-box", outline: "none" }}
              />
            </div>
            <select
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
              style={{ padding: "13px 16px", borderRadius: 8, border: "none", fontSize: 14, background: "#f7f4ef", color: "#1a1a1a", cursor: "pointer", outline: "none" }}
            >
              {cities.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e8e2d9", overflowX: "auto" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", gap: 8, padding: "12px 24px" }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "8px 16px", borderRadius: 100, border: "2px solid", whiteSpace: "nowrap", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s",
                background: selectedCategory === cat ? "#1c3a2e" : "transparent",
                color: selectedCategory === cat ? "#f7f4ef" : "#4a5568",
                borderColor: selectedCategory === cat ? "#1c3a2e" : "#e2d9cc",
              }}
            >
              {cat !== "All" && categoryIcons[cat] ? `${categoryIcons[cat]} ` : ""}{cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>

        {/* Results count */}
        <div style={{ marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: 0, color: "#6b7280", fontSize: 14 }}>
            <strong style={{ color: "#1a1a1a" }}>{filtered.length}</strong> {filtered.length === 1 ? "business" : "businesses"} found
            {selectedCategory !== "All" && <span> in <strong>{selectedCategory}</strong></span>}
            {selectedCity !== "All Cities" && <span> · <strong>{selectedCity}</strong></span>}
          </p>
          {(search || selectedCategory !== "All" || selectedCity !== "All Cities") && (
            <button onClick={() => { setSearch(""); setSelectedCategory("All"); setSelectedCity("All Cities"); }}
              style={{ background: "none", border: "none", color: "#c8a84b", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>
              Clear filters
            </button>
          )}
        </div>

        {/* Featured */}
        {featured.length > 0 && (
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#c8a84b", letterSpacing: 1, textTransform: "uppercase", fontFamily: "monospace" }}>⭐ Featured</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {featured.map(b => <BusinessCard key={b.id} business={b} featured />)}
            </div>
          </div>
        )}

        {/* Regular */}
        {regular.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {regular.map(b => <BusinessCard key={b.id} business={b} />)}
          </div>
        )}

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "#9ca3af" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 18, fontWeight: 600, color: "#4b5563" }}>No businesses found</p>
            <p style={{ fontSize: 14 }}>Try adjusting your search or filters</p>
          </div>
        )}

        {/* CTA */}
        <div style={{ marginTop: 56, background: "#1c3a2e", borderRadius: 16, padding: "40px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 70% 50%, #c8a84b11 0%, transparent 60%)" }} />
          <div style={{ position: "relative" }}>
            <p style={{ color: "#c8a84b", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 8 }}>Own a local business?</p>
            <h2 style={{ color: "#f7f4ef", fontSize: 26, margin: "0 0 12px", fontWeight: 700 }}>Get listed for free</h2>
            <p style={{ color: "#a8c4b0", marginBottom: 24, fontSize: 15, maxWidth: 400, margin: "0 auto 24px" }}>Join Charles County's local business community and get discovered by your neighbors.</p>
            <button
              onClick={() => setShowSubmit(true)}
              style={{ background: "#c8a84b", color: "#1c3a2e", border: "none", borderRadius: 8, padding: "14px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}
            >
              Submit Your Business →
            </button>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmit && (
        <div style={{ position: "fixed", inset: 0, background: "#00000077", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 24 }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 32, maxWidth: 480, width: "100%", position: "relative" }}>
            <button onClick={() => setShowSubmit(false)} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#9ca3af" }}>✕</button>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <h3 style={{ fontSize: 20, marginBottom: 8 }}>Thanks! We'll be in touch.</h3>
                <p style={{ color: "#6b7280", fontSize: 14 }}>Your listing will be reviewed and added shortly.</p>
              </div>
            ) : (
              <>
                <h2 style={{ margin: "0 0 4px", fontSize: 22 }}>List Your Business</h2>
                <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 24 }}>Free for all Charles County businesses.</p>
                {[
                  { label: "Business Name *", key: "name", placeholder: "e.g. Joe's Plumbing" },
                  { label: "City *", key: "city", placeholder: "e.g. Waldorf, La Plata, Indian Head" },
                  { label: "Phone Number", key: "phone", placeholder: "301-000-0000" },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>{f.label}</label>
                    <input
                      value={submitForm[f.key]}
                      onChange={e => setSubmitForm(p => ({ ...p, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1.5px solid #e5e7eb", fontSize: 14, boxSizing: "border-box", outline: "none" }}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Category *</label>
                  <select
                    value={submitForm.category}
                    onChange={e => setSubmitForm(p => ({ ...p, category: e.target.value }))}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1.5px solid #e5e7eb", fontSize: 14, boxSizing: "border-box", outline: "none" }}
                  >
                    <option value="">Select a category</option>
                    {categories.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Short Description</label>
                  <textarea
                    value={submitForm.description}
                    onChange={e => setSubmitForm(p => ({ ...p, description: e.target.value }))}
                    placeholder="What does your business do? (1-2 sentences)"
                    rows={3}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1.5px solid #e5e7eb", fontSize: 14, boxSizing: "border-box", resize: "vertical", outline: "none" }}
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={!submitForm.name || !submitForm.city || !submitForm.category}
                  style={{ width: "100%", background: submitForm.name && submitForm.city && submitForm.category ? "#1c3a2e" : "#e5e7eb", color: submitForm.name && submitForm.city && submitForm.category ? "#f7f4ef" : "#9ca3af", border: "none", borderRadius: 8, padding: "14px", fontWeight: 700, fontSize: 15, cursor: submitForm.name && submitForm.city && submitForm.category ? "pointer" : "not-allowed" }}
                >
                  Submit for Review
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ background: "#1c3a2e", padding: "24px", textAlign: "center", marginTop: 40 }}>
        <p style={{ color: "#a8c4b0", margin: 0, fontSize: 13 }}>© 2026 Charles County Local Business Directory · La Plata, Maryland</p>
      </div>
    </div>
  );
}

function BusinessCard({ business, featured }) {
  const isGem = business.gem;
  const borderColor = isGem ? "#7c3aed" : featured ? "#c8a84b" : "#e8e2d9";
  const shadowColor = isGem ? "0 4px 20px #7c3aed22" : featured ? "0 4px 20px #c8a84b22" : "0 1px 6px #0000000a";
  const badgeBg = isGem ? "#7c3aed" : "#c8a84b";
  const badgeColor = isGem ? "#fff" : "#1c3a2e";
  const badgeText = isGem ? "💎 HIDDEN GEM" : "FEATURED";

  return (
    <div
      style={{
        background: isGem ? "#faf7ff" : "#fff", borderRadius: 12, padding: "20px", cursor: "pointer",
        border: `2px solid ${borderColor}`,
        boxShadow: shadowColor,
        transition: "transform 0.15s, box-shadow 0.15s",
        position: "relative", overflow: "hidden",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px #00000018"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = shadowColor; }}
    >
      {(isGem || featured) && (
        <div style={{ position: "absolute", top: 12, right: 12, background: badgeBg, color: badgeColor, fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 100, letterSpacing: 1 }}>{badgeText}</div>
      )}
      {isGem && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #7c3aed, #a78bfa, #7c3aed)" }} />}
      <div style={{ fontSize: 28, marginBottom: 10 }}>{categoryIcons[business.category] || "🏢"}</div>
      <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 700, paddingRight: (isGem || featured) ? 90 : 0 }}>{business.name}</h3>
      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        <span style={{ fontSize: 12, color: isGem ? "#7c3aed" : "#6b7280", background: isGem ? "#f3eeff" : "#f3f4f6", padding: "3px 8px", borderRadius: 100, fontWeight: isGem ? 600 : 400 }}>{business.category}</span>
        <span style={{ fontSize: 12, color: "#6b7280", background: "#f3f4f6", padding: "3px 8px", borderRadius: 100 }}>📍 {business.city}</span>
      </div>
      <p style={{ color: "#4b5563", fontSize: 13, margin: "0 0 14px", lineHeight: 1.5 }}>{business.description}</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {business.phone && (
          <a href={`tel:${business.phone}`} onClick={e => e.stopPropagation()}
            style={{ fontSize: 13, color: isGem ? "#7c3aed" : "#1c3a2e", fontWeight: 600, textDecoration: "none", background: isGem ? "#f3eeff" : "#f0f5f2", padding: "6px 12px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 4 }}>
            📞 {business.phone}
          </a>
        )}
        {business.website && (
          <a href={business.website} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
            style={{ fontSize: 13, color: "#c8a84b", fontWeight: 600, textDecoration: "none", background: "#fdf8ee", padding: "6px 12px", borderRadius: 6 }}>
            🌐 Website
          </a>
        )}
      </div>
    </div>
  );
}

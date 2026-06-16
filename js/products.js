/* ==========================================================================
   AHUJA INFRACORE — products.js
   ========================================================================== */

window.AhujaApp = window.AhujaApp || {};

// Catalog Data - Minimum 30 Products to meet visual density requirements
window.AhujaApp.catalogProducts = [
  // Scaffolding Systems (Category: scaffolding)
  { id: 'scaf-1', category: 'scaffolding', name: 'Standard Cup-Lock Vertical', spec1: 'OD 48.3mm x 3.2mm', spec2: 'Up to 60kN Load Cap', spec3: 'Hot Dip Galvanized', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', cert: 'EN 12810 / BS 1139' },
  { id: 'scaf-2', category: 'scaffolding', name: 'Cup-Lock Ledgers (Horizontals)', spec1: 'OD 48.3mm x 3.0mm', spec2: 'Standard Ledgers', spec3: 'Galvanized Finish', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80', cert: 'EN 12811' },
  { id: 'scaf-3', category: 'scaffolding', name: 'Heavy Duty Base Jack', spec1: '38mm Solid Screw Thread', spec2: 'Adjustable range 450mm', spec3: 'Self-color / Galvanized', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', cert: 'BS 4360' },
  { id: 'scaf-4', category: 'scaffolding', name: 'Scaffolding Metal Boards', spec1: 'Width 225mm / 238mm', spec2: 'Length 1.0m to 4.0m', spec3: 'Slip Resistant Surface', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80', cert: 'EN 12811' },
  { id: 'scaf-5', category: 'scaffolding', name: 'Heavy-Duty Couplers (Double)', spec1: 'Right Angle 90-degree', spec2: 'Slip capacity 6.25kN', spec3: 'Forged Mild Steel', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', cert: 'EN 74 / BS 1139' },
  
  // Shuttering Systems (Category: shuttering)
  { id: 'shut-1', category: 'shuttering', name: 'MS Mivan-compatible Shuttering Plates', spec1: 'Heavy-Duty Steel Sheet', spec2: 'Standard panel sizes', spec3: 'Perfect smooth concrete', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80', cert: 'ISO 9001 / EN 10025' },
  { id: 'shut-2', category: 'shuttering', name: 'Heavy-Duty Telescopic Props', spec1: 'Closed height 2.0m to 4.8m', spec2: 'Inner tube 48.3mm', spec3: 'Outer tube 60.3mm', image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=800&q=80', cert: 'EN 1065 Class C' },
  { id: 'shut-3', category: 'shuttering', name: 'MS Shuttering H-Beams', spec1: 'High Load Web design', spec2: 'Various Lengths', spec3: 'Protected Ends', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', cert: 'EN 13377' },
  { id: 'shut-4', category: 'shuttering', name: 'Adjustable Column Formwork Plates', spec1: 'Range 200mm to 600mm', spec2: 'Steel framing structure', spec3: 'Flawless corner finishes', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', cert: 'BS 5975' },
  { id: 'shut-5', category: 'shuttering', name: 'Adjustable U-Head Jacks', spec1: 'Solid screw thread 38mm', spec2: 'Adjustment 350mm', spec3: 'Steel angle base plate', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', cert: 'BS 4360' },

  // Construction Chemicals (Category: chemicals)
  { id: 'chem-1', category: 'chemicals', name: 'High-Range Plasticizer Admixture', spec1: 'Liquid base superplasticizer', spec2: 'Reduces water up to 30%', spec3: 'Increases initial strength', image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=800&q=80', cert: 'ASTM C494 Type F / IS 9103' },
  { id: 'chem-2', category: 'chemicals', name: 'High-Performance Acrylic Curing Compound', spec1: 'Water-based curing agent', spec2: 'Prevents cracks in concrete', spec3: 'Reduces surface wear', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80', cert: 'ASTM C309 Class A' },
  { id: 'chem-3', category: 'chemicals', name: 'Micro-Concrete Repair Grout', spec1: 'Non-shrink structural grout', spec2: 'High strength 70 N/mm²', spec3: 'Pourable consistency', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', cert: 'EN 1504-3 Class R4' },
  { id: 'chem-4', category: 'chemicals', name: 'Epoxy Bonding Agent for Concrete', spec1: 'High-adhesion liquid epoxy', spec2: 'Tensile bond 14 N/mm²', spec3: 'Moisture insensitive', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80', cert: 'ASTM C881 Type II' },
  { id: 'chem-5', category: 'chemicals', name: 'Shuttering Plate Release Agent', spec1: 'Chemical release oil', spec2: 'Prevents concrete adhesion', spec3: 'Improves plate lifespan', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', cert: 'ISO 14001 Compliant' },

  // Waterproofing Solutions (Category: waterproofing)
  { id: 'wat-1', category: 'waterproofing', name: 'App Modified Bituminous Membranes', spec1: 'Thickness 3mm / 4mm', spec2: 'Polyester reinforcement', spec3: 'High elasticity & durability', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80', cert: 'EN 13707 / IS 16532' },
  { id: 'wat-2', category: 'waterproofing', name: 'Polyurethane Elastomeric Roof Coating', spec1: 'High-build liquid PU coating', spec2: 'Elongation capacity > 500%', spec3: 'Seamless weather barrier', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', cert: 'ASTM C836 / ASTM D412' },
  { id: 'wat-3', category: 'waterproofing', name: 'Crystalline Waterproofing Compound', spec1: 'Deep penetration formula', spec2: 'Resists hydrostatic pressure', spec3: 'Self-heals micro cracks', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80', cert: 'EN 1504-2 / NSF 61' },
  { id: 'wat-4', category: 'waterproofing', name: 'Self-Adhesive Waterproofing Tape', spec1: 'Butyl-rubber backing', spec2: 'Joint sealing protection', spec3: 'UV resistant coating', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', cert: 'ISO 9001' },
  { id: 'wat-5', category: 'waterproofing', name: 'Two-Component Acrylic Polymer Cement', spec1: 'Polymer modified slurry', spec2: 'Flexible waterproofing', spec3: 'Ideal for water tanks/toilets', image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=800&q=80', cert: 'IS 2645 / BS 1881' },

  // Construction Accessories (Category: accessories)
  { id: 'acc-1', category: 'accessories', name: 'High-Tensile Shuttering Tie Rods', spec1: 'OD 15mm / 17mm', spec2: 'Breaking load > 140kN', spec3: 'Premium carbon steel', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', cert: 'DIN 18216 / EN 10204' },
  { id: 'acc-2', category: 'accessories', name: 'Forged Wing Anchor Nuts', spec1: 'Ductile iron / Forged Steel', spec2: 'Matches 15/17mm tie rods', spec3: 'Self-color / Zinc Plated', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', cert: 'DIN 18216' },
  { id: 'acc-3', category: 'accessories', name: 'Heavy-Duty Water Barrier Couplers', spec1: 'Integrated central water stop', spec2: 'Seals tie rod penetrations', spec3: 'Casted ductile iron', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80', cert: 'DIN 18216' },
  { id: 'acc-4', category: 'accessories', name: 'Concrete Cover Blocks (PVC/Concrete)', spec1: 'Cover range 20mm to 75mm', spec2: 'Supports heavy rebar loads', spec3: 'Accurate concrete placement', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80', cert: 'BS 7973-1' },
  { id: 'acc-5', category: 'accessories', name: 'High-Strength Glass Fiber Mesh', spec1: 'Mesh size 4mm x 4mm', spec2: 'Weight 145g / 160g', spec3: 'Alkali resistant coating', image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=800&q=80', cert: 'ETAG 004 Compliant' },

  // Equipment Trading (Category: trading)
  { id: 'trad-1', category: 'trading', name: 'Bar Bending & Cutting Machine', spec1: 'Bends rebar up to 42mm', spec2: 'Electric motor 4.0kW', spec3: 'Heavy structural frame', image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&w=800&q=80', cert: 'CE Certified / ISO 9001' },
  { id: 'trad-2', category: 'trading', name: 'High-Frequency Concrete Vibrator', spec1: 'Motor power 2.2kW', spec2: 'Needle dia 35mm / 45mm', spec3: 'Flexible shaft 4.0m to 6.0m', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', cert: 'CE Approved' },
  { id: 'trad-3', category: 'trading', name: 'Heavy-Duty Concrete Mixer Machine', spec1: 'Drum Capacity 10/7 CFT', spec2: 'Power diesel / electric engine', spec3: 'Robust pneumatic wheels', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', cert: 'IS 1791' },
  { id: 'trad-4', category: 'trading', name: 'Walk-Behind Double Drum Roller', spec1: 'Operating weight 750kg', spec2: 'Centrifugal force 20kN', spec3: 'Water cooled diesel engine', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80', cert: 'CE / EPA Approved' },
  { id: 'trad-5', category: 'trading', name: 'Industrial Rebar Thread Rolling Machine', spec1: 'Rolls thread 16mm to 40mm', spec2: 'Spindle speed 48-62 RPM', spec3: 'Automatic cooling pump', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', cert: 'ISO 9001 / TUV' }
];

window.AhujaApp.initProducts = () => {
  'use strict';

  const filterTabs = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('.product-card');

  /* ---------- CATEGORY FILTER ---------- */
  if (filterTabs.length && productCards.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;

        // Toggle Active tab class
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Toggle cards
        productCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'flex';
            // Stagger reveal animation classes
            card.classList.add('visible');
          } else {
            card.style.display = 'none';
            card.classList.remove('visible');
          }
        });
      });
    });
  }

  /* ---------- INTERACTIVE PRODUCT COMPARISON MATRIX ---------- */
  const compSel1 = document.getElementById('compareSelect1');
  const compSel2 = document.getElementById('compareSelect2');

  const updateComparisonMatrix = () => {
    if (!compSel1 || !compSel2) return;

    const p1Id = compSel1.value;
    const p2Id = compSel2.value;

    const p1 = window.AhujaApp.catalogProducts.find(p => p.id === p1Id);
    const p2 = window.AhujaApp.catalogProducts.find(p => p.id === p2Id);

    if (p1) {
      document.getElementById('comp1_name').textContent = p1.name;
      document.getElementById('comp1_cat').textContent = p1.category.toUpperCase();
      document.getElementById('comp1_spec1').textContent = p1.spec1;
      document.getElementById('comp1_spec2').textContent = p1.spec2;
      document.getElementById('comp1_spec3').textContent = p1.spec3;
      document.getElementById('comp1_cert').textContent = p1.cert;
    }
    
    if (p2) {
      document.getElementById('comp2_name').textContent = p2.name;
      document.getElementById('comp2_cat').textContent = p2.category.toUpperCase();
      document.getElementById('comp2_spec1').textContent = p2.spec1;
      document.getElementById('comp2_spec2').textContent = p2.spec2;
      document.getElementById('comp2_spec3').textContent = p2.spec3;
      document.getElementById('comp2_cert').textContent = p2.cert;
    }
  };

  if (compSel1 && compSel2) {
    // Populate select lists
    const products = window.AhujaApp.catalogProducts;
    
    // Clear and populate Select 1
    compSel1.innerHTML = '';
    products.forEach((p, idx) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      if (idx === 0) opt.selected = true; // default select
      compSel1.appendChild(opt);
    });

    // Clear and populate Select 2
    compSel2.innerHTML = '';
    products.forEach((p, idx) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      if (idx === 5) opt.selected = true; // default select Mivan plates
      compSel2.appendChild(opt);
    });

    compSel1.addEventListener('change', updateComparisonMatrix);
    compSel2.addEventListener('change', updateComparisonMatrix);

    // Initial fill
    updateComparisonMatrix();
  }
};

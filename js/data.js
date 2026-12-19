/* FL Home & Hardware – mockup placeholder data (all prices JMD, GCT included) */
window.FL = window.FL || {};

FL.categories = [
  { id: 'building',  name: 'Building supplies',  icon: 'building',   blurb: 'Lumber, screws, aggregates, insulation & roofing',
    subs: [['lumber','Lumber'],['screws','Screws & fasteners'],['aggregates','Aggregates'],['insulation','Insulation'],['roofing','Roofing'],['paint','Paint & finishing']] },
  { id: 'tools',     name: 'Tools · Rent or Buy', icon: 'toolbox',   blurb: 'Every tool can be rented by the day or bought',
    subs: [['power','Power tools'],['hand','Hand tools'],['access','Access & carrying'],['site','Site equipment'],['cleaning','Pressure washers']] },
  { id: 'household', name: 'Household supplies', icon: 'household',  blurb: 'Electronics, cleaning supplies & appliances',
    subs: [['electronics','Electronics'],['cleaning','Cleaning supplies'],['appliances','Appliances'],['home','Home & auto']] },
  { id: 'hotelier',  name: 'Hotelier supplies',  icon: 'hotel',      blurb: 'Linens, amenities, housekeeping & guest-room essentials',
    subs: [['linens','Linens & bedding'],['amenities','Guest amenities'],['housekeeping','Housekeeping'],['guestroom','Guest-room essentials'],['fnb','Food & beverage'],['outdoor','Pool & outdoor']] },
];

/* pos = object-position for the photo crop */
FL.products = [
  { id:'p-drill',  cat:'building', name:'12V Cordless Drill Driver Kit', brand:'FL Pro', price:9800, was:11500, img:'drill', stock:14, sku:'BLD-1001',
    desc:'Lightweight cordless drill driver with 2-speed gearbox, keyless chuck and LED work light. Includes battery, charger and 10-piece bit set.',
    specs:[['Voltage','12 V Li-ion'],['Chuck','10 mm keyless'],['Torque','30 Nm'],['In the box','Drill, battery, charger, bits']], badge:'Sale' },
  { id:'p-hammer', cat:'building', name:'Claw Hammer 16 oz', brand:'FL Pro', price:1850, img:'hammer', stock:42, sku:'BLD-1002',
    desc:'Forged steel head with a hardwood handle. Balanced for framing, general carpentry and pulling nails.',
    specs:[['Weight','16 oz (450 g)'],['Handle','Hardwood'],['Head','Forged steel']] },
  { id:'p-roller', cat:'building', name:'Paint Roller & Tray Set', brand:'ColorMax', price:2400, img:'roller', stock:23, sku:'BLD-1003',
    desc:'9-inch roller frame, two covers and a deep tray. Smooth coverage on walls and ceilings.',
    specs:[['Roller','9 in (230 mm)'],['Covers','2 included'],['Surface','Walls & ceilings']] },
  { id:'p-paint',  cat:'building', name:'Interior Emulsion Paint 4 L – White', brand:'ColorMax', price:6900, img:'paint', stock:31, sku:'BLD-1004',
    desc:'Washable matte interior paint. One-coat coverage on primed surfaces. Tinting available in store.',
    specs:[['Size','4 L'],['Finish','Matte'],['Coverage','Approx. 40 m²']] },
  { id:'p-plywood',cat:'building', name:'Plywood Sheet 4×8 ft – ½ in', brand:'Island Timber', price:7500, img:'plywood', stock:3, sku:'BLD-1005',
    desc:'Construction-grade plywood, 1220 × 2440 mm. Ideal for sheathing, cabinets and temporary works. Large item – delivery fee applies.',
    specs:[['Size','1220 × 2440 mm'],['Thickness','12 mm'],['Grade','Construction']], large:true },
  { id:'p-grinder',cat:'building', name:'Angle Grinder 4½ in (850 W)', brand:'DeWalt', price:11500, img:'grinder', stock:9, sku:'BLD-1006',
    desc:'Compact 850 W grinder for cutting and grinding metal, tile and masonry. Includes side handle and guard.',
    specs:[['Power','850 W'],['Disc','115 mm (4½ in)'],['Speed','11,000 rpm']] },
  { id:'p-hdrill', cat:'building', name:'Corded Hammer Drill 600 W', brand:'FL Pro', price:14900, img:'hdrill', stock:6, sku:'BLD-1007',
    desc:'Corded hammer drill with variable speed and reverse. Tackles concrete block and steel. Includes 3 masonry bits.',
    specs:[['Power','600 W'],['Chuck','13 mm'],['Modes','Drill / Hammer']] },
  { id:'p-ladder', cat:'building', name:'Aluminium Extension Ladder 16 ft', brand:'ClimbSafe', price:28500, img:'ladder', stock:4, sku:'BLD-1008',
    desc:'Two-section extension ladder with non-slip feet and rope pulley. Rated 150 kg. Large item – delivery fee applies.',
    specs:[['Closed','2.7 m'],['Extended','4.9 m'],['Rating','150 kg']], large:true },
  { id:'p-barrow', cat:'building', name:'Steel Wheelbarrow 90 L', brand:'FL Pro', price:12900, img:'wheelbarrow', stock:0, sku:'BLD-1009',
    desc:'Heavy-duty steel tray and pneumatic tyre. Built for concrete, soil and block work.',
    specs:[['Capacity','90 L'],['Tyre','Pneumatic 16 in'],['Frame','Tubular steel']], large:true },
  { id:'e-tv65',   cat:'electronics', name:'Samsung 65" 4K Smart TV', brand:'Samsung', price:189000, was:214000, img:'tv3', stock:5, sku:'ELC-2001',
    desc:'Ultra HD smart TV with HDR, built-in streaming apps and three HDMI ports. Wall-mount bracket available at the counter.',
    specs:[['Screen','65 in 4K UHD'],['Smart','Yes – apps built in'],['Ports','3 × HDMI, 2 × USB']], badge:'Sale', opts:['Stand','Wall-mount kit (+J$4,500)'] },
  { id:'e-tv40',   cat:'electronics', name:'Samsung 40" LED TV', brand:'Samsung', price:62500, img:'tv2', stock:8, sku:'ELC-2002',
    desc:'Full HD LED TV for bedrooms and kitchens. Two HDMI ports and USB media playback.',
    specs:[['Screen','40 in Full HD'],['Ports','2 × HDMI, 1 × USB'],['Warranty','12 months']] },
  { id:'e-bulb',   cat:'electronics', name:'LED Bulb 9 W – 4-Pack', brand:'BrightHome', price:1950, img:'bulb', stock:120, sku:'ELC-2003',
    desc:'Warm white E27 LED bulbs. Replaces 60 W incandescent and lasts up to 15,000 hours.',
    specs:[['Power','9 W (60 W eq.)'],['Base','E27'],['Colour','Warm white 2700K']] },
  { id:'a-fridge', cat:'appliances', name:'Top-Freezer Refrigerator 14 cu ft', brand:'Frigidaire', price:99500, img:'fridge1', stock:7, sku:'APP-3001', pos:'50% 20%',
    desc:'Stainless-look top-freezer fridge with adjustable shelves and crisper drawers. Energy-saving compressor. Large item – delivery fee applies.',
    specs:[['Capacity','14 cu ft'],['Type','Top freezer'],['Warranty','24 months']], large:true },
  { id:'a-washer', cat:'appliances', name:'Front-Load Washing Machine 7 kg', brand:'Samsung', price:84000, was:92000, img:'washer2', stock:2, sku:'APP-3002',
    desc:'Front-loading washer with 12 wash programs and quick 15-minute cycle. Large item – delivery fee applies.',
    specs:[['Capacity','7 kg'],['Spin','1200 rpm'],['Programs','12']], large:true, badge:'Sale' },
  { id:'a-micro',  cat:'appliances', name:'Microwave Oven 23 L', brand:'Samsung', price:18900, img:'micro2', stock:16, sku:'APP-3003',
    desc:'Countertop microwave with grill function and ceramic enamel interior.',
    specs:[['Capacity','23 L'],['Power','800 W'],['Grill','Yes']] },
  { id:'h-fan',    cat:'household', name:'Oscillating Table Fan 16"', brand:'CoolBreeze', price:5900, img:'fan', stock:27, sku:'HSE-4001', pos:'50% 35%',
    desc:'Three speeds, tilt adjustment and wide oscillation. Quiet motor for bedrooms and offices.',
    specs:[['Size','16 in'],['Speeds','3'],['Power','45 W']] },
  { id:'h-kettle', cat:'household', name:'Electric Kettle 1.7 L', brand:'Philips', price:4500, img:'kettle2', stock:35, sku:'HSE-4002',
    desc:'Cordless kettle with auto shut-off and boil-dry protection.',
    specs:[['Capacity','1.7 L'],['Power','2200 W'],['Safety','Auto shut-off']] },
  { id:'h-rice',   cat:'household', name:'Digital Rice Cooker 1.8 L', brand:'Panasonic', price:8900, img:'rice', stock:12, sku:'HSE-4003',
    desc:'Fuzzy-logic rice cooker with keep-warm and steam functions.',
    specs:[['Capacity','1.8 L (10 cups)'],['Functions','Cook, steam, warm'],['Power','700 W']] },
  { id:'h-lock',   cat:'household', name:'Heavy-Duty Brass Padlock + Chain', brand:'SecureLine', price:2950, img:'padlock', stock:48, sku:'HSE-4004',
    desc:'Solid brass padlock with 1.5 m hardened chain. Keeps gates, sheds and bikes secure.',
    specs:[['Chain','1.5 m'],['Body','Solid brass'],['Keys','3 included']] },
  { id:'c-pump',   cat:'car', name:'Portable Tyre Inflator (rechargeable)', brand:'Xiaomi', price:9500, img:'inflator', stock:18, sku:'CAR-5001',
    desc:'Compact cordless air pump with digital pressure gauge and auto stop. Inflates car, bike and ball tyres.',
    specs:[['Max pressure','150 PSI'],['Battery','2000 mAh'],['Display','Digital']], pos:'50% 45%' },
  { id:'c-vac',    cat:'car', name:'Handheld Car Vacuum 12V', brand:'Fujitek', price:6800, img:'vac2', stock:21, sku:'CAR-5002',
    desc:'Cyclone handheld vacuum that plugs into the car lighter socket. Crevice tool and brush included.',
    specs:[['Power source','12 V car socket'],['Cable','4.5 m'],['Filter','Washable']] },
  { id:'c-vac2',   cat:'car', name:'Cordless Handheld Vacuum', brand:'Dyson-style', price:14500, img:'vac', stock:4, sku:'CAR-5003',
    desc:'Rechargeable stick-and-hand vacuum for car interiors and stairs. Up to 20 min runtime.',
    specs:[['Runtime','20 min'],['Charge time','4 hr'],['Bin','0.5 L']] },
];

/* Tools for rent – day rate, deposit, late fee/day  (deposit + late fee = NOT in V1) */
FL.rentals = [
  { id:'r-pw',   name:'Pressure Washer 2000 PSI',   img:'pwasher1', rate:4500, deposit:15000, late:2250, tag:'Cleaning',  fuel:'Electric',
    desc:'Strip algae, dirt and old paint from driveways, walls and fences. Includes 8 m hose and two nozzles.' },
  { id:'r-mix',  name:'Concrete Mixer 140 L',       img:'mixer',    rate:6500, deposit:25000, late:3250, tag:'Concrete', fuel:'Electric',
    desc:'Drum mixer for slabs, footings and block work. Collection needs a vehicle with a tailgate.' },
  { id:'r-rh',   name:'Rotary Hammer Drill',        img:'hdrill',   rate:5500, deposit:20000, late:2750, tag:'Drilling', fuel:'Corded',
    desc:'SDS-style hammer drill for concrete and masonry. Bits sold separately at the counter.' },
  { id:'r-ang',  name:'Angle Grinder 4½ in',        img:'grinder',  rate:2500, deposit:8000,  late:1250, tag:'Cutting',  fuel:'Corded',
    desc:'Cut and grind steel, tile and masonry. Discs and safety glasses available to buy.' },
  { id:'r-lad',  name:'Extension Ladder 24 ft',     img:'ladder',   rate:2000, deposit:10000, late:1000, tag:'Access',   fuel:'Manual',
    desc:'Heavy-duty two-section ladder for roofs, gutters and painting.' },
  { id:'r-pw2',  name:'Compact Pressure Washer',    img:'pwasher2', rate:3200, deposit:10000, late:1600, tag:'Cleaning', fuel:'Electric',
    desc:'Light-duty washer ideal for cars, patios and outdoor furniture.' },
  { id:'r-gen',  name:'Portable Generator 6.5 kW',  img:'generator',rate:9000, deposit:35000, late:4500, tag:'Power',    fuel:'Petrol',
    desc:'Backup power for events, worksites and outages. Fuel not included.' },
];

/* Import-permit items – information + quote request only (no checkout) */
FL.permits = [
  { id:'x-ac',   name:'Window / Split Air Conditioner', img:'ac',        est:'From J$78,000', lead:'3–4 weeks', permit:'Import permit required',
    desc:'Energy-efficient AC units in 9,000–24,000 BTU. Refrigerant-charged equipment can be licence-controlled, so we confirm the current rule with the Trade Board before we order.' },
  { id:'x-solar',name:'Solar Panel Kit',                img:'solar',     est:'From J$95,000', lead:'4–6 weeks', permit:'Import permit required',
    desc:'Foldable and rooftop panel kits with controllers and batteries. Batteries and inverters can need an import permit, which we check with the Trade Board.' },
  { id:'x-gen',  name:'Standby Generator 8 kW',         img:'generator', est:'From J$185,000',lead:'3–5 weeks', permit:'Import permit required',
    desc:'Permanent standby power for homes and small businesses. Engines and fuel systems can need a permit, which we check before ordering.' },
  { id:'x-fridge',name:'Side-by-Side Commercial Fridge',img:'fridge2',   est:'From J$240,000',lead:'4–6 weeks', permit:'Import permit may apply',
    desc:'Large-capacity refrigeration for shops and restaurants, shipped with FL Logistic from the southeastern US.' },
];

FL.zones = [
  { id:'pickup', name:'Store pickup (Negril)',      fee:0,    eta:'Ready in ~2 hours',   note:'Free – collect at the counter' },
  { id:'neg',    name:'Negril & Green Island',      fee:1000, eta:'Same day',            note:'' },
  { id:'wes',    name:'Westmoreland · Hanover',     fee:2500, eta:'Same / next day',     note:'' },
  { id:'stj',    name:'St James · St Elizabeth',    fee:3500, eta:'1–2 days',            note:'' },
  { id:'far',    name:'Other parishes (incl. Kingston)', fee:6500, eta:'3–5 days',       note:'Quoted at checkout' },
];
FL.largeSurcharge = 3000;      // per large item (delivery only)


/* ---- departments, Rent-or-Buy links and the extended catalogue ---- */
(function () {
  const map = {
    'p-drill':['tools','power'],'p-hammer':['tools','hand'],'p-grinder':['tools','power'],'p-hdrill':['tools','power'],'p-ladder':['tools','access'],'p-barrow':['tools','access'],
    'p-roller':['building','paint'],'p-paint':['building','paint'],'p-plywood':['building','lumber'],
    'e-tv65':['household','electronics'],'e-tv40':['household','electronics'],'e-bulb':['household','electronics'],
    'a-fridge':['household','appliances'],'a-washer':['household','appliances'],'a-micro':['household','appliances'],
    'h-fan':['household','home'],'h-kettle':['household','home'],'h-rice':['household','home'],'h-lock':['household','home'],
    'c-pump':['household','home'],'c-vac':['household','home'],'c-vac2':['household','home'],
  };
  FL.products.forEach(p => { const m = map[p.id]; if (m) { p.cat = m[0]; p.sub = m[1]; } });
  const rentLink = { 'p-drill':'r-dr','p-hammer':'r-hand','p-grinder':'r-ang','p-hdrill':'r-rh','p-ladder':'r-lad','p-barrow':'r-barrow' };
  Object.keys(rentLink).forEach(k => { FL.products.find(p => p.id === k).rent = rentLink[k]; });
  const P = (id, cat, sub, name, brand, price, img, sku, desc, specs, o) => Object.assign({ id, cat, sub, name, brand, price, img, stock: 12, sku, desc, specs }, o || {});
  FL.products.push(
    P('b-lumber1','building','lumber','Treated Lumber 2×4×8 ft','Island Timber',1450,'lumber','BLD-2001','Pressure-treated pine for framing, fences and decking. Straight, dry and graded for construction.',[['Size','2 × 4 in × 8 ft'],['Treatment','Pressure treated'],['Use','Framing & fencing']],{stock:240,bulk:true,large:true}),
    P('b-lumber2','building','lumber','Treated Lumber 2×6×12 ft','Island Timber',2950,'lumber','BLD-2002','Heavy-section treated pine for joists, rafters and beams.',[['Size','2 × 6 in × 12 ft'],['Treatment','Pressure treated'],['Use','Joists & rafters']],{stock:120,bulk:true,large:true}),
    P('b-screw1','building','screws','Deck Screws #8 × 2½ in – 100 pc','FL Pro',1650,'screws','BLD-2101','Coated exterior screws with a self-countersinking head. For decks, fences and timber framing.',[['Pack','100 pieces'],['Size','#8 × 2½ in'],['Drive','Star (T25)']],{stock:300,bulk:true}),
    P('b-screw2','building','screws','Drywall Screws 1¼ in – 500 pc','FL Pro',2400,'screws2','BLD-2102','Fine-thread phosphate screws for fixing plasterboard to timber or light steel.',[['Pack','500 pieces'],['Size','1¼ in'],['Drive','Phillips']],{stock:180,bulk:true}),
    P('b-sand','building','aggregates','River Sand – per cubic yard','Island Aggregates',9500,'sand','BLD-2201','Washed river sand for blocks, plaster and concrete mixes. Delivered by tipper truck.',[['Unit','1 cubic yard'],['Use','Block work, plaster, mixes'],['Delivery','By tipper truck']],{stock:60,large:true,bulk:true}),
    P('b-stone','building','aggregates','Crushed Stone ¾ in – per cubic yard','Island Aggregates',11800,'gravel','BLD-2202','Clean crushed stone for concrete, drainage and driveway base.',[['Unit','1 cubic yard'],['Size','¾ in'],['Delivery','By tipper truck']],{stock:60,large:true,bulk:true}),
    P('b-insul1','building','insulation','Fibreglass Insulation Roll R-13','ThermoGuard',7800,'insul','BLD-2301','Faced fibreglass batt for roofs and walls. Keeps rooms cooler and cuts air-conditioning costs.',[['R-value','R-13'],['Roll','15 in × 32 ft'],['Cover','Approx. 40 ft²']],{stock:48,bulk:true}),
    P('b-insul2','building','insulation','Rigid Foam Insulation Board 2×4 ft','ThermoGuard',3200,'foam','BLD-2302','Closed-cell foam board for roofs, cold rooms and walls. Easy to cut on site.',[['Size','2 × 4 ft'],['Thickness','1 in'],['Use','Roofs & cold rooms']],{stock:70,bulk:true}),
    P('b-zinc','building','roofing','Galvanised Roofing Sheet 8 ft','Caribbean Steel',3950,'zinc','BLD-2401','Corrugated galvanised sheet that stands up to sun, salt air and hurricane season.',[['Length','8 ft'],['Cover','2 ft'],['Finish','Galvanised']],{stock:200,large:true,bulk:true}),
    P('b-shingle','building','roofing','Asphalt Roof Shingles – bundle','RoofPro',6400,'shingle','BLD-2402','Three-tab asphalt shingles in charcoal. One bundle covers about 33 ft².',[['Colour','Charcoal'],['Cover','33 ft² / bundle'],['Type','3-tab']],{stock:90,bulk:true}),
    P('t-saw','tools','power','Circular Saw 7¼ in (1400 W)','DeWalt',13900,'saw','TLS-3001','Powerful circular saw for framing and sheet goods. Includes blade and rip guide.',[['Power','1400 W'],['Blade','7¼ in'],['Depth','63 mm']],{stock:11,rent:'r-saw'}),
    P('t-mixer','tools','site','Concrete Mixer 140 L','FL Pro',98000,'mixer','TLS-3101','Electric drum mixer for slabs, footings and block work.',[['Drum','140 L'],['Motor','Electric'],['Use','Slabs & footings']],{stock:4,large:true,rent:'r-mix'}),
    P('t-pw','tools','cleaning','Pressure Washer 2000 PSI','FL Pro',42000,'pwasher1','TLS-3201','Strip algae, dirt and old paint from driveways, walls and fences. Includes hose and two nozzles.',[['Pressure','2000 PSI'],['Hose','8 m'],['Power','Electric']],{stock:6,rent:'r-pw'}),
    P('t-pw2','tools','cleaning','Compact Pressure Washer','FL Pro',24500,'pwasher2','TLS-3202','Light-duty washer ideal for cars, patios and outdoor furniture.',[['Pressure','1600 PSI'],['Power','Electric']],{stock:9,rent:'r-pw2'}),
    P('h-mop','household','cleaning','Mop & Bucket Set','CleanPro',3800,'mop','HOM-4001','Wringer bucket with a microfibre mop and a spare head.',[['Bucket','12 L'],['Heads','2 included']],{stock:40}),
    P('h-broom','household','cleaning','Heavy-Duty Push Broom 24 in','CleanPro',2600,'broom','HOM-4002','Stiff-bristle push broom with a steel handle for yards, garages and warehouses.',[['Width','24 in'],['Handle','Steel']],{stock:35}),
    P('h-clean','household','cleaning','Multi-Surface Cleaner 4 L','CleanPro',2100,'cleaner','HOM-4003','Concentrated cleaner for floors, counters and bathrooms.',[['Size','4 L'],['Scent','Fresh linen']],{stock:80,bulk:true}),
    P('x-towel','hotelier','linens','Hotel Bath Towels 27×54 in – 12 pack','Suite Co.',14500,'towels','HOT-5001','Heavy 600 gsm white cotton towels that stay soft after hundreds of washes.',[['Pack','12 towels'],['Weight','600 gsm'],['Colour','White']],{stock:60,bulk:true}),
    P('x-sheets','hotelier','linens','Hotel Sheet Set 300TC King – White','Suite Co.',9800,'bedding','HOT-5002','Crisp percale sheet set: fitted, flat and two pillowcases.',[['Size','King'],['Thread count','300'],['Colour','White']],{stock:45,bulk:true}),
    P('x-pillow','hotelier','linens','Hotel Pillows – 4 pack','Suite Co.',8900,'pillows','HOT-5003','Plush hypoallergenic fill with a cotton cover. Holds its shape.',[['Pack','4 pillows'],['Fill','Hypoallergenic']],{stock:50,bulk:true}),
    P('x-kit','hotelier','amenities','Guest Toiletry Set – 200 room kits','Suite Co.',24000,'toiletries','HOT-5101','Shampoo, conditioner and body wash minis plus soap for 200 guest rooms.',[['Kits','200'],['Contents','Shampoo, conditioner, body wash, soap']],{stock:20,bulk:true}),
    P('x-cart','hotelier','housekeeping','Housekeeping Cart – 3 shelf','CleanPro',46000,'hkcart','HOT-5201','Rolling cart with a vinyl bag and room for linens, amenities and supplies.',[['Shelves','3'],['Wheels','4 swivel']],{stock:8,large:true,bulk:true}),
    P('x-vac','hotelier','housekeeping','Commercial Wet/Dry Vacuum 20 L','CleanPro',29500,'cvac','HOT-5202','Tough stainless-steel vacuum for guest rooms, lobbies and pool decks.',[['Tank','20 L'],['Power','1400 W']],{stock:10,bulk:true}),
    P('x-safe','hotelier','guestroom','In-Room Digital Safe','SecureStay',16500,'safe','HOT-5301','Laptop-size digital safe with an override key for the front desk.',[['Size','Laptop'],['Lock','Digital keypad']],{stock:25,bulk:true}),
    P('x-bar','hotelier','guestroom','Mini Bar Fridge 45 L','CoolRoom',31500,'minibar','HOT-5302','Whisper-quiet mini bar for guest rooms and villa suites.',[['Capacity','45 L'],['Noise','Silent cooling']],{stock:14,bulk:true}),
    P('x-coffee','hotelier','guestroom','In-Room Coffee Maker','CoolRoom',7800,'coffee','HOT-5303','Single-serve coffee maker that suits guest-room trays.',[['Type','Single serve'],['Tank','0.6 L']],{stock:30,bulk:true}),
    P('x-chafe','hotelier','fnb','Chafing Dish Set – 9 L Stainless','BuffetPro',12900,'chafing','HOT-5401','Roll-top chafing dish with fuel holders for breakfast buffets and events.',[['Capacity','9 L'],['Finish','Stainless steel']],{stock:18,bulk:true}),
    P('x-lounger','hotelier','outdoor','Poolside Lounger – stackable','SunDeck',18500,'lounger','HOT-5501','UV-stable stackable lounger with a 5-position back.',[['Frame','Resin'],['Stackable','Yes']],{stock:36,large:true,bulk:true}),
    P('x-umbrella','hotelier','outdoor','Patio Umbrella 9 ft','SunDeck',14900,'umbrella','HOT-5502','Wind-vented market umbrella with a crank lift and tilt.',[['Span','9 ft'],['Fabric','UV 50+']],{stock:22,large:true,bulk:true})
  );
  const R = (id, name, img, rate, deposit, tag, fuel, desc, o) => Object.assign({ id, name, img, rate, deposit, late: Math.round(rate / 2), tag, fuel, desc }, o || {});
  FL.rentals.push(
    R('r-bh','Backhoe Loader','backhoe',65000,250000,'Heavy machinery','Diesel','Dig trenches, footings and drains, and load trucks. Operator add-on available and strongly recommended.',{machinery:true,op:{rate:18000},haul:30000}),
    R('r-ex','Mini Excavator 1.7 t','excavator',42000,150000,'Heavy machinery','Diesel','Compact digger for tight yards, pool holes and drainage runs.',{machinery:true,op:{rate:16000},haul:22000}),
    R('r-sk','Skid Steer Loader','skidsteer',38000,140000,'Heavy machinery','Diesel','Move aggregates, clear sites and level ground fast.',{machinery:true,op:{rate:14000},haul:22000}),
    R('r-pc','Plate Compactor','compactor',7500,25000,'Site equipment','Petrol','Compact sand, gravel and marl before slabs and paving.'),
    R('r-sc','Scaffolding Set – 2 Towers','scaffold',6000,30000,'Access','Manual','Two rolling towers with platforms and guard rails for walls, ceilings and roofs.',{haul:6000}),
    R('r-dr','Cordless Drill Driver Kit','drill',1800,6000,'Drilling','Battery','Drill and drive with two batteries and a bit set.'),
    R('r-saw','Circular Saw 7¼ in','saw',2800,9000,'Cutting','Corded','Cut framing and sheet goods quickly. Blades available to buy.'),
    R('r-barrow','Steel Wheelbarrow 90 L','wheelbarrow',1200,5000,'Site equipment','Manual','Move sand, stone and concrete around the site.'),
    R('r-hand','Hand Tool Kit','hammer',1500,5000,'Hand tools','Manual','Hammer, spirit level, tape measure, square and utility knife.')
  );
  const buy = { 'r-pw':['product','t-pw'],'r-pw2':['product','t-pw2'],'r-mix':['product','t-mixer'],'r-rh':['product','p-hdrill'],'r-ang':['product','p-grinder'],'r-lad':['product','p-ladder'],'r-gen':['permit','x-gen'],'r-dr':['product','p-drill'],'r-saw':['product','t-saw'],'r-barrow':['product','p-barrow'],'r-hand':['product','p-hammer'],'r-pc':['sales'],'r-sc':['sales'],'r-bh':['sales'],'r-ex':['sales'],'r-sk':['sales'] };
  FL.rentals.forEach(r => { r.buy = buy[r.id] || ['sales']; });
})();

FL.projectTypes = ['New home build','Extension or renovation','Roof replacement','Kitchen or bathroom remodel','Fence, gate & yard','Hotel or villa fit-out','Bulk supply order','Buy equipment or machinery'];
FL.projectStages = ['Request received','Site visit & plan','Quote & materials list','Sourcing & delivery','Build in progress','Handed over'];
FL.budgets = ['Under J$500,000','J$500,000 – J$2 million','J$2 – J$10 million','Over J$10 million','Not sure yet'];
FL.timelines = ['As soon as possible','Within 1 – 3 months','3 – 6 months','Just planning'];
FL.verifyIds = ['Driver’s licence','Passport','National ID'];

/* Market adjustment, Dec 2026: zinc anchored to ~J$5,000/sheet (Gleaner, Dec 2025); other building materials +10% for the up-to-15% rise reported by the Observer (Apr 2026). Placeholder prices, confirm with suppliers. */
FL.products.forEach(p => { if (p.id === 'b-zinc') p.price = 5000; else if (/^b-/.test(p.id)) p.price = Math.round(p.price * 1.1 / 50) * 50; });

/* Seeded demo data (mutated at runtime) */
FL.seed = function () {
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  return {
    orders: [
      { id:'FL-1042', date:day(-1), status:2, type:'delivery', zone:'neg', name:'Marcia Brown', phone:'876 555 0142', addr:'14 West End Road, Negril',
        items:[{id:'a-micro',qty:1},{id:'h-kettle',qty:1}], fee:1000, paid:true },
      { id:'FL-1038', date:day(-6), status:4, type:'pickup', zone:'pickup', name:'Marcia Brown', phone:'876 555 0142', addr:'',
        items:[{id:'p-hammer',qty:2},{id:'p-paint',qty:3}], fee:0, paid:true },
    ],
    repairs: [
      { id:'RP-2207', item:'Refrigerator', brand:'LG', issue:'Not cooling, makes a clicking noise.', photos:['img/fridge1.jpg'], mode:'dropoff', stage:2, name:'Marcia Brown', phone:'876 555 0142', date:day(-3), seed:true },
    ],
    rentals: [
      { id:'RT-3310', tool:'r-pw', from:day(3), to:day(4), mode:'pickup', status:1, name:'Marcia Brown', phone:'876 555 0142', date:day(-1) },
    ],
    quotes: [
      { id:'QT-4105', item:'x-ac', qty:1, note:'12,000 BTU for a bedroom.', status:2, name:'Marcia Brown', phone:'876 555 0142', date:day(-8), docs:[] },
    ],
    verifs: [
      { id:'VF-0901', owner:'marcia@example.com', name:'Marcia Brown', idType:'Driver’s licence', idNum:'•••• 4417', files:['licence-front.jpg','licence-back.jpg','selfie.jpg','utility-bill.pdf'], status:'verified', date:day(-30), machinery:false },
      { id:'VF-0917', owner:'andre@example.com', name:'Andre Campbell', phone:'876 555 0188', idType:'Passport', idNum:'•••• 2290', files:['passport.jpg','selfie.jpg','operator-licence.pdf'], status:'pending', date:day(-1), machinery:true },
    ],
    projects: [
      { id:'PJ-5001', owner:'marcia@example.com', type:'Roof replacement', place:'Negril, Westmoreland', budget:'J$500,000 – J$2 million', timeline:'Within 1 – 3 months', note:'Replace the old zinc roof on a two-bedroom house and add insulation.', stage:2, name:'Marcia Brown', phone:'876 555 0142', date:day(-9), plans:[] },
    ],
    notifs: [
      { id:1, kind:'order', icon:'box', title:'Order FL-1042 is packed', body:'Your microwave and kettle are packed and waiting for the driver.', ago:'1 day ago', go:['order','FL-1042'], read:true },
      { id:2, kind:'rental', icon:'tool', title:'Rental request received', body:'Pressure Washer · we will confirm your dates shortly.', ago:'1 day ago', go:['rental-requests'], read:true },
    ],
  };
};

FL.orderSteps = {
  delivery: ['Order placed', 'Payment confirmed', 'Packed', 'Out for delivery', 'Delivered'],
  pickup:   ['Order placed', 'Payment confirmed', 'Packed', 'Ready for pickup', 'Collected'],
};
FL.repairStages = ['Request received', 'Item dropped off', 'Diagnosed & quoted', 'Repair in progress', 'Ready for collection'];
FL.rentalStatus = ['Requested', 'Confirmed', 'Picked up', 'Returned'];
FL.quoteStatus  = ['Quote requested', 'Quote sent', 'Permit documents', 'Permit approved', 'Ordered / shipping'];

FL.staffSync = [
  { sku:'BLD-1001', name:'12V Cordless Drill Driver Kit', online:14, pos:14 },
  { sku:'BLD-1005', name:'Plywood Sheet 4×8 ft',          online:3,  pos:1  },
  { sku:'BLD-1009', name:'Steel Wheelbarrow 90 L',        online:0,  pos:2  },
  { sku:'ELC-2001', name:'Samsung 65" 4K Smart TV',       online:5,  pos:5  },
  { sku:'APP-3002', name:'Front-Load Washing Machine',    online:2,  pos:2  },
  { sku:'CAR-5003', name:'Cordless Handheld Vacuum',      online:4,  pos:6  },
];

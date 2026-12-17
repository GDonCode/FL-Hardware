/* FL Home & Hardware – mockup placeholder data (all prices JMD, GCT included) */
window.FL = window.FL || {};

FL.categories = [
  { id: 'building',   name: 'Building supplies', icon: 'building',   blurb: 'Tools, paint, timber & hardware' },
  { id: 'electronics',name: 'Electronics',       icon: 'electronics',blurb: 'TVs, lighting & more' },
  { id: 'appliances', name: 'Appliances',        icon: 'appliances', blurb: 'Fridges, washers, microwaves' },
  { id: 'household',  name: 'Household',         icon: 'household',  blurb: 'Fans, kitchen & home essentials' },
  { id: 'car',        name: 'Car accessories',   icon: 'car',        blurb: 'Car vacuums, pumps & more' },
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
    desc:'Energy-efficient AC units in 9,000–24,000 BTU. Some refrigerants and electrical equipment need an import permit before shipping from the US.' },
  { id:'x-solar',name:'Solar Panel Kit',                img:'solar',     est:'From J$95,000', lead:'4–6 weeks', permit:'Import permit required',
    desc:'Foldable and rooftop panel kits with controllers and batteries. Batteries and inverters are permit-controlled.' },
  { id:'x-gen',  name:'Standby Generator 8 kW',         img:'generator', est:'From J$185,000',lead:'3–5 weeks', permit:'Import permit required',
    desc:'Permanent standby power for homes and small businesses. Engines and fuel systems require a permit.' },
  { id:'x-fridge',name:'Side-by-Side Commercial Fridge',img:'fridge2',   est:'From J$240,000',lead:'4–6 weeks', permit:'Import permit may apply',
    desc:'Large-capacity refrigeration for shops and restaurants, shipped with FL Logistic from the southeastern US.' },
];

FL.zones = [
  { id:'pickup', name:'Store pickup',               fee:0,    eta:'Ready in ~2 hours',   note:'Free – collect at the counter' },
  { id:'kgn',    name:'Kingston & St Andrew',       fee:1500, eta:'Same / next day',     note:'' },
  { id:'stc',    name:'St Catherine',               fee:2500, eta:'1–2 days',            note:'' },
  { id:'mid',    name:'Clarendon · St Thomas · St Mary', fee:3500, eta:'2–3 days',       note:'' },
  { id:'far',    name:'Other parishes',             fee:5500, eta:'3–5 days',            note:'Quoted at checkout' },
];
FL.largeSurcharge = 3000;      // per large item (delivery only)
FL.freeOver = 75000;           // free Kingston delivery over this

/* Seeded demo data (mutated at runtime) */
FL.seed = function () {
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  return {
    orders: [
      { id:'FL-1042', date:day(-1), status:2, type:'delivery', zone:'kgn', name:'Marcia Brown', phone:'876 555 0142', addr:'12 Hope Road, Kingston 6',
        items:[{id:'a-micro',qty:1},{id:'h-kettle',qty:1}], fee:1500, paid:true },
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

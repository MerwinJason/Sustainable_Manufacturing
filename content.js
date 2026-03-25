/* ============================================
   SUSTAINABLE MANUFACTURING HUB — CONTENT.JS
   Feynman Notes & Session Data
   ============================================ */

const sessionContent = {
    session1: {
        hero: {
            title: "Introduction to Sustainable Manufacturing",
            desc: "Understanding the shift from linear 'Take-Make-Dispose' to Circular economies, balancing the Triple Bottom Line, and grasping why business-as-usual is no longer an option."
        },
        concepts: [
            {
                title: "🎯 Why Study Sustainable Manufacturing?",
                body: `<p><strong>Feynman Note:</strong> Imagine you're a factory owner. For decades, your only job was to make things <em>cheap, fast, and good</em>. But now, the world is saying: "Hold on — your factory is poisoning our rivers and heating up the planet." Sustainable manufacturing is about learning to make things cheap, fast, good, <strong>AND</strong> clean.</p>
                <p>The course addresses three core questions:</p>
                <ol>
                    <li>What exactly is the impact of technical systems on the environment? (And how can we measure it?)</li>
                    <li>How can this impact be mitigated or reduced?</li>
                    <li>What tools, techniques, and decision-making approaches are available to support these decisions?</li>
                </ol>
                <p>The pursuit of profit-making and meeting customer requirements has resulted in many <strong>unforeseen negative impacts</strong>. This course helps identify steps to mitigate those impacts and take proper decisions.</p>`
            },
            {
                title: "🌱 The Triple Bottom Line (TBL) / Triple P",
                body: `<p><strong>Feynman Note:</strong> Imagine a three-legged stool. If you only care about Profit, the stool falls over. For a business to be truly sustainable, it must balance three things: <strong>People</strong> (Social equity), <strong>Planet</strong> (Environmental protection), and <strong>Profit</strong> (Economic viability). The professor explained it simply: traditionally, business was just Industry ↔ Customer (profit). TBL introduces <em>Environment</em> as a third factor — now you must manage the relationship between all three.</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Pillar</th><th>Represents</th><th>Focus Area</th><th>Example Metric</th></tr>
                <tr><td>People (Society)</td><td>Customers & Community</td><td>Social equity, fair treatment</td><td>Fair wages, health impacts, employee safety</td></tr>
                <tr><td>Planet (Environment)</td><td>Natural ecosystems</td><td>Ecological footprint</td><td>Carbon emissions, water usage, biodiversity</td></tr>
                <tr><td>Profit (Economy)</td><td>Industry performance</td><td>Economic viability</td><td>Revenue, job creation, R&D investment</td></tr>
                </table></div>
                <p>The Venn diagram intersection of Economy, Society, and Environment gives us: <strong>Equity</strong> (Economy ∩ Society), <strong>Viability</strong> (Economy ∩ Environment), <strong>Livability</strong> (Society ∩ Environment), and at the center — <strong>Sustainability</strong>.</p>`
            },
            {
                title: "🔄 Linear vs. Circular Economy",
                body: `<p><strong>Feynman Note:</strong> A linear economy is a one-way street ending at the garbage dump: <em>Take → Make → Dispose</em>. A circular economy is a merry-go-round — products are designed from day one to be endlessly dismantled, reused, and recycled.</p>
                <p><strong>The Shocking Stats (Paul Hawken, Factor 4, 1997):</strong></p>
                <ul>
                    <li>In industrial systems, only <strong>6% becomes the actual product</strong> — a staggering <strong>94% becomes waste</strong> during manufacturing.</li>
                    <li><strong>80% of products</strong> are discarded after a single use.</li>
                </ul>
                <p>Compare this to natural systems where <strong>Waste = Food</strong>. A dead tree becomes nutrients for fungi and new growth. Industrial ecology tries to mimic this.</p>`
            },
            {
                title: "🌍 Brundtland Commission Definition",
                body: `<p><strong>The Gold Standard Definition (1987):</strong> "Sustainable development is development that meets the needs of the present without compromising the ability of future generations to meet their own needs."</p>
                <p><strong>Feynman Note:</strong> Think of it like a family savings account. You can spend money today to live well, but you can't drain the entire account — your children need it too. Sustainability doesn't mean you curtail your desires; it means you meet your desires AND ensure future generations can meet theirs.</p>`
            },
            {
                title: "⚠️ Global Consequences — The Numbers",
                body: `<p><strong>Feynman Note:</strong> These aren't predictions — they're already happening. The planet is sending us an invoice for decades of carelessness.</p>
                <ul>
                    <li><strong>200 million tons</strong> of hazardous waste produced per year globally.</li>
                    <li>Solid waste estimated to increase from <strong>2.7 to 5.2 million m³ per day</strong> by 2025.</li>
                    <li>Bangkok, Manila, Beijing, Chennai, Shanghai facing <strong>10–50 meter drops in water tables</strong>.</li>
                    <li>Average life expectancy of urban dwellers <strong>reduced by 10 years</strong> due to air pollution.</li>
                    <li>Energy consumption and CO₂ emissions expected to <strong>rise 50%</strong> between now and 2030 at current trends.</li>
                    <li>World population exploding past <strong>6.7 billion</strong> (now 8B+), with peak fossil-fuel supplies looming.</li>
                </ul>
                <p><strong>Ryan Gellert (Patagonia CEO):</strong> <em>"If we don't clean up our mess, we'll be history. We must use all the tools at our disposal to secure a safer, more just future."</em></p>`
            },
            {
                title: "🔗 Global Value Chains & The Hidden Cost",
                body: `<p><strong>Feynman Note:</strong> That ₹500 t-shirt you just bought? Its real cost includes thousands of liters of water to grow the cotton, pesticides that poisoned the soil, diesel to ship it across oceans, and a factory worker who may not be getting a fair wage. The price tag hides ALL of that.</p>
                <p>Manufacturing uses natural resources for producing products for customer consumption. The byproducts/processes result in waste that is not easily assimilated by nature, resulting in <strong>toxic pile-up</strong>. Industries are now tasked not only with minimizing costs and wastes but also ensuring products are least harmful to nature.</p>
                <p><strong>Key insight:</strong> What is at stake is the stability we have always taken for granted. In less than a century, a small part of mankind has forever consumed major natural resources and altered the thermal equilibrium of the planet. <strong>Business as usual is NOT an option.</strong></p>`
            }
        ],
        flashcards: [
            {front: "What are the 3 P's of the Triple Bottom Line?", back: "People (Social), Planet (Environmental), Profit (Economic). Sustainability is the intersection of all three."},
            {front: "What is the opposite of a Circular Economy?", back: "A Linear Economy (Take-Make-Dispose) — a one-way street to the landfill."},
            {front: "What is the Brundtland Commission's definition of sustainable development?", back: "Development that meets the needs of the present without compromising the ability of future generations to meet their own needs (1987)."},
            {front: "What does LCA stand for?", back: "Life Cycle Assessment — evaluating a product's environmental impact from cradle to grave."},
            {front: "What % of industrial material becomes the actual product vs waste?", back: "Only 6% becomes product, 94% becomes waste (Paul Hawken, Factor 4, 1997)."},
            {front: "What % of products are discarded after a single use?", back: "80% of products are discarded after a single use."},
            {front: "How much hazardous waste is produced globally per year?", back: "200 million tons per year."},
            {front: "In the TBL Venn diagram, what is the intersection of Economy and Environment called?", back: "Viability."},
            {front: "What 3 core questions does sustainable manufacturing address?", back: "1) What is the impact on environment? 2) How can it be reduced? 3) What tools/techniques support decisions?"},
            {front: "What is the expected rise in CO₂ emissions by 2030 if current trends continue?", back: "A 50% increase in energy consumption and related CO₂ emissions."}
        ]
    },

    session2: {
        hero: {
            title: "Lean & Sustainable Manufacturing",
            desc: "How eliminating factory waste (Muda) aligns with minimizing environmental damage. The evolution from pollution control to industrial ecology, and practical implementation strategies."
        },
        concepts: [
            {
                title: "🏭 What is Sustainable Manufacturing?",
                body: `<p><strong>Feynman Note:</strong> Think of sustainable manufacturing as an upgrade to regular manufacturing. Regular manufacturing asks: "Did I make a good product cheaply?" Sustainable manufacturing adds: "Did I also protect the planet and treat people fairly while doing it?"</p>
                <p><strong>Key Definitions:</strong></p>
                <ul>
                    <li><strong>Clean Manufacturing (GSN/DOC/EPA):</strong> "A systematic approach to eliminating waste by optimizing use and selection of resources and technologies, thereby lessening the impact on the environment."</li>
                    <li><strong>Sustainable Manufacturing:</strong> Focuses on BOTH how the product is made AND the product's attributes — inputs, processes, and design. Includes using less energy/materials, producing less waste, fewer hazardous materials, and products with greener attributes (recyclability, lower energy use).</li>
                </ul>
                <p><strong>Related Terms (all basically mean the same thing):</strong> Green Manufacturing, Cleaner Production, Industrial Ecology, Closed Loop Production, Eco-efficiency, Green Productivity.</p>
                <p><strong>Important:</strong> There is NO sustainability "destination." Your goal should be <strong>continuous improvement</strong> — making constant advances in your company's overall sustainability performance. It's a <em>journey, not a destination</em>.</p>`
            },
            {
                title: "🧹 Clean Technologies & Green Products",
                body: `<p><strong>Clean Technologies</strong> are technologies for environmental protection, compliance, pollution control/prevention, waste management, and remediation. Examples: wastewater treatment systems, recycling facilities, solid waste management, solar panels, wind turbines.</p>
                <p><strong>Green Products:</strong> Any product designed to reduce its environmental impact. Environmental concerns are taken into account <strong>from the beginning of the design process</strong> — this is critical because most of a product's environmental impact is determined in the design phase.</p>
                <ul>
                    <li>Made of recycled materials, easily recyclable, no hazardous materials, less packaging</li>
                    <li>No accepted standards for "green product" exist, but eco-labeling programs help identify them</li>
                    <li><strong>Related design approaches:</strong> Life Cycle Design, LCA, Cradle-to-Cradle, Cradle-to-Grave, DFE, Eco-design, Design for Sustainability (DFS)</li>
                </ul>`
            },
            {
                title: "📈 Evolution of Sustainable Manufacturing",
                body: `<p><strong>Feynman Note:</strong> Think of it as three generations of environmental thinking — each smarter than the last:</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Era</th><th>Approach</th><th>How It Works</th><th>Benefits</th></tr>
                <tr><td>Then</td><td>Pollution Control & Treatment (End-of-Pipe)</td><td>Scrubbers on smokestacks, wastewater treatment — catch the poison AFTER it's made</td><td>Better compliance, but NO direct financial benefit</td></tr>
                <tr><td>Later</td><td>Cleaner Production (Pollution Prevention)</td><td>Prevent pollution AT THE SOURCE — energy efficiency, waste reduction</td><td>Compliance + lower costs + better brand + innovation</td></tr>
                <tr><td>Future</td><td>Industrial Ecology</td><td>Industries as ecosystems — one factory's waste = another's raw material</td><td>Near-zero waste across entire industrial parks</td></tr>
                </table></div>
                <p><strong>Industrial Ecology</strong> studies physical, chemical, and biological interactions between industrial and ecological systems. The goal is to move industry from a <strong>linear to a cyclical/closed system</strong>. An advanced version is an <strong>Eco-Industrial Park</strong> where companies use each other's byproducts as inputs.</p>`
            },
            {
                title: "🔧 5 Levels of Implementation",
                body: `<p><strong>Feynman Note:</strong> Sustainability isn't all-or-nothing. Think of it as a staircase — you can start with sweeping the floor and work up to redesigning everything.</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Level</th><th>Strategy</th><th>Description</th><th>Real Case Study</th></tr>
                <tr><td>1</td><td>Housekeeping</td><td>Better inventory management, fix leaks, maintain equipment, train employees</td><td><strong>Arctic Cat:</strong> Fixed 400+ compressed air leaks, shut compressors at night → saved $21,400/year and 390,000 kWh</td></tr>
                <tr><td>2</td><td>Process Optimization</td><td>Minimize waste, conserve raw materials, capture & reuse waste materials</td><td><strong>Texas Tile Mfg:</strong> Replaced pilot lights with spark igniters → saved $213,000/year on natural gas</td></tr>
                <tr><td>3</td><td>Raw Material Substitution</td><td>Replace hazardous materials with greener alternatives</td><td><strong>North American Decal:</strong> Switched from solvent-based inks (high VOCs) to UV curable inks → eliminated a printing step, improved indoor air quality</td></tr>
                <tr><td>4</td><td>New Technology</td><td>Invest in energy-efficient equipment, alternative energy, advanced systems</td><td><strong>Harbec Plastics:</strong> Switched hydraulic injection molding to electric presses → 50% energy savings, reduced noise, shorter changeover</td></tr>
                <tr><td>5</td><td>New Product Design</td><td>Design products to be green from the ground up — recycled materials, easy disassembly</td><td><strong>Herman Miller Aeron Chair:</strong> 53% recycled materials, 94% recyclable, easily disassembled, no PVC, very low VOC emissions</td></tr>
                </table></div>`
            },
            {
                title: "⚡ Lean Waste vs. Green Waste (DOWNTIME)",
                body: `<p><strong>Feynman Note:</strong> Lean waste is anything the customer won't pay for (like a worker walking 5 extra feet). Green waste is anything nature has to absorb (like toxic runoff). Sometimes they overlap — wasting electricity is BOTH Lean and Green waste!</p>
                <p>The <strong>Green Suppliers Network (GSN)</strong> calls this "Lean and Clean" manufacturing. They found companies could save <strong>up to 30% more</strong> by implementing lean AND clean together versus lean alone.</p>
                <p><strong>The 8 Lean Wastes (DOWNTIME) and Their Environmental Impact:</strong></p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Lean Waste</th><th>Environmental Impact</th></tr>
                <tr><td><strong>D</strong>efects</td><td>Energy & materials consumed making defective products that must be disposed</td></tr>
                <tr><td><strong>O</strong>verproduction</td><td>Materials/energy wasted on unnecessary products; may spoil or become obsolete</td></tr>
                <tr><td><strong>W</strong>aiting</td><td>Materials may spoil; downtime wastes energy for heating, cooling, lighting</td></tr>
                <tr><td><strong>N</strong>on-utilized Resources</td><td>Untapped worker ideas for environmental improvement</td></tr>
                <tr><td><strong>T</strong>ransportation</td><td>Energy used for transport produces emissions; risk of damage/spills</td></tr>
                <tr><td><strong>I</strong>nventory</td><td>More packaging & space needed; storage may cause deterioration; energy for climate control</td></tr>
                <tr><td><strong>M</strong>otion</td><td>More workspace needed → more heating/cooling energy</td></tr>
                <tr><td><strong>E</strong>xtra Processing</td><td>Unnecessary processing increases waste and energy use</td></tr>
                </table></div>
                <p><strong>EPA Definition of Environmental Waste:</strong> "Any unnecessary use of resources or a substance released into air, water, or land that could harm human health or the environment."</p>`
            },
            {
                title: "🏭 Industrial Ecology & End-of-Pipe vs Source Prevention",
                body: `<p><strong>Feynman Note:</strong> Factories mimicking a natural forest. In a forest, a dead tree becomes food for fungi. In Industrial Ecology, the steam output of a power plant is piped to a neighboring factory to heat their chemical vats. Zero waste.</p>
                <p><strong>End-of-Pipe:</strong> Putting a scrubber on a smokestack. You still made the poison, you just caught it before it escaped. Not likely to produce direct financial benefits.</p>
                <p><strong>Source Prevention:</strong> Redesigning the engine so it doesn't make poison in the first place. Benefits include compliance + lower costs + better marketability + employee retention + innovation. <strong>Highly preferred!</strong></p>`
            }
        ],
        flashcards: [
            {front: "What is Toyota's concept of 'Muda'?", back: "Waste. Any activity that does not add value to the customer."},
            {front: "What is Clean Manufacturing?", back: "A systematic approach to eliminating waste by optimizing use and selection of resources and technologies (GSN/DOC/EPA definition)."},
            {front: "What is an End-of-Pipe solution?", back: "Treating or filtering pollution AFTER it has already been generated (e.g., wastewater treatment plants, air scrubbers)."},
            {front: "What is Industrial Ecology?", back: "Different industries collaborating so the waste of one becomes the raw material for another, mimicking natural ecosystems."},
            {front: "What does DOWNTIME stand for in Lean?", back: "Defects, Overproduction, Waiting, Non-utilized resources, Transportation, Inventory, Motion, Extra processing."},
            {front: "How much extra savings does 'Lean and Clean' provide vs Lean alone?", back: "Up to 30% more savings (Green Suppliers Network finding)."},
            {front: "What case study saved $21,400/year by fixing air leaks?", back: "Arctic Cat Inc. — fixed 400+ compressed air leaks and shut compressors at night, saving 390,000 kWh annually."},
            {front: "What is an Eco-Industrial Park?", back: "Companies co-located to design products/processes that use fewer virgin materials and use each other's byproducts as inputs."},
            {front: "What % of the Herman Miller Aeron Chair is recyclable?", back: "94% recyclable, made of 53% recycled materials, no PVC, very low VOC emissions."},
            {front: "What are the 5 implementation levels for Sustainable Manufacturing?", back: "1) Housekeeping, 2) Process Optimization, 3) Raw Material Substitution, 4) New Technology, 5) New Product Design."}
        ]
    },

    session3: {
        hero: {
            title: "Sustainable Manufacturing Deep Dive",
            desc: "Exploring production paradigm evolution, E-waste, WEEE & RoHS directives, Extended Producer Responsibility, and what sustainable manufacturing programs look like in practice."
        },
        concepts: [
            {
                title: "📜 Formal Definition of Sustainable Manufacturing",
                body: `<p><strong>Melnyk & Smith (1996):</strong> "A system that integrates product and process design issues with issues of manufacturing planning and control in such a manner as to identify, quantify, assess, and manage the flow of environmental waste with the goal of reducing and ultimately minimizing environmental impact while also trying to maximize resource efficiency."</p>
                <p><strong>Paul Hawken (1993):</strong> "Your business must deliver clothing, objects, food or services to the customer in a way that reduces consumption, energy use, distribution costs, economic concentration, soil erosion, atmospheric pollution, and other forms of environmental damage. <em>Leave the world better than you found it.</em>"</p>
                <p><strong>Key distinction:</strong> Green manufacturing is a <strong>subset</strong> of sustainable manufacturing (Dornfeld, 2009). The concept was first formulated in 1987 within the Brundtland Report.</p>`
            },
            {
                title: "⚙️ Evolution of Production Paradigms",
                body: `<p><strong>Feynman Note:</strong> Manufacturing has evolved like phones — from bulky rotary phones (craft) to smartphones (sustainable). Each era solved a problem but created new challenges.</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Era</th><th>Paradigm</th><th>Key Features</th></tr>
                <tr><td>~1850</td><td>Craft Production</td><td>No task specialization, each worker planned & executed, no standardization</td></tr>
                <tr><td>1913</td><td>Mass Production (Taylor/Ford)</td><td>Task specialization, assembly lines, separation of planning/operations, incentive schemes</td></tr>
                <tr><td>~1980</td><td>Flexible Production (Merchent)</td><td>Externalize non-productive elements: setup, fixturing, tool setting</td></tr>
                <tr><td>2000</td><td>Mass Customization (Toyota TPS)</td><td>Small lot production, employee empowerment, quality at source, pull production, supplier involvement</td></tr>
                <tr><td>2020+</td><td>Sustainable Production</td><td>Whole life cycle cost, environmental impact, energy/material use, end-of-life reuse/remanufacturing, societal cost, supply chain impact</td></tr>
                </table></div>`
            },
            {
                title: "📋 Expectations & Programs of SM",
                body: `<p><strong>What SM should REDUCE:</strong> Energy consumption, waste, material utilization, toxic dispersion, health hazards.</p>
                <p><strong>What SM should ENHANCE:</strong> Product durability, operational safety, manufacturing quality, recycling/reuse/remanufacturing (3Rs), sources of renewable energy.</p>
                <p><strong>SM Programs include:</strong></p>
                <ul>
                    <li>Life Cycle Analysis of products</li>
                    <li>Design for Environment (DFE)</li>
                    <li>Design for Disassembly</li>
                    <li>Total Quality Environmental Management</li>
                    <li>Remanufacturing</li>
                    <li>ISO 14000 Certification</li>
                    <li>Green Supply Chains</li>
                </ul>`
            },
            {
                title: "📜 The WEEE Directive & EPR",
                body: `<p><strong>Feynman Note:</strong> Extended Producer Responsibility (EPR) means a company can't just sell you a TV and wash their hands of it. Legally, they have to pay for the recycling of that TV 10 years later. This forces them to design TVs that are easy to recycle!</p>
                <p>WEEE = Waste Electrical and Electronic Equipment Directive (EU). It has set collection, recycling, and recovery targets with a minimum of <strong>4 kg per head of population per annum</strong> recovered for recycling.</p>
                <p><strong>Collection Targets:</strong> An ambitious <strong>85% of WEEE generated</strong> (~20 kg per capita) to be separately collected from 2019 onwards.</p>
                <p><strong>WEEE Directives cover 7 key areas:</strong></p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Area</th><th>Key Requirement</th></tr>
                <tr><td>Product Design</td><td>Encourage design that facilitates dismantling, recovery, reuse, and recycling</td></tr>
                <tr><td>Collection</td><td>Final holders return waste FREE OF CHARGE; distributors accept returns one-to-one; producers set up take-back systems</td></tr>
                <tr><td>Treatment</td><td>Apply best available treatment/recovery/recycling techniques; remove fluids; selective treatment</td></tr>
                <tr><td>Recovery</td><td>≥80% recovery for large appliances; ≥75% for IT equipment; ≥70% for small appliances</td></tr>
                <tr><td>Financing</td><td>Producers provide guarantees (insurance, blocked bank account, financing scheme) for managing waste</td></tr>
                <tr><td>Reporting</td><td>Register of producers; track quantities placed on market, collected, recycled, recovered</td></tr>
                <tr><td>Information</td><td>Users must know NOT to mix e-waste with municipal trash; meaning of crossed-out wheeled bin symbol</td></tr>
                </table></div>
                <p><strong>10 Categories of EEEs:</strong> Large household appliances, Small household appliances, IT & telecom equipment, Consumer equipment, Lighting equipment, Electrical & electronic tools, Toys/leisure/sports equipment, Medical devices, Monitoring & control instruments, Automatic dispensers.</p>`
            },
            {
                title: "☠️ Hazardous Substances & RoHS",
                body: `<p><strong>Feynman Note:</strong> Imagine a phone contains a tiny amount of mercury. Multiply that by billions of phones thrown away each year — suddenly you've got a global poisoning problem. RoHS says: "Replace these poisons or keep them under strict limits."</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Substance</th><th>Max Tolerance</th><th>Hazard</th></tr>
                <tr><td>Lead (Pb)</td><td>0.1%</td><td>Neurological damage</td></tr>
                <tr><td>Mercury (Hg)</td><td>0.1%</td><td>Toxic to ecosystems</td></tr>
                <tr><td>Hexavalent Chromium (Cr VI)</td><td>0.1%</td><td>Carcinogenic</td></tr>
                <tr><td>Polybrominated Biphenyls (PBBs)</td><td>0.1%</td><td>Persistent organic pollutant</td></tr>
                <tr><td>Polybrominated Diphenyl Ethers (PBDEs)</td><td>0.1%</td><td>Endocrine disruptor</td></tr>
                <tr><td><strong>Cadmium (Cd)</strong></td><td><strong>0.01%</strong></td><td>Extreme toxicity (strictest limit)</td></tr>
                </table></div>
                <p><strong>E-Waste Stats:</strong> India had PC penetration of only 9 per 1000 population (2004) vs global average of 27. India's obsolete computer inventory was projected to be <strong>2x that of the US by 2022</strong>.</p>`
            },
            {
                title: "🏭 Mass Customization",
                body: `<p><strong>Feynman Note:</strong> Mass production gives everyone the same black Ford. Mass customization gives everyone a unique pair of Nikes at nearly the same price. It combines <strong>low unit costs</strong> of mass production with the <strong>flexibility</strong> of individual customization.</p>
                <p>This paradigm emerged around 2000, leveraging the Toyota Production System principles: small lot production, employee involvement, quality at the source, pull production, and supplier involvement.</p>`
            }
        ],
        flashcards: [
            {front: "What does WEEE stand for?", back: "Waste Electrical and Electronic Equipment Directive (European Community)."},
            {front: "What is Extended Producer Responsibility (EPR)?", back: "The manufacturer remains financially and legally responsible for the product's ultimate recycling/disposal, even years after sale."},
            {front: "What does the crossed-out wheeled bin symbol mean?", back: "The item is WEEE regulated and must NOT be thrown in normal municipal trash — requires separate collection."},
            {front: "What is the maximum tolerance level for Cadmium vs Lead?", back: "Cadmium: 0.01% (strictest), Lead: 0.1%. Cadmium is 10x stricter due to extreme toxicity."},
            {front: "List the 6 RoHS restricted substances.", back: "Lead (Pb), Mercury (Hg), Cadmium (Cd), Hexavalent Chromium (Cr VI), PBBs, PBDEs."},
            {front: "What are the 5 production paradigms in order?", back: "Craft (~1850) → Mass (1913) → Flexible (~1980) → Mass Customization (2000) → Sustainable Production (2020+)."},
            {front: "What is the WEEE recovery target for large household appliances?", back: "At least 80% recovery rate by average weight per appliance."},
            {front: "What is the 3Rs principle?", back: "Recycling, Reuse, and Remanufacturing."},
            {front: "Who defined SM as 'a system that integrates product and process design with manufacturing planning to manage environmental waste flow'?", back: "Melnyk and Smith (1996)."},
            {front: "What SM programs should a company implement?", back: "LCA, DFE, Design for Disassembly, Total Quality Environmental Management, Remanufacturing, ISO 14000, Green Supply Chains."}
        ]
    },

    session4: {
        hero: {
            title: "Multi-Criteria Decision Making (AHP)",
            desc: "The mathematical approach to making tough decisions when you have multiple conflicting goals. Master the complete AHP process from hierarchy construction to consistency checking."
        },
        concepts: [
            {
                title: "🧩 What is MCDM?",
                body: `<p><strong>Feynman Note:</strong> Imagine you're buying a phone. You care about price, camera, storage, AND looks. How do you decide when no single phone wins on ALL criteria? That's MCDM — a systematic way to make decisions when you have multiple, often conflicting, criteria.</p>
                <p><strong>Formal Definition:</strong> MCDM consists of constructing a global preference relation for a set of alternatives evaluated using several criteria — selection of the best actions from alternatives, each evaluated against multiple, often conflicting criteria.</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Type</th><th>Full Name</th><th>Analogy</th><th>Characteristics</th></tr>
                <tr><td>MADM</td><td>Multi Attribute Decision Making</td><td>Choosing between exactly 3 laptops at BestBuy</td><td>Predetermined, LIMITED number of alternatives</td></tr>
                <tr><td>MODM</td><td>Multi Objective Decision Making</td><td>Engineering a custom laptop from scratch under a budget</td><td>Alternatives NOT given; defined by constraints; potentially LARGE/infinite alternatives</td></tr>
                </table></div>
                <p><strong>MCDM Examples:</strong> Selecting an electric route for power transmission (criteria: cost, health, reliability, area importance), selecting the best supplier (criteria: cost, quality, flexibility, delivery time).</p>`
            },
            {
                title: "📐 The Analytical Hierarchy Process (AHP)",
                body: `<p><strong>Developed by Thomas L. Saaty.</strong> AHP breaks complex decisions into a hierarchical structure with at least three levels:</p>
                <ol>
                    <li><strong>Level 1 — Goal:</strong> The main objective (e.g., "Buy a mobile phone")</li>
                    <li><strong>Level 2 — Criteria:</strong> Factors that matter (e.g., Price, Storage, Camera, Looks)</li>
                    <li><strong>Level 3 — Alternatives:</strong> Competing options (e.g., Mobile 1, Mobile 2, Mobile 3)</li>
                </ol>
                <p>Some problems have <strong>Level 3 Sub-criteria</strong> too. Example for buying a car: Goal → Criteria (Performance, Style, Costs) → Sub-criteria (Braking, Acceleration, Maintenance, Initial) → Alternatives (Ford, Chevy, BMW, Mazda).</p>
                <p><strong>Critical Insight:</strong> The problem with simple rating is we assume all criteria have EQUAL weightage, which is not true. Price may matter far more than Looks. AHP uses <strong>pair-wise comparison</strong> to calculate the TRUE weights of each criterion.</p>`
            },
            {
                title: "🔢 The Complete AHP Process (7 Steps)",
                body: `<p><strong>Feynman Note:</strong> Think of AHP as a recipe with 7 steps. Skip one and the cake collapses.</p>
                <ol>
                    <li><strong>Define the problem</strong> and determine the goal.</li>
                    <li><strong>Structure the hierarchy</strong> — Goal at top, criteria in middle, alternatives at bottom.</li>
                    <li><strong>Construct pair-wise comparison matrices</strong> (size n×n) using the Fundamental Scale. There are n(n-1)/2 judgments required. Reciprocals are automatically assigned.</li>
                    <li><strong>Normalize the matrix</strong> — Divide each cell by its column sum.</li>
                    <li><strong>Calculate Criteria Weights (CW)</strong> — Average across each row of the normalized matrix.</li>
                    <li><strong>Calculate Consistency Ratio (CR)</strong> — Verify your judgments aren't contradictory.</li>
                    <li><strong>Repeat</strong> steps 3-6 for all levels in the hierarchy.</li>
                </ol>
                <p><strong>Quick Flow Summary:</strong></p>
                <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:8px;font-family:monospace;font-size:13px;">
                1. Prepare non-normalized pair-wise matrix<br>
                2. Normalize it (cell ÷ column sum)<br>
                3. CW = average of each row<br>
                4. Take non-normalized matrix × CW for each column<br>
                5. Sum each row = Weighted Sum Value (WSV)<br>
                6. Ratio = WSV ÷ CW for each row<br>
                7. λmax = Average of all ratios<br>
                8. CI = (λmax − n) / (n − 1)<br>
                9. CR = CI / RI → <strong>Must be < 0.10</strong>
                </div>`
            },
            {
                title: "📏 Saaty's Fundamental Scale & Random Index",
                body: `<p><strong>Feynman Note:</strong> When comparing two criteria, you express HOW MUCH more important one is than the other on a 1-9 scale. "1" means "they're equal." "9" means "this one is overwhelmingly more important."</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Intensity</th><th>Definition</th><th>Explanation</th></tr>
                <tr><td>1</td><td>Equal Importance</td><td>Two elements contribute equally</td></tr>
                <tr><td>2</td><td>Weak</td><td>Between Equal and Moderate</td></tr>
                <tr><td>3</td><td>Moderate Importance</td><td>Experience slightly favors one</td></tr>
                <tr><td>4</td><td>Moderate Plus</td><td>Between Moderate and Strong</td></tr>
                <tr><td>5</td><td>Strong Importance</td><td>Experience strongly favors one</td></tr>
                <tr><td>6</td><td>Strong Plus</td><td>Between Strong and Very Strong</td></tr>
                <tr><td>7</td><td>Very Strong</td><td>Dominance demonstrated in practice</td></tr>
                <tr><td>8</td><td>Very, Very Strong</td><td>Between Very Strong and Extreme</td></tr>
                <tr><td>9</td><td>Extreme Importance</td><td>Highest possible affirmation</td></tr>
                </table></div>
                <p><strong>Random Index (RI) Table</strong> — used to calculate CR:</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>n</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td></tr>
                <tr><th>RI</th><td>0</td><td>0</td><td>0.58</td><td>0.90</td><td>1.12</td><td>1.24</td><td>1.32</td><td>1.41</td><td>1.45</td></tr>
                </table></div>`
            },
            {
                title: "📊 Consistency Ratio (CR) — Catching Bad Logic",
                body: `<p><strong>Feynman Note:</strong> If you say Apples are better than Bananas, and Bananas better than Cherries, but then say Cherries are better than Apples... your logic is broken! The CR detects this logic failure.</p>
                <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:8px;font-family:monospace;text-align:center;">
                CI = (λmax − n) / (n − 1)<br><br>
                CR = CI / RI<br><br>
                <strong>CR must be < 0.10 (10%)</strong>
                </div>
                <p>If CR ≥ 0.10, the judgments were too contradictory. You must <strong>discard the survey</strong> and redo the pair-wise comparisons with more careful thought.</p>
                <p>If CR < 0.10, the consistency is acceptable and you can proceed with decision making using the calculated criteria weights.</p>`
            },
            {
                title: "📝 Case Study: Green Product Development Strategy",
                body: `<p>A manufacturing organization used AHP to rank factors influencing green product development across the full product life cycle. The hierarchy:</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Main Factor</th><th>Sub-factors</th></tr>
                <tr><td>Design Factor</td><td>Raw material selection, Standards satisfaction, Less weight, Minimum parts</td></tr>
                <tr><td>Production Factor</td><td>Energy conservation, Waste minimisation, Emission reduction, Clean source</td></tr>
                <tr><td>Use Factor</td><td>Longer life, Maintainability, Less pollution, Less consumables</td></tr>
                <tr><td>Disposal Factor</td><td>Recyclability, Easy dismantling, Safety, Energy recovery</td></tr>
                </table></div>
                <p><strong>Pair-wise importance:</strong> Design factor is "strongly preferred" over Use factor (5). Production factor is "moderately to strongly preferred" over Use factor (4). Design factor is "moderately preferred" over Production factor (3).</p>`
            }
        ],
        flashcards: [
            {front: "Who developed the AHP method?", back: "Thomas L. Saaty."},
            {front: "What is MADM vs MODM?", back: "MADM: evaluates predefined, limited alternatives. MODM: evaluates infinite possibilities defined by mathematical constraints."},
            {front: "What is the maximum acceptable Consistency Ratio (CR)?", back: "0.10 (10%). If higher, the judgments were too contradictory and must be redone."},
            {front: "What does a score of 9 mean on Saaty's Fundamental Scale?", back: "Extreme importance of one element over another — the highest possible affirmation."},
            {front: "How do you normalize a pair-wise matrix?", back: "Divide each cell by the sum of its column."},
            {front: "How do you calculate Criteria Weights?", back: "Average the values in each row of the normalized matrix."},
            {front: "What is the formula for Consistency Index (CI)?", back: "CI = (λmax − n) / (n − 1), where n is the number of criteria and λmax is the average of WSV/CW ratios."},
            {front: "What is the Random Index (RI) for n=4?", back: "RI = 0.90"},
            {front: "What are the 4 main factors in the Green Product Development case study?", back: "Design Factor, Production Factor, Use Factor, Disposal Factor."},
            {front: "How many judgments are needed for an n×n pair-wise comparison matrix?", back: "n(n-1)/2 judgments (reciprocals are automatically assigned)."},
            {front: "What is the minimum number of levels in an AHP hierarchy?", back: "Three: Goal (top), Criteria (middle), Alternatives (bottom)."}
        ]
    },

    session5: {
        hero: {
            title: "Environmental Measures & Indicators",
            desc: "Quantifying our ecological footprint, understanding where maximum damage occurs, and classifying the 7 levels of environmental effort from basic end-of-pipe to sustainable development."
        },
        concepts: [
            {
                title: "🌿 Green Products — The Starting Point",
                body: `<p><strong>Feynman Note:</strong> A "green product" isn't just painted green. It's any product designed FROM DAY ONE to reduce environmental impact — recycled materials, easy recycling, no hazardous materials, less packaging.</p>
                <p><strong>Key fact:</strong> Most of a product's environmental impact is determined <strong>in the design phase</strong>. There are no accepted universal standards for what constitutes a "green product," but eco-labeling programs exist. Green Manufacturing = intersection of product development + manufacturing practices + environmental concerns.</p>`
            },
            {
                title: "📏 Performance Measures — Why We Measure",
                body: `<p><strong>The Golden Rule:</strong> <em>"If you cannot measure it, you cannot manage it, and then you cannot improve upon it."</em></p>
                <p>Performance measures are used to compare performance across organizations, plants, departments, teams, and individuals. They are prerequisites for continuous improvement.</p>
                <p><strong>5 Approaches for Identifying Performance Measures:</strong></p>
                <ol>
                    <li><strong>Environmental Scanning:</strong> Ongoing tracking of internal/external trends. Create key environmental indicators — internal, external, qualitative, and quantitative.</li>
                    <li><strong>Industry Structure Analysis:</strong> Using Porter's Five Forces (threat of new entrants, bargaining power of buyers, bargaining power of suppliers, threat of substitutes, industry competition).</li>
                    <li><strong>Industrial Expert Opinion</strong></li>
                    <li><strong>Competitor Analysis</strong></li>
                    <li><strong>Assessment of Internal Feelings/Judgments</strong> regarding the company</li>
                </ol>`
            },
            {
                title: "⚖️ Environmental Load vs. Environmental Impact",
                body: `<p><strong>Feynman Note:</strong> Think of a bullet. Firing the gun is the <em>Load</em>. Hitting the target is the <em>Impact</em>. The load is the action; the impact is the consequence. Note the similarity with mechanical loading → stresses → strains → failures.</p>
                <ul>
                    <li><strong>Environmental Load:</strong> The burden put ON the environment — removing trees/water, dumping waste, extracting resources.</li>
                    <li><strong>Environmental Impact:</strong> The actual CHANGE caused — global warming, species extinction, acid rain, ozone depletion.</li>
                </ul>
                <p><strong>Important:</strong> A unifying measure of environmental load and impact (for engineering purposes) does NOT exist because of the diversity of opinions. Technical systems convert matter, energy, and information into more useful forms — but unwanted consumptions and emissions occur as well.</p>`
            },
            {
                title: "🔌 Real-World Impact Numbers",
                body: `<p><strong>Feynman Note:</strong> These aren't abstract numbers — they're the planet's vital signs, and they're alarming.</p>
                <p><strong>Refrigerators:</strong> An average 3-star refrigerator consumes ~5,000 kWh during its lifetime and produces ~2,400 kg of CO₂. Assessment shows <strong>90%+ of its total energy</strong> is consumed during the USE phase (not manufacturing!).</p>
                <p><strong>Computers:</strong></p>
                <ul>
                    <li>If workstation growth continues, a new power plant must be built every 5 years in India</li>
                    <li>All computers worldwide consume as much energy as <strong>all of Brazil</strong> (World Watch Institute)</li>
                    <li>A one-story "server farm" consumes as much electricity as a <strong>20-story office building</strong></li>
                </ul>
                <p><strong>Paper:</strong> Each German citizen uses ~200 kg/year; India/China ~13-15 kg. Recycling 1 ton of paper saves: <strong>17 trees</strong>, 24,000 gallons of water, 64% less energy, 74% less air pollution, creates 5x more jobs vs virgin pulp.</p>
                <p><strong>Resources:</strong> As much fresh water withdrawn in the last 30 years as in the last 3 centuries. 160 billion m³ groundwater overdraft/year globally.</p>
                <p><strong>Transport emissions:</strong> Diesel = 12 kg CO₂e/gallon, Gasoline = 10.5, Propane = 8.5, Natural Gas = 1.5 kg CO₂e/m³.</p>`
            },
            {
                title: "✏️ The 80-90% Design Rule",
                body: `<p><strong>Crucial Metric:</strong> 80-90% of a product's entire lifelong environmental impact is locked in <strong>during the initial design phase!</strong> Once the blueprint is signed, the materials, assembly energy, and end-of-life disposal methods are permanently fixed.</p>
                <p><strong>EPA's View — Environmental requirements should minimize:</strong> Raw materials consumption, energy consumption, waste generation, health & safety risks, ecological degradation.</p>
                <p><strong>OTA (Office of Technology Assessment) — 3 Guiding Principles:</strong></p>
                <ol>
                    <li><strong>Identify the root problem</strong> and define it clearly — tradeoffs between problems must be considered carefully</li>
                    <li><strong>Give designers maximum flexibility</strong> consistent with solving the problem — strict regulations have adverse effects</li>
                    <li><strong>Encourage a systems approach</strong> to green design — look at the big picture, not just the component (e.g., German automakers rethinking entire car production & disposal ecology)</li>
                </ol>`
            },
            {
                title: "🌲 The 7 Levels of Environmental Effort",
                body: `<p><strong>Feynman Note:</strong> Think of these as a ladder. Level 1 is mopping up the spill. Level 7 is redesigning civilization so spills never happen.</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Level</th><th>Approach</th><th>Scope</th><th>Focus</th></tr>
                <tr><td>1</td><td>Environmental Engineering</td><td>Single life-cycle stage</td><td>End-of-pipe contaminant management (after pollution created)</td></tr>
                <tr><td>2</td><td>Pollution Prevention</td><td>Single life-cycle stage</td><td>Eliminate pollutants from existing products/processes</td></tr>
                <tr><td>3</td><td>Env. Conscious Design & Mfg.</td><td>Complete product life-cycle</td><td>Holistic product view across all stages</td></tr>
                <tr><td>4</td><td>Design for Environment (DFE)</td><td>Complete product life-cycle</td><td>Systematic design for env/health/safety objectives</td></tr>
                <tr><td>5</td><td>Life Cycle Design</td><td>Complete product life-cycle</td><td>All life-cycle stages considered holistically</td></tr>
                <tr><td>6</td><td>Industrial Ecology</td><td>Beyond single product life-cycles</td><td>Multiple PLCs interact; companies share waste as input</td></tr>
                <tr><td>7</td><td>Sustainable Development</td><td>Society-wide</td><td>Economic growth in harmony with environment — the ultimate goal</td></tr>
                </table></div>
                <p><strong>Three classes of approaches:</strong></p>
                <ul>
                    <li>Those applied within a single PLC focusing on <strong>specific life-cycle stages</strong> (Levels 1-2)</li>
                    <li>Those covering a <strong>complete product life-cycle</strong> (Levels 3-5)</li>
                    <li>Those that go <strong>beyond single product life-cycles</strong> (Levels 6-7)</li>
                </ul>
                <p><strong>Warning about DFX approaches:</strong> Focusing too much on one specific aspect (e.g., Design for Recycling) may negatively affect other aspects, making the product LESS environmentally friendly as a whole.</p>`
            }
        ],
        flashcards: [
            {front: "When is 80-90% of a product's environmental impact permanently fixed?", back: "During the early engineering/design phase."},
            {front: "What is an Environmental 'Load'?", back: "The physical burden placed on the environment (e.g., extracting resources, emitting toxic gas)."},
            {front: "What is an Environmental 'Impact'?", back: "The real-world consequence of a load (e.g., climate change, loss of biodiversity, acid rain)."},
            {front: "How many trees are saved by recycling 1 ton of paper?", back: "17 trees, plus 24,000 gallons of water, 64% less energy, 74% less air pollution."},
            {front: "What % of a refrigerator's lifetime energy is consumed during the USE phase?", back: "More than 90%."},
            {front: "What are Porter's Five Forces?", back: "Threat of new entrants, bargaining power of buyers, bargaining power of suppliers, threat of substitutes, industry competitors."},
            {front: "What is Level 7 on the Classification of Environmental Efforts?", back: "Sustainable Development — economic growth in harmony with the environment, the ultimate goal."},
            {front: "What are the 3 OTA Guiding Principles for green design policy?", back: "1) Identify root problem clearly, 2) Give designers maximum flexibility, 3) Encourage a systems approach."},
            {front: "All computers worldwide consume as much energy as which country?", back: "Brazil (World Watch Institute calculation)."},
            {front: "What are the 5 approaches for identifying performance measures?", back: "Environmental scanning, Industry structure analysis, Industrial expert opinion, Competitor analysis, Internal assessment."}
        ]
    },

    session6: {
        hero: {
            title: "Pollution Prevention & Waste Management",
            desc: "Analyzing pollution prevention history, India's legal framework, the mathematics of mass balancing, and the Dow WRAP strategy for systematic waste reduction."
        },
        concepts: [
            {
                title: "📜 Pollution Prevention — History",
                body: `<p><strong>Feynman Note:</strong> In the 1960s, America's rivers were so polluted some literally caught fire. That shock led to the creation of the US EPA in 1970 under President Nixon. The lesson: when the mess gets bad enough, laws follow.</p>
                <ul>
                    <li>US regulations require pollution prevention programs for companies emitting hazardous substances</li>
                    <li>Laws mandate methods to safely discharge chemicals and handle spills</li>
                    <li>EPA undertakes Brownfield programs (cleaning up contaminated industrial sites)</li>
                </ul>`
            },
            {
                title: "🇮🇳 India's Environmental Constitution (42nd Amendment, 1976)",
                body: `<p><strong>India was the FIRST country in the world</strong> to constitutionally safeguard the environment.</p>
                <p>The amendment imposed a duty to "endeavor to protect and improve the environment and to safeguard the forests and wildlife of the country." It imposes a duty on <strong>every Indian citizen</strong> "to protect and improve the natural environment including forests, lakes, rivers, and wildlife, and to have compassion for living creatures."</p>
                <p><strong>Environment Protection Act (1986) Definition:</strong> Environment includes "the inter-relationship which exists among and between water, air, and land and human beings, other living creatures, plants, micro-organism and property."</p>
                <p><strong>Major Indian Pollution Laws:</strong></p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>#</th><th>Law</th><th>Year</th></tr>
                <tr><td>1</td><td>Water (Prevention & Control of Pollution) Act</td><td>1974</td></tr>
                <tr><td>2</td><td>Water (Prevention & Control of Pollution) Cess Act</td><td>1977</td></tr>
                <tr><td>3</td><td>Air (Prevention & Control of Pollution) Act</td><td>1981</td></tr>
                <tr><td>4</td><td>Environment (Protection) Act</td><td>1986</td></tr>
                <tr><td>5</td><td>Hazardous Waste (Management & Handling) Rules</td><td>1989</td></tr>
                <tr><td>6</td><td>Public Liability Insurance Act</td><td>1991</td></tr>
                <tr><td>7</td><td>National Environment Tribunal Act</td><td>1995</td></tr>
                <tr><td>8</td><td>Chemical Accidents Rules</td><td>1996</td></tr>
                <tr><td>9</td><td>Bio-Medical Waste Rules</td><td>1998</td></tr>
                <tr><td>10</td><td>Recycled Plastics Rules</td><td>1999</td></tr>
                <tr><td>11</td><td>Noise Pollution Rules</td><td>2000</td></tr>
                </table></div>`
            },
            {
                title: "♻️ Waste Reduction — What Is & What Isn't",
                body: `<p><strong>Definition:</strong> Any activity that <strong>REDUCES or ELIMINATES</strong> the generation of waste <strong>AT THE SOURCE</strong>.</p>
                <p><strong>Waste reduction can be achieved by changing:</strong></p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Category</th><th>Options</th></tr>
                <tr><td>Good Operating Practices</td><td>Waste minimization programs, management practices, material handling/inventory, loss prevention, waste segregation, cost accounting, production scheduling</td></tr>
                <tr><td>Technology Changes</td><td>Production process, equipment/layout/piping, automation, operating conditions (flow rates, temperatures, pressures, residence times)</td></tr>
                <tr><td>Input Material Changes</td><td>Material purification, material substitution</td></tr>
                <tr><td>Product Changes</td><td>Product substitution, product conservation, product composition</td></tr>
                <tr><td>Use and Reuse</td><td>Return material to originating process or to another process as input</td></tr>
                <tr><td>Recycling Types</td><td>In-process (metal shavings re-melted), In-line (grain mash → animal feed), Closed-loop (solvents recycled)</td></tr>
                </table></div>
                <p><strong>⚠️ What is NOT Waste Reduction:</strong></p>
                <ul>
                    <li><strong>Dilution</strong> — spreads the same toxin over a wider area</li>
                    <li><strong>Dewatering</strong> — removes water but not the pollutant</li>
                    <li><strong>Evaporation</strong> — just changes the form</li>
                    <li>Waste burning in industrial furnaces</li>
                    <li>Waste shifting / off-site recycling</li>
                    <li>Any other end-of-pipeline management</li>
                </ul>`
            },
            {
                title: "⚖️ The Materials Balance Equation",
                body: `<p><strong>Feynman Note:</strong> Physics says matter cannot disappear. If you feed 1,000 kg of chemicals into a machine, exactly 1,000 kg must come out. If the final product only weighs 800 kg, then 200 kg MUST have escaped as waste.</p>
                <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:8px;font-family:monospace;text-align:center;">
                Raw Material Input = Final Product + Air Emissions + Wastewater + Solid Waste
                </div>
                <p><strong>Worked Example:</strong></p>
                <ul>
                    <li>Raw material = Mineral spirits, 25 kg/month used</li>
                    <li>Product = 0 kg (none remains in final product)</li>
                    <li>Spent solvent = 15 kg/month (wastewater/hazardous)</li>
                    <li>Therefore air emissions = 25 − 0 − 15 = <strong>10 kg/month</strong></li>
                    <li>Annual: Air = 120 kg/year, Hazardous waste = 180 kg/year</li>
                </ul>
                <p><strong>Assessment flow:</strong> Process takes raw materials → produces products + air emissions + solid/hazardous waste + wastewater discharges. Describe each waste: Is it air, wastewater, sludge, liquid, mixed, hazardous? How much per year?</p>`
            },
            {
                title: "⚡ The Dow WRAP Strategy (Case Study)",
                body: `<p><strong>WRAP = Waste Reduction Always Pays.</strong> Dow takes a balanced approach with a focused effort on source reduction and recycling.</p>
                <p><strong>Waste Management Hierarchy (Priority Order):</strong></p>
                <ol>
                    <li><strong>Source Reduction (Best):</strong> Don't make the waste in the first place</li>
                    <li><strong>Recycling:</strong> Reuse what you made</li>
                    <li><strong>Treatment:</strong> Neutralize the danger (biological/chemical treatment, incineration)</li>
                    <li><strong>Land Disposal (Worst):</strong> Just bury it — absolute last resort</li>
                </ol>
                <p><strong>WRAP Program's 7 Broad Goals:</strong></p>
                <ol>
                    <li>Reduce waste to the environment</li>
                    <li>Give recognition for excellence</li>
                    <li>Develop a pollution prevention mentality</li>
                    <li>Provide support for pollution prevention projects</li>
                    <li>Measure and track progress</li>
                    <li>Strive for continuous improvement</li>
                    <li>Reduce long-term costs</li>
                </ol>
                <p><strong>WRAP Implementation (Iterative Process):</strong> 1) Inventory all process losses to air/water/land → 2) Identify sources → 3) Prioritize reduction efforts → 4) Allocate resources → 5) Document progress → 6) Communicate internally & externally → 7) Plan future reductions.</p>`
            },
            {
                title: "📋 Pollution Prevention Assessment (PPA) Procedure",
                body: `<p><strong>EPA Waste Minimization Opportunity Assessment Manual</strong> outlines a 3-phase approach:</p>
                <p><strong>Phase 0 — Planning & Organization:</strong> Get management commitment, set goals, organize task force.</p>
                <p><strong>Phase 1 — Assessment:</strong> Collect process/facility data → prioritize targets → select assessment teams → review data & inspect sites → generate options → screen & select options.</p>
                <p><strong>Phase 2 — Feasibility Analysis:</strong></p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Technical Evaluation Criteria</th><th>Economic Evaluation</th></tr>
                <tr><td>Technical reliability</td><td>Fixed capital cost (design, purchase, install)</td></tr>
                <tr><td>System safety</td><td>Working capital, permits, training, start-up</td></tr>
                <tr><td>Product quality maintenance</td><td>Reduction in waste treatment/storage/disposal costs</td></tr>
                <tr><td>Space requirements</td><td>Raw material cost savings</td></tr>
                <tr><td>Compatibility with existing systems</td><td>Insurance & liability savings</td></tr>
                <tr><td>Downtime for installation</td><td>Product quality changes (cost/savings)</td></tr>
                <tr><td>Special expertise needed</td><td>Utility changes</td></tr>
                <tr><td>Labour & utility requirements</td><td>Revenue from marketable by-products</td></tr>
                </table></div>
                <p><strong>Phase 3 — Implementation:</strong> Justify projects → obtain funding → install equipment → implement procedures → evaluate performance.</p>
                <p><strong>Warning:</strong> Violation of environmental regulations may result in <strong>shut-down and criminal penalties</strong>.</p>`
            }
        ],
        flashcards: [
            {front: "What is the Materials Balance Equation?", back: "Input = Product + Air Emissions + Wastewater + Solid Waste. Matter cannot disappear."},
            {front: "What did the Indian 42nd Amendment mandate?", back: "It made environmental protection a constitutional duty for both the State and every citizen (1976). India was the FIRST country to do this."},
            {front: "What is the highest priority in the Dow WRAP hierarchy?", back: "Source Reduction (preventing waste before it's created). The order is: Source Reduction → Recycling → Treatment → Land Disposal."},
            {front: "Why is Dilution NOT waste reduction?", back: "Dilution just spreads the exact same amount of toxin over a wider area; it only reduces concentration, not generation."},
            {front: "When was the US EPA formed and why?", back: "1970 under President Nixon — because US pollution had become too high to bear in some locations (rivers literally caught fire)."},
            {front: "What are the 3 phases of the PPA procedure?", back: "Planning & Organization → Assessment (data collection, option generation) → Feasibility Analysis (technical & economic evaluation) → Implementation."},
            {front: "Name 3 types of industrial recycling.", back: "In-process (metal shavings re-melted), In-line (grain mash → animal feed), Closed-loop (solvents recycled)."},
            {front: "What are the 7 goals of Dow's WRAP program?", back: "Reduce waste, give recognition, develop PP mentality, provide support, measure/track progress, continuous improvement, reduce costs."},
            {front: "What year was India's Environment Protection Act passed?", back: "1986 — it defined environment as the inter-relationship between water, air, land, living creatures, and property."},
            {front: "What 5 categories can waste reduction changes be made in?", back: "Operating practices, Technology changes, Input material changes, Product changes, Use & reuse."}
        ]
    },

    session7: {
        hero: {
            title: "Design for Environment (DFE)",
            desc: "Integrating environmental objectives directly into the engineering product lifecycle. Understanding the MET Matrix, Eco-Design strategies, and Life Cycle Assessment."
        },
        concepts: [
            {
                title: "🌍 Environmental Concerns Linked to Manufacturing",
                body: `<p><strong>Feynman Note:</strong> Every single thing a factory does has an environmental consequence. Here's the complete map:</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>Environmental Concern</th><th>Manufacturing Linkage</th></tr>
                <tr><td>Global Climate Change</td><td>Greenhouse gas emissions from direct/indirect energy use, landfill gases</td></tr>
                <tr><td>Acid Deposition</td><td>Sulfur and NO₂ emissions from smelting and fossil fuels</td></tr>
                <tr><td>Human Organism Damage</td><td>Emission of toxins, carcinogens — heavy metals, acids, solvents, coal burning</td></tr>
                <tr><td>Water Availability & Quality</td><td>Water usage and discharges — cooling and cleaning use</td></tr>
                <tr><td>Depletion of Fossil Fuels</td><td>Electricity and direct fossil fuel usage (power, heating, reducing agents)</td></tr>
                <tr><td>Loss of Biodiversity</td><td>Land use, water usage, acid deposition, thermal pollution</td></tr>
                <tr><td>Stratospheric Ozone Depletion</td><td>CFCs, HCFCs, refrigerants used in foaming operations</td></tr>
                <tr><td>Land Use Patterns</td><td>Land for mining, growing bio-materials, manufacturing, waste disposal</td></tr>
                <tr><td>Depletion of Non-Fossil Resources</td><td>Materials usage and waste</td></tr>
                </table></div>`
            },
            {
                title: "📐 What is DFE?",
                body: `<p><strong>DFE considers the environmental aspects in EACH STAGE of the product development process,</strong> striving to achieve products with the lowest possible environmental impact throughout their entire life cycle.</p>
                <p><strong>Dewberry & Goggin (1996):</strong> "DFE is an approach to design where all the environmental impacts of a product are considered over its entire product life."</p>
                <p><strong>Fiksel (1996):</strong> "Systematic consideration of design performance with respect to environmental, health, and safety objectives over the full product and process life-cycle."</p>
                <p><strong>DFE combines:</strong> Disassembly, recovery, recyclability, regulatory compliance, disposition, health & safety impact, and hazardous material minimization. It covers ALL life cycle phases: material extraction → manufacturing → transportation → usage → end-of-life.</p>
                <p><strong>Key Requirements:</strong></p>
                <ul>
                    <li>Must occur <strong>early in design phase</strong> — before manufacturing decisions are committed</li>
                    <li>Requires commitment from <strong>upper and mid-level management</strong></li>
                    <li>Needs <strong>cross-functional interaction</strong> (design, manufacturing, marketing, sales, accounting)</li>
                    <li>Requires coordination of environmental impact metrics, data management, design optimization, and cost assessments</li>
                </ul>`
            },
            {
                title: "🏭 Why DFE? The 1:20 Waste Ratio",
                body: `<p><strong>Feynman Note:</strong> The hidden iceberg of manufacturing. For every 1 kilogram of finished product sitting on a store shelf, <strong>20 kilograms of solid waste</strong> were generated behind the scenes cutting, mining, and assembling it.</p>
                <p><strong>Reminder:</strong> Only 6% of material flow becomes the actual product; 94% becomes waste (Paul Hawken). And 80% of products are discarded after single use!</p>
                <p><strong>Why DFE matters:</strong></p>
                <ul>
                    <li>Products make substantial impact on the environment (1:20 waste ratio)</li>
                    <li>Products for global markets NEED to be eco-friendly (strict environmental laws)</li>
                    <li>Product design can play a crucial role: <strong>80-90% of product cost is committed during design</strong></li>
                    <li>We need methods for estimating and reducing environmental impact DURING design</li>
                </ul>`
            },
            {
                title: "♻️ Product Life Cycle & Total Materials Cycle",
                body: `<p><strong>Total Materials Cycle:</strong> Earth → Mine/Drill/Harvest (ore, coal, wood, oil) → Extract/Refine/Process (metals, chemicals, paper, plastics) → Design & Production → Use & Service → Dispose/Recycle → back to Earth.</p>
                <p><strong>Product Life Cycle Stages:</strong></p>
                <ol>
                    <li><strong>Product Development</strong> — concept and design</li>
                    <li><strong>Raw Material</strong> — sourcing and extraction</li>
                    <li><strong>Production</strong> — manufacturing the goods</li>
                    <li><strong>Distribution</strong> — shipping goods to market</li>
                    <li><strong>Consumption/Operation</strong> — use by customer</li>
                    <li><strong>Scrap/Recovery</strong> — end-of-life recycling or disposal</li>
                </ol>
                <p>Both flows of goods AND flows of information move through this cycle. The waste generated at each stage must be tracked and minimized.</p>`
            },
            {
                title: "🎨 8 Eco-Design Strategies",
                body: `<p><strong>Feynman Note:</strong> Eco-design is designing a product to limit its environmental impact throughout its lifecycle using a multi-criteria approach (atmosphere, water, energy, non-renewable resources).</p>
                <div class="info-table-wrap"><table class="info-table">
                <tr><th>#</th><th>Strategy</th><th>Example</th></tr>
                <tr><td>1</td><td>Reduce number of different materials; choose most appropriate</td><td>Use one type of plastic instead of five</td></tr>
                <tr><td>2</td><td>Reduce environmental impact of production phase</td><td>Use clean energy in factory</td></tr>
                <tr><td>3</td><td>Optimize distribution phase</td><td>IKEA flat-packing: fit more on one truck</td></tr>
                <tr><td>4</td><td>Reduce environmental impact of use phase</td><td>Energy-efficient appliances (less kWh)</td></tr>
                <tr><td>5</td><td>Extend useful lifespan of product</td><td>Modular design allowing upgrades</td></tr>
                <tr><td>6</td><td>Simplify disassembly of product</td><td>Snap-fit instead of glue/weld</td></tr>
                <tr><td>7</td><td>Design for reuse and remanufacturing</td><td>Caterpillar engine remanufacturing program</td></tr>
                <tr><td>8</td><td>Design for recycling</td><td>Mark all plastics with recycling codes</td></tr>
                </table></div>`
            },
            {
                title: "📊 The MET Matrix",
                body: `<p><strong>Feynman Note:</strong> The MET Matrix is like a doctor's full body scan for your product. It checks three vital signs (Material, Energy, Toxicity) across every stage of the product's life — from raw materials to the landfill.</p>
                <p><strong>What it is:</strong> A lifecycle assessment tool used during early design ideation (or concept development) to analyze a product's impact on the environment.</p>
                <p><strong>Three Pillars:</strong></p>
                <ul>
                    <li><strong>Materials (M):</strong> Weight, rarity, recyclability of physical materials + CONSUMABLES needed</li>
                    <li><strong>Energy (E):</strong> Power consumed to manufacture, ship, and operate the product (kWh)</li>
                    <li><strong>Toxicity (T):</strong> CO₂ emissions, chemical runoff, heavy metal leeching (CO₂e — carbon dioxide equivalent)</li>
                </ul>
                <p><strong>Starting Point:</strong> A product idea, product concept, or existing product.</p>
                <p><strong>Expected Outcome:</strong> A good understanding of the product's environmental impact in terms of materials, energy, and toxic emissions — leading to new insights for improvement.</p>
                <p><strong>Procedure:</strong></p>
                <ol>
                    <li>Define what belongs to the product system (include CONSUMABLES needed for manufacturing!)</li>
                    <li><strong>Functional Analysis:</strong> Discuss functionality, weak/strong aspects, actual lifetime, energy consumption</li>
                    <li>Dismantle the product — weigh sub-assemblies, identify materials & connections</li>
                    <li>Fill in the MET matrix across all life cycle stages</li>
                </ol>
                <p>The MET matrix can also be used to analyze <strong>competitor products</strong> for competitive advantage.</p>`
            },
            {
                title: "📝 MET Matrix Application Examples",
                body: `<p><strong>Example 1 — Chemical Detector (per 1000 pieces):</strong> Track materials (plastics, metals, electronics), energy (kWh for manufacturing, transport, use), and toxicity (CO₂e emissions) across all stages.</p>
                <p><strong>Example 2 — Veromatic Professional Coffee Machine:</strong> The MET matrix revealed that the USE phase had the highest environmental impact because of consumables (filters, cleaning tablets, electricity for heating water) — NOT the manufacturing of the machine itself. This insight redirected design effort toward reducing use-phase impact.</p>
                <p><strong>Key Insight:</strong> A product's impact isn't just the physical chassis — it's every chemical, filter, and power unit it forces the user to consume over its lifetime. The MET Matrix makes this invisible cost visible.</p>`
            }
        ],
        flashcards: [
            {front: "What does DFE stand for?", back: "Design for Environment — systematic consideration of environmental, health, and safety objectives over the full product and process life-cycle."},
            {front: "What is the typical ratio of Final Product Mass to Waste Mass?", back: "1:20 — for every 1 unit of product, 20 units of waste were generated."},
            {front: "What are the 3 pillars of the MET Matrix?", back: "Material (weight, rarity, recyclability), Energy (kWh consumed), Toxicity (CO₂e, chemical runoff)."},
            {front: "What Eco-Design strategy involves flat-packing (IKEA)?", back: "Optimize Distribution — allows more products per truck, cutting fuel and emissions."},
            {front: "What did the Veromatic coffee machine MET analysis reveal?", back: "The USE phase had highest impact due to consumables (filters, tablets, electricity), not manufacturing."},
            {front: "Name the 5 stages in the Product Life Cycle.", back: "Product Development → Raw Material → Production → Distribution → Consumption/Operation → Scrap/Recovery."},
            {front: "What is the starting point for a MET Matrix?", back: "A product idea, product concept, or existing product."},
            {front: "Who defined DFE as examining environmental impacts over entire product life?", back: "Dewberry and Goggin (1996)."},
            {front: "List all 8 Eco-Design strategies.", back: "1) Reduce materials, 2) Reduce production impact, 3) Optimize distribution, 4) Reduce use-phase impact, 5) Extend lifespan, 6) Simplify disassembly, 7) Design for reuse/remanufacturing, 8) Design for recycling."},
            {front: "Why must DFE involve cross-functional teams?", back: "It's a complex multi-disciplinary activity requiring design, manufacturing, marketing, sales, and accounting to coordinate on environmental metrics, data, and cost trade-offs."},
            {front: "What are the 9 environmental concerns linked to manufacturing?", back: "Climate change, acid deposition, human organism damage, water availability, fossil fuel depletion, biodiversity loss, ozone depletion, land use patterns, non-fossil resource depletion."}
        ]
    }
};

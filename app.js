/* ============================================
   SUSTAINABLE MANUFACTURING HUB — APP.JS
   Core + Data + Rendering + Games
   ============================================ */

// ---- PROGRESS STATE ----
const state = {
    currentSection: 'dashboard',
    progress: JSON.parse(localStorage.getItem('sm_progress') || '{}'),
    quizScores: JSON.parse(localStorage.getItem('sm_scores') || '{}'),
    streak: parseInt(localStorage.getItem('sm_streak') || '0'),
    lastVisit: localStorage.getItem('sm_lastVisit') || '',
    flashcardMastered: JSON.parse(localStorage.getItem('sm_flashcards') || '{}')
};
function saveState(){localStorage.setItem('sm_progress',JSON.stringify(state.progress));localStorage.setItem('sm_scores',JSON.stringify(state.quizScores));localStorage.setItem('sm_streak',state.streak);localStorage.setItem('sm_lastVisit',new Date().toDateString());localStorage.setItem('sm_flashcards',JSON.stringify(state.flashcardMastered));}
function getP(id){return state.progress[id]||0;}
function setP(id,v){state.progress[id]=Math.min(100,Math.max(getP(id),v));saveState();updateSidebarProgress();}

// Check streak
(function(){const today=new Date().toDateString();const last=state.lastVisit;if(last){const d1=new Date(last),d2=new Date(today),diff=Math.floor((d2-d1)/(1000*60*60*24));if(diff===1)state.streak++;else if(diff>1)state.streak=1;}else{state.streak=1;}saveState();})();

const sessions=[
{id:'session1',icon:'🌱',title:'Intro to Sustainable Mfg',subtitle:'Concepts, Definitions, and Scope'},
{id:'session2',icon:'♻️',title:'Lean & Sust. Mfg',subtitle:'Green Lean Synergy, Process Optimization'},
{id:'session3',icon:'🌍',title:'Sust. Mfg Deep Dive',subtitle:'Energy, Materials, Environment'},
{id:'session4',icon:'⚖️',title:'MCDM - AHP',subtitle:'Multi-Criteria Decision Making Models'},
{id:'session5',icon:'📊',title:'Measures',subtitle:'Metrics, KPI, Evaluation'},
{id:'session6',icon:'🏭',title:'Pollution Prev. & WM',subtitle:'Waste Management, Source Reduction'},
{id:'session7',icon:'📐',title:'Design for Env',subtitle:'DFE Methodologies, Life Cycle Assessment'}
];

// ---- QUIZ DATA ----
const quizData={
session1:[
{q:"What is the primary definition of Sustainable Manufacturing?",opts:["Manufacturing that never stops","Creating products using processes that minimize negative environmental impacts, conserve energy, and are safe for employees and communities","Prioritizing profit over environmental concerns","Producing exclusively biodegradable products"],ans:1,exp:"Sustainable manufacturing balances environmental, social, and economic impacts while creating products."},
{q:"What are the three pillars of the Triple Bottom Line (TBL)?",opts:["People, Planet, Profit","Price, Product, Promotion","Planning, Production, Packaging","Quality, Cost, Delivery"],ans:0,exp:"The TBL framework dictates that companies must focus on social (People), environmental (Planet), and economic (Profit) outcomes."},
{q:"Which of the following is NOT a pillar of Sustainable Manufacturing?",opts:["Economic Viability","Environmental Conservation","Social Responsibility","Planned Obsolescence"],ans:3,exp:"Planned obsolescence is the opposite of sustainability; it intentionally limits a product's lifespan to force repurchasing."},
{q:"What does LCA stand for in the context of sustainability?",opts:["Local Carbon Assessment","Life Cycle Assessment","Length of Consumer Action","Lean Cost Analysis"],ans:1,exp:"Life Cycle Assessment evaluates the environmental impact of a product from cradle to grave."},
{q:"What is the core goal of a 'Circular Economy'?",opts:["To sell products globally","To design out waste and pollution by keeping products and materials in continuous use","To increase the speed of the assembly line","To rely entirely on solar power"],ans:1,exp:"A circular economy replaces the 'take-make-dispose' model with a closed-loop system of perpetual reuse."}
],
session2:[
{q:"What is the core objective of Lean Manufacturing?",opts:["To make products heavier","To systematically eliminate waste (Muda) and improve flow without sacrificing productivity","To ignore customer needs","To maximize inventory levels"],ans:1,exp:"Lean focuses on eliminating anything that does not add value to the customer."},
{q:"How does 'Lean Waste' differ from 'Green Waste'?",opts:["They are exactly the same","Lean waste is non-value-added time/effort to the customer; Green waste is unnecessary environmental extraction/pollution","Lean waste is only about money","Green waste only applies to gardening"],ans:1,exp:"Lean focuses on customer value and efficiency; Green focuses on ecological preservation."},
{q:"Which concept involves companies co-locating so that the waste of one factory becomes the raw material for another?",opts:["Industrial Ecology (Eco-Industrial Parks)","Corporate Espionage","Linear Manufacturing","Mass Customization"],ans:0,exp:"Like a natural ecosystem, Industrial Ecology creates closed-loop resource sharing between different industries (e.g., Kalundborg)."},
{q:"What is an 'End-of-Pipe' solution?",opts:["Preventing pollution before it is created","Treating or filtering pollution AFTER it has already been generated","A plumbing strategy","Designing products for disassembly"],ans:1,exp:"End-of-pipe solutions (like smoke scrubbers) are reactive, whereas pollution prevention is proactive."},
{q:"Which of the following describes the 'Hidden Cost of Stuff'?",opts:["Taxes added at the register","The invisible ecological damage and resource extraction required to make a product that isn't reflected in its retail price","Shipping fees","Marketing budgets"],ans:1,exp:"A $5 t-shirt has a massive 'hidden cost' in water usage, pesticide pollution, and carbon emissions during transport."}
],
session3:[
{q:"Which production paradigm emerged around the year 2000?",opts:["Craft Production","Flexible Production","Mass Customization","Sustainable Production"],ans:2,exp:"Mass Customization combined lean principles with dynamic customer choice."},
{q:"What does the European WEEE Directive mandate?",opts:["Free internet for all","Companies must establish offshore factories","Manufacturers are legally and financially responsible for the recycling and disposal of their electronic waste","All electronics must be painted green"],ans:2,exp:"WEEE enforces Extended Producer Responsibility (EPR) to stop enormous electronic waste dumping."},
{q:"What does Extended Producer Responsibility (EPR) mean?",opts:["The factory workers are responsible for selling the product","The consumer must pay a tax to throw away trash","The manufacturer remains financially/legally responsible for the product's environmental impact at the end of its useful life","Producers must extend warranties to 10 years"],ans:2,exp:"EPR forces companies to design easier-to-recycle products, since they have to pay for the final recycling themselves."},
{q:"What is the maximum tolerance level for Cadmium in electronics under WEEE?",opts:["1.0%","0.1%","0.01%","5.0%"],ans:2,exp:"Due to extreme toxicity, Cadmium is strictly capped at 0.01%, while Lead and Mercury are capped at 0.1%."},
{q:"What does the 'crossed-out wheeled bin' symbol indicate on a product?",opts:["It is waterproof","The product must NOT be disposed of in standard municipal trash and requires separate WEEE collection","It is made of recycled plastic","Do not use near roads"],ans:1,exp:"This mandatory logo educates consumers to keep hazardous E-waste out of normal landfills."}
],
session4:[
{q:"Who originally developed the Analytical Hierarchy Process (AHP)?",opts:["Henry Ford","Noriaki Kano","Thomas L. Saaty","Genrich Altshuller"],ans:2,exp:"Thomas L. Saaty developed AHP to help make complex criteria decisions using mathematics."},
{q:"What is the fundamental difference between MADM and MODM?",opts:["No difference","MADM evaluates a limited, predefined set of alternatives; MODM evaluates an infinitely large set defined by constraints","MADM is for computers, MODM is for humans","MODM doesn't use math"],ans:1,exp:"Multi Attribute (MADM) compares things like 3 specific cars. Multi Objective (MODM) solves for endless theoretical possibilities."},
{q:"In an AHP pair-wise matrix, what does a score of '9' mean?",opts:["Absolute failure","Equal importance","Moderate importance","Extreme importance of one element over another"],ans:3,exp:"The 1-9 Fundamental Scale peaks at 9, meaning one criteria is overwhelmingly more important than the other."},
{q:"How do you 'Normalize' a pair-wise comparison matrix in AHP?",opts:["Multiply everything by 100","Delete the negative numbers","Divide each individual cell by the total sum of that column","Add all rows together"],ans:2,exp:"Normalization converts the raw comparative numbers into actual percentage weights that sum to 1.0 (100%)."},
{q:"What is the absolute maximum acceptable Consistency Ratio (CR) in an AHP model?",opts:["0.01 (1%)","0.10 (10%)","0.50 (50%)","1.00 (100%)"],ans:1,exp:"If CR exceeds 0.10, the human judgments were too contradictory (e.g., A>B, B>C, but C>A) and the survey must be discarded."}
],
session5:[
{q:"When is the vast majority (80-90%) of a product's lifelong environmental impact permanently locked in?",opts:["During shipping","During end-of-life disposal","During the early product design phase","During manufacturing"],ans:2,exp:"Once the design is finalized, the materials, assembly methods, and energy requirements are mostly fixed."},
{q:"What is the difference between 'Environmental Load' and 'Environmental Impact'?",opts:["They are synonyms","Load is the burden put onto the environment (e.g. dumping CO2); Impact is the resulting ecological change (e.g. climate warming)","Impact happens first, then Load","Load only refers to trucks"],ans:1,exp:"Load is the action (extracting, dumping), Impact is the consequence (loss of biodiversity)."},
{q:"For a standard refrigerator, what percentage of its total lifetime energy impact occurs during its 'Use' phase in a kitchen?",opts:["10%","30%","50%","More than 90%"],ans:3,exp:"Appliances draw continuous power for years, dwarfing the energy it took to manufacture them."},
{q:"How many trees are typically saved by recycling 1 ton of paper instead of using virgin wood pulp?",opts:["1","5","17","100"],ans:2,exp:"Recycling 1 ton of paper saves 17 trees, 24,000 gallons of water, and 64% of energy."},
{q:"What is the ultimate 'Level 7' goal on the Classification of Environmental Efforts?",opts:["End-of-pipe scrubbing","Pollution Prevention","Industrial Ecology","Sustainable Development"],ans:3,exp:"Sustainable Development is the macro-goal: economic growth that doesn't compromise future generations."}
],
session6:[
{q:"Which constitutional amendment made India the first country in the world to constitutionally safeguard the environment?",opts:["1st Amendment","42nd Amendment (1976)","10th Amendment","50th Amendment"],ans:1,exp:"Passed in 1976, it imposed a duty on every Indian citizen to protect the natural environment."},
{q:"What strict definition must be met for an action to be considered true 'Waste Reduction'?",opts:["The waste must be burned safely","The generation of waste must be reduced or eliminated AT THE SOURCE","The waste must be diluted with water","The waste must be buried deep underground"],ans:1,exp:"If the pollutant is created at all, you failed at source reduction. Dilution is NOT reduction."},
{q:"Which of the following is NOT true waste reduction?",opts:["Changing product composition","Substituting a toxic input material for a clean one","Diluting a toxic acid with thousands of gallons of clean river water","Upgrading factory piping to prevent leaks"],ans:2,exp:"Dilution just spreads the exact same amount of toxin over a wider area; it reduces concentration, not generation."},
{q:"In the Dow Chemical WRAP strategy, what is the absolute highest priority?",opts:["Land Disposal","Recycling","Treatment","Source Reduction"],ans:3,exp:"The hierarchy is: 1. Source Reduction -> 2. Recycling -> 3. Treatment -> 4. Land Disposal (last resort)."},
{q:"In the Materials Balance Equation, Input Used equals the amount in the product plus Wastewater, Solid Waste, and what else?",opts:["Profit","Air Emissions","Marketing budget","Worker salary"],ans:1,exp:"Input = Product + Air Emissions + Wastewater + Solid Waste. The mass must balance perfectly."}
],
session7:[
{q:"What does DFE stand for?",opts:["Design for Economics","Drafting for Engineers","Design for Environment","Direct Factory Evaluation"],ans:2,exp:"DFE integrates environmental, health, and safety objectives fully into the product design lifecycle."},
{q:"What is the average ratio of final Product Mass to Waste Mass?",opts:["1 : 1","1 : 5","1 : 20","1 : 100"],ans:2,exp:"For every 1 unit of product you hold in your hand, 20 units of waste were generated behind the scenes to make it."},
{q:"What are the three pillars of the MET Matrix tool?",opts:["Money, Effort, Time","Material, Energy, Toxicity","Manufacturing, Engineering, Testing","Machines, Electricity, Transport"],ans:1,exp:"The MET Matrix is used during idea generation to analyze impacts across these three critical vectors."},
{q:"Why are 'Consumables' legally required to be tracked in a DFE impact analysis?",opts:["To calculate taxes","Because physical products (like coffee machines) often require disposable filters or chemical tablets over their lifetime which add massive waste","To sell more products","Because the factory needs them"],ans:1,exp:"The product's impact isn't just the metal chassis; it's every chemical and filter it forces the user to consume over 10 years."},
{q:"Which Eco-Design strategy involves packing IKEA furniture flat in rectangular boxes?",opts:["Design for Recycling","Optimize Distribution","Reduce Material Types","Simplify Disassembly"],ans:1,exp:"Flat-packing allows vastly more product to fit on a single truck, phenomenally reducing transportation fuel and emissions."}
]
};

const gameData={
    session1:{title:`🎯 Sustainability Sorter`,desc:`Drag the concepts to their correct TBL pillar.`,categories: [`People (Social)`,`Planet (Environmental)`,`Profit (Economic)`],items:[{text:`Fair Labor Laws`,cat:`People (Social)`},{text:`Carbon Footprint`,cat:`Planet (Environmental)`},{text:`Shareholder Returns`,cat:`Profit (Economic)`},{text:`Community Health`,cat:`People (Social)`},{text:`Water Conservation`,cat:`Planet (Environmental)`},{text:`Supply Chain Efficiency`,cat:`Profit (Economic)`},{text:`Biodiversity`,cat:`Planet (Environmental)`}]},
    session2:{title:`⚡ Lean vs. Green`,desc:`Match the concept on the left to its correct definition on the right.`,leftLabel:`Concept`,rightLabel:`Definition`,pairs:[{left:`Lean Waste (Muda)`,right:`Non-value added to the customer`},{left:`Green Waste`,right:`Ecological damage / pollution`},{left:`Industrial Ecology`,right:`Factories sharing waste as input`},{left:`End-of-Pipe`,right:`Filtering smoke AFTER creation`},{left:`Hidden Cost`,right:`Invisible resource usage (water/carbon)`},{left:`Proactive Prevention`,right:`Stopping waste at the source`}]},
    session3:{title:`📜 WEEE Compliance Checklist`,desc:`Flag the incorrect statements regarding the WEEE directive. Leave true statements unflagged.`,configs:[{setting:`EPR makes consumers responsible for recycling`,status:`False`,isVuln:true},{setting:`WEEE mandates financing guarantees by producers`,status:`True`,isVuln:false},{setting:`Cadmium tolerance is 0.01%`,status:`True`,isVuln:false},{setting:`Distributors can charge fees for returned e-waste`,status:`FalseFee`,isVuln:true},{setting:`Crossed-out bin means separate collection`,status:`True`,isVuln:false},{setting:`India's PC inventory will double the US by 2022`,status:`True`,isVuln:false},{setting:`WEEE ignores product design for disassembly`,status:`FalseIgnore`,isVuln:true}]},
    session4:{title:`🏗️ AHP Mathematical Flow`,desc:`Arrange the Analytical Hierarchy Process steps in the correct chronological order, from first to last.`,layers:[{name:`Define Goal, Criteria, and Alternatives`,order:1},{name:`Create Non-Normalized Pair-Wise Matrix`,order:2},{name:`Normalize Matrix (Divide cell by column sum)`,order:3},{name:`Calculate Criteria Weights (CW)`,order:4},{name:`Calculate Consistency Ratio (CR < 0.10)`,order:5}]},
    session5:{title:`⚖️ Load vs Impact`,desc:`Sort the items into Environmental LOAD (the action) or Environmental IMPACT (the consequence).`,categories: [`Environmental Load`,`Environmental Impact`],items:[{text:`Extracting 500 tons of crude oil`,cat:`Environmental Load`},{text:`Dumping CO2 into the atmosphere`,cat:`Environmental Load`},{text:`Rising global temperatures`,cat:`Environmental Impact`},{text:`Loss of local biodiversity`,cat:`Environmental Impact`},{text:`Acid rain destroying crops`,cat:`Environmental Impact`},{text:`Chopping down a forest`,cat:`Environmental Load`}]},
    session6:{title:`⚡ Dow WRAP Hierarchy`,desc:`Match the waste management priority to its tier level (1 = Best, 4 = Worst).`,leftLabel:`Priority Level`,rightLabel:`Strategy`,pairs:[{left:`Priority 1 (Ideal)`,right:`Source Reduction`},{left:`Priority 2`,right:`Recycling`},{left:`Priority 3`,right:`Biological/Chemical Treatment`},{left:`Priority 4 (Last Resort)`,right:`Land Disposal`},{left:`FAKE Reduction`,right:`Dilution / Dewatering`}]},
    session7:{title:`🛠️ MET Matrix Categorizer`,desc:`Drag the elements to the correct column of the MET (Material, Energy, Toxicity) Matrix.`,categories: [`Material (M)`,`Energy (E)`,`Toxicity (T)`],items:[{text:`Total weight of steel`,cat:`Material (M)`},{text:`kWh consumed during use`,cat:`Energy (E)`},{text:`Heavy metal emissions`,cat:`Toxicity (T)`},{text:`Consumable paper filters needed`,cat:`Material (M)`},{text:`Fuel burned during shipping`,cat:`Energy (E)`},{text:`CO2e (Carbon Equivalent) emitted`,cat:`Toxicity (T)`}]}
};

// ============================================
//  PARTICLE BACKGROUND
// ============================================
(function(){
const c=document.getElementById('particleCanvas'),ctx=c.getContext('2d');
let w,h,particles=[];
function resize(){w=c.width=window.innerWidth;h=c.height=window.innerHeight;}
resize();window.addEventListener('resize',resize);
for(let i=0;i<60;i++)particles.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-0.5)*0.3,vy:(Math.random()-0.5)*0.3,r:Math.random()*2+0.5});
function draw(){ctx.clearRect(0,0,w,h);particles.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(34, 197, 94, 0.4)';ctx.fill();for(let j=i+1;j<particles.length;j++){const q=particles[j],dx=p.x-q.x,dy=p.y-q.y,dist=Math.sqrt(dx*dx+dy*dy);if(dist<120){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(34, 197, 94, ${0.15*(1-dist/120)})`;ctx.stroke();}}});requestAnimationFrame(draw);}
draw();
})();

// ============================================
//  NAVIGATION
// ============================================
const contentArea=document.getElementById('contentArea');
const navLinks=document.querySelectorAll('.nav-link');
const pageTitle=document.getElementById('pageTitle');
const sidebar=document.getElementById('sidebar');

document.getElementById('hamburger').addEventListener('click',()=>sidebar.classList.toggle('open'));
document.getElementById('sidebarClose').addEventListener('click',()=>sidebar.classList.remove('open'));

navLinks.forEach(link=>{
    link.addEventListener('click',e=>{
        e.preventDefault();
        const section=link.dataset.section;
        navLinks.forEach(l=>l.classList.remove('active'));
        link.classList.add('active');
        state.currentSection=section;
        sidebar.classList.remove('open');
        renderSection(section);
    });
});

function renderSection(id){
    if(id==='dashboard') return renderDashboard();
    const idx=sessions.findIndex(s=>s.id===id);
    if(idx>=0) renderSession(sessions[idx]);
}

function updateSidebarProgress(){
    const total=sessions.reduce((a,s)=>a+getP(s.id),0);
    const pct=Math.round(total/(sessions.length*100)*100);
    const ring=document.getElementById('overallProgressRing');
    const circ=163.36;
    ring.style.strokeDashoffset=circ-(circ*pct/100);
    document.getElementById('overallProgressText').textContent=pct+'%';
    document.getElementById('streakBadge').textContent='🔥 '+state.streak;
}

// ============================================
//  DASHBOARD
// ============================================
function renderDashboard(){
    pageTitle.textContent='Dashboard';
    const totalQ=Object.values(state.quizScores).reduce((a,v)=>a+(v.total||0),0);
    const correctQ=Object.values(state.quizScores).reduce((a,v)=>a+(v.correct||0),0);
    const avgPct=totalQ?Math.round(correctQ/totalQ*100):0;
    const completedS=sessions.filter(s=>getP(s.id)>=100).length;

    let html=`<div class="stat-cards animate-in">
        <div class="stat-card"><div class="stat-value">${completedS}/${sessions.length}</div><div class="stat-label">Sessions Completed</div></div>
        <div class="stat-card"><div class="stat-value">${avgPct}%</div><div class="stat-label">Quiz Average</div></div>
        <div class="stat-card"><div class="stat-value">${totalQ}</div><div class="stat-label">Questions Answered</div></div>
        <div class="stat-card"><div class="stat-value">${state.streak}</div><div class="stat-label">Day Streak 🔥</div></div>
    </div>
    <h3 class="section-title">Sessions</h3>
    <div class="dashboard-grid">`;

    sessions.forEach((s,i)=>{
        const p=getP(s.id);
        const sc=state.quizScores[s.id];
        const qText=sc?`${sc.correct}/${sc.total} correct`:'Not attempted';
        html+=`<div class="session-card animate-in" onclick="navigateTo('${s.id}')">
            <div class="sc-header"><span class="sc-icon">${s.icon}</span><div><div class="sc-title">Session ${i+1}: ${s.title}</div><div class="sc-subtitle">${s.subtitle}</div></div></div>
            <div class="sc-progress-bar"><div class="sc-progress-fill" style="width:${p}%"></div></div>
            <div class="sc-stats"><span>${p}% complete</span><span>Quiz: ${qText}</span></div>
        </div>`;
    });
    html+='</div>';
    contentArea.innerHTML=html;
}

function navigateTo(id){
    navLinks.forEach(l=>{l.classList.remove('active');if(l.dataset.section===id)l.classList.add('active');});
    state.currentSection=id;
    renderSection(id);
}

// ============================================
//  SESSION RENDERER
// ============================================
function renderSession(s){
    const data=sessionContent[s.id];
    const idx=sessions.indexOf(s);
    pageTitle.textContent=`Session ${idx+1}: ${s.title}`;
    setP(s.id,10); // Mark as started

    let html=`<div class="session-hero animate-in"><h2>${s.icon} ${data.hero.title}</h2><p>${data.hero.desc}</p></div>`;

    // Tabs
    html+=`<div class="tab-bar">
        <button class="tab-btn active" onclick="switchTab(this,'concepts')">📖 Concepts</button>
        <button class="tab-btn" onclick="switchTab(this,'flashcards')">🃏 Flashcards</button>
        <button class="tab-btn" onclick="switchTab(this,'quiz')">❓ Quiz</button>
        <button class="tab-btn" onclick="switchTab(this,'game')">🎮 Game</button>
    </div>`;

    // Concepts tab
    html+='<div class="tab-content active" id="tab-concepts">';
    data.concepts.forEach(c=>{
        html+=`<div class="concept-card animate-in"><h4>${c.title}</h4>${c.body}</div>`;
    });
    html+='<div class="key-takeaway"><h4>✅ Key Takeaway</h4><p>You\'ve reviewed all concepts for this session. Test your knowledge with the Quiz and Game tabs!</p></div>';
    html+='</div>';

    // Flashcards tab
    html+=`<div class="tab-content" id="tab-flashcards">
        <div class="flashcard-wrap" onclick="this.querySelector('.flashcard').classList.toggle('flipped')">
            <div class="flashcard" id="fc-instance">
                <div class="fc-face fc-front"><div class="fc-label">Question</div><div class="fc-content" id="fc-q">Loading...</div></div>
                <div class="fc-face fc-back"><div class="fc-label">Answer</div><div class="fc-content" id="fc-a">Loading...</div></div>
            </div>
        </div>
        <div class="fc-controls">
            <button class="btn btn-outline" onclick="prevCard('${s.id}')">Prev</button>
            <button class="btn btn-primary" onclick="markCardMastered('${s.id}')">Mark Mastered</button>
            <button class="btn btn-outline" onclick="nextCard('${s.id}')">Next</button>
        </div>
        <div style="text-align:center;color:var(--text-secondary);font-size:14px" id="fc-tracker"></div>
    </div>`;

    // Quiz tab
    html+='<div class="tab-content" id="tab-quiz"><div id="quiz-mount"></div></div>';

    // Game tab
    html+='<div class="tab-content" id="tab-game"><div id="game-mount"></div></div>';

    contentArea.innerHTML=html;
    
    // Initialize state logic
    window.currentCardIdx=0;
    loadCard(s.id);
}

function switchTab(btn,id){
    btn.parentElement.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('active'));
    document.getElementById('tab-'+id).classList.add('active');

    if(id==='quiz') initQuiz(state.currentSection);
    if(id==='game') initGame(state.currentSection);
    if(id!=='concepts') setP(state.currentSection, Math.max(getP(state.currentSection), 40));
}

function showToast(msg){
    const t=document.getElementById('notificationToast');
    t.textContent=msg; t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'),3000);
}

// ---- FLASHCARDS ----
function loadCard(sid){
    const cards=sessionContent[sid].flashcards;
    if(!cards)return;
    document.getElementById('fc-instance').classList.remove('flipped');
    setTimeout(()=>{
        document.getElementById('fc-q').innerHTML=cards[window.currentCardIdx].front;
        document.getElementById('fc-a').innerHTML=cards[window.currentCardIdx].back;
        const mKey=sid+'_'+window.currentCardIdx;
        const mastered=state.flashcardMastered[mKey]?' (Mastered)':'';
        document.getElementById('fc-tracker').textContent=`Card ${window.currentCardIdx+1} of ${cards.length}${mastered}`;
    }, 150);
}
function nextCard(sid){const cards=sessionContent[sid].flashcards; window.currentCardIdx=(window.currentCardIdx+1)%cards.length; loadCard(sid);}
function prevCard(sid){const cards=sessionContent[sid].flashcards; window.currentCardIdx=(window.currentCardIdx-1+cards.length)%cards.length; loadCard(sid);}
function markCardMastered(sid){
    state.flashcardMastered[sid+'_'+window.currentCardIdx]=true;
    saveState();
    showToast('Card marked as mastered!');
    loadCard(sid);
}

// ---- QUIZ ----
function initQuiz(sid){
    const mount=document.getElementById('quiz-mount');
    const questions=quizData[sid];if(!questions)return;
    window.currentQuizAnswers=[];
    
    let html=`<div class="quiz-container">
        <div class="quiz-header"><span>Session Quiz</span><span>${questions.length} Questions</span></div>
        <div id="quiz-body"></div>
    </div>`;
    mount.innerHTML=html;
    renderQuizQuestion(sid,0);
}
function renderQuizQuestion(sid,idx){
    const questions=quizData[sid];
    const q=questions[idx];
    const body=document.getElementById('quiz-body');
    if(idx>=questions.length){
        const correct=window.currentQuizAnswers.filter((a,i)=>a===questions[i].ans).length;
        setP(sid,100);
        state.quizScores[sid]={correct,total:questions.length};saveState();
        body.innerHTML=`
            <div style="text-align:center">
                <h3 style="font-size:24px;color:var(--accent);margin-bottom:16px">Quiz Complete!</h3>
                <p style="font-size:18px">You scored ${correct} out of ${questions.length}</p>
                <button class="btn btn-primary" style="margin-top:24px" onclick="initQuiz('${sid}')">Retake Quiz</button>
            </div>`;
        return;
    }
    
    let html=`
        <div class="question-text">Question ${idx+1}: ${q.q}</div>
        <div class="options-grid" id="q-options">`;
    q.opts.forEach((opt,i)=>{
        html+=`<button class="option-btn" onclick="selectAnswer('${sid}',${idx},${i})">${opt}</button>`;
    });
    html+=`</div>
        <div id="q-exp" class="quiz-explanation">${q.exp}</div>
        <button id="q-next" class="btn btn-primary" style="display:none;width:100%" onclick="renderQuizQuestion('${sid}',${idx+1})">Next Question</button>`;
    body.innerHTML=html;
}
function selectAnswer(sid,qIdx,ansIdx){
    if(window.currentQuizAnswers[qIdx]!==undefined) return; // already answered
    window.currentQuizAnswers[qIdx]=ansIdx;
    const q=quizData[sid][qIdx];
    const btns=document.getElementById('q-options').querySelectorAll('.option-btn');
    if(ansIdx===q.ans){
        btns[ansIdx].classList.add('correct');
        showToast('Correct! +10 Points');
    } else {
        btns[ansIdx].classList.add('wrong');
        btns[q.ans].classList.add('correct');
    }
    document.getElementById('q-exp').classList.add('show');
    document.getElementById('q-next').style.display='block';
}

// ---- GAMES SYSTEM ----
function initGame(sid){
    const mount=document.getElementById('game-mount');
    const d=gameData[sid];if(!d){mount.innerHTML='<p>No game deployed yet.</p>';return;}
    
    let html=`<div class="game-container">
        <div class="game-header"><h3>${d.title}</h3><p>${d.desc}</p></div>
        <div id="game-arena"></div>
        <div id="game-success" class="game-success-msg">🎉 Perfect! You mastered this challenge!</div>
    </div>`;
    mount.innerHTML=html;
    
    const arena=document.getElementById('game-arena');
    if(d.categories) buildSorterGame(arena,d,sid);
    else if(d.pairs) buildMatcherGame(arena,d,sid);
    else if(d.configs) buildFlagGame(arena,d,sid);
    else if(d.layers) buildLayerGame(arena,d,sid);
}

function gameWin(sid){
    document.getElementById('game-success').style.display='block';
    setP(sid,Math.max(getP(sid),80));
}

// 1. Sorter Game (Categories)
function buildSorterGame(arena, d, sid){
    let itemsHtml=d.items.map((i,idx)=>`<div class="draggable-item" draggable="true" data-cat="${i.cat}" ondragstart="evDragStart(event)">${i.text}</div>`).sort(()=>Math.random()-0.5).join('');
    let zonesHtml=d.categories.map(c=>`<div class="drop-zone" ondragover="evDragOver(event)" ondragleave="evDragLeave(event)" ondrop="evDrop(event, '${c}', '${sid}', ${d.items.length})"><div class="zone-title">${c}</div></div>`).join('');
    arena.innerHTML=`<div class="drop-zones">${zonesHtml}</div><div class="draggable-bin" id="drag-bin">${itemsHtml}</div>`;
    window.sorterScore=0;
}
window.evDragStart=function(e){ e.dataTransfer.setData('text/plain', e.target.innerHTML); e.dataTransfer.setData('cat', e.target.dataset.cat); e.target.id='dragging-'+Date.now(); e.dataTransfer.setData('id',e.target.id); }
window.evDragOver=function(e){ e.preventDefault(); e.currentTarget.classList.add('drag-over'); }
window.evDragLeave=function(e){ e.currentTarget.classList.remove('drag-over'); }
window.evDrop=function(e, targetCat, sid, total){
    e.preventDefault(); e.currentTarget.classList.remove('drag-over');
    const dragCat = e.dataTransfer.getData('cat');
    const id = e.dataTransfer.getData('id');
    const el = document.getElementById(id);
    if(dragCat === targetCat){
        el.classList.add('correct');
        el.draggable=false;
        e.currentTarget.appendChild(el);
        showToast("Correct Category!");
        window.sorterScore++;
        if(window.sorterScore>=total) gameWin(sid);
    } else {
        showToast("Incorrect Category. Try again.");
    }
}

// 2. Matcher Game (Pairs)
function buildMatcherGame(arena, d, sid){
    const lefts=d.pairs.map((p,i)=>({text:p.left,id:i})).sort(()=>Math.random()-0.5);
    const rights=d.pairs.map((p,i)=>({text:p.right,id:i})).sort(()=>Math.random()-0.5);
    
    let leftHtml=lefts.map(l=>`<div class="match-item left-item" data-id="${l.id}" onclick="matchSelect(this, 'left', '${sid}', ${d.pairs.length})">${l.text}</div>`).join('');
    let rightHtml=rights.map(r=>`<div class="match-item right-item" data-id="${r.id}" onclick="matchSelect(this, 'right', '${sid}', ${d.pairs.length})">${r.text}</div>`).join('');
    
    arena.innerHTML=`<div class="match-grid">
        <div class="match-col"><div class="zone-title">${d.leftLabel}</div>${leftHtml}</div>
        <div class="match-col"><div class="zone-title">${d.rightLabel}</div>${rightHtml}</div>
    </div>`;
    window.matchState={left:null,right:null,score:0};
}
window.matchSelect=function(el, side, sid, total){
    if(el.classList.contains('matched')) return;
    document.querySelectorAll(`.${side}-item`).forEach(n=>n.classList.remove('selected'));
    el.classList.add('selected');
    window.matchState[side] = el;
    
    if(window.matchState.left && window.matchState.right){
        if(window.matchState.left.dataset.id === window.matchState.right.dataset.id){
            window.matchState.left.classList.remove('selected'); window.matchState.left.classList.add('matched');
            window.matchState.right.classList.remove('selected'); window.matchState.right.classList.add('matched');
            window.matchScore=(window.matchScore||0)+1;
            showToast("Perfect match!");
            if(window.matchScore>=total) gameWin(sid);
        } else {
            showToast("Incorrect match.");
            window.matchState.left.classList.remove('selected');
            window.matchState.right.classList.remove('selected');
        }
        window.matchState={left:null,right:null};
    }
}

// 3. Flagging Game
function buildFlagGame(arena, d, sid){
    let items=d.configs.map((c,i)=>({c,id:i})).sort(()=>Math.random()-0.5);
    let html='<div class="flag-list">';
    items.forEach(item=>{
        html+=`<div class="flag-card" id="flag-${item.id}">
            <div><strong>Statement:</strong> ${item.c.setting}</div>
            <button class="btn btn-outline" onclick="toggleFlag(${item.id}, ${item.c.isVuln}, '${sid}', ${d.configs.filter(x=>x.isVuln).length})">Flag Incorrect</button>
        </div>`;
    });
    html+='</div>';
    arena.innerHTML=html;
    window.flagScore=0;
}
window.toggleFlag=function(id, isVuln, sid, targetCount){
    const card=document.getElementById('flag-'+id);
    if(card.classList.contains('verified')) return;
    if(isVuln){
        card.classList.add('flagged'); card.classList.add('verified');
        card.querySelector('button').style.display='none';
        card.innerHTML+='<span style="color:var(--danger);font-weight:bold">Caught!</span>';
        showToast("Great catch! Statement is incorrect.");
        window.flagScore++;
        if(window.flagScore>=targetCount) gameWin(sid);
    } else {
        showToast("Wait, that statement is actually correct!");
    }
}

// 4. Layer Ordering Game
function buildLayerGame(arena, d, sid){
    let items=d.layers.map(l=>({name:l.name,o:l.order})).sort(()=>Math.random()-0.5);
    let html='<div class="sort-list" id="sort-list">';
    items.forEach((item,i)=>{
        html+=`<div class="sort-item" draggable="true" ondragstart="evSortStart(event)" ondragover="evSortOver(event)" ondrop="evSortDrop(event, '${sid}')" data-order="${item.o}">
            <div class="sort-number">${i+1}</div>
            <div style="font-weight:600">${item.name}</div>
        </div>`;
    });
    html+='</div>';
    arena.innerHTML=html;
}
window.evSortStart=function(e){ e.dataTransfer.setData('text/html', e.currentTarget.outerHTML); window.draggedSrc=e.currentTarget; }
window.evSortOver=function(e){ e.preventDefault(); }
window.evSortDrop=function(e, sid){
    e.preventDefault();
    let target=e.currentTarget;
    if(target===window.draggedSrc) return;
    let list=document.getElementById('sort-list');
    
    // Swap HTML
    let tempWrap=document.createElement('div');
    target.parentNode.insertBefore(tempWrap, target);
    window.draggedSrc.parentNode.insertBefore(target, window.draggedSrc);
    tempWrap.parentNode.insertBefore(window.draggedSrc, tempWrap);
    tempWrap.parentNode.removeChild(tempWrap);
    
    // Re-number and check correctness
    let isWin=true;
    list.querySelectorAll('.sort-item').forEach((item,idx)=>{
        item.querySelector('.sort-number').textContent=idx+1;
        if(parseInt(item.dataset.order)!==idx+1) isWin=false;
    });
    
    if(isWin) gameWin(sid);
}

// ---- INIT SYSTEM ----
document.addEventListener('DOMContentLoaded', ()=>{
    updateSidebarProgress();
    renderSection('dashboard');
});

//This file contains all of the javascript involving specifically the Carbon Footprin estimator
//This checks the values of numerical input values
const peopleInput = document.getElementById("people-count");
const meatInput = document.getElementById("meat-input");
const dairyInput = document.getElementById("dairy-input");
function checkNumberInput(inputSource, min, max) {
    let input = Number(inputSource.value);
    if (!Number.isNaN(input)) {
        input = Number(Math.trunc(input));
        if (!Number.isNaN(min) && input < min) {
            input = min;
        }
        if (!Number.isNaN(max) && input > max) {
            input = max;
        }
    }
    else {
        input = Math.trunc((min + max) / 2);
    }
    inputSource.value = input;
}
peopleInput?.addEventListener('change', () => checkNumberInput(peopleInput, 1, NaN));
meatInput?.addEventListener('change', () => checkNumberInput(meatInput, 0, NaN));
dairyInput?.addEventListener('change', () => checkNumberInput(dairyInput, 0, NaN));

//This cycles between the question cards for the estimator.
const questionCards = [document.getElementById('commute-card'),
document.getElementById('public-transport-card'),
document.getElementById('road-travel-card'),
document.getElementById('travel-card'),
document.getElementById('household-card'),
document.getElementById('energy-card'),
document.getElementById('food-card'),
document.getElementById('purchase-card'),
document.getElementById('waste-card')]
let cardIndex = 0;
if (questionCards[cardIndex]) {
    questionCards[cardIndex].style.display = 'inline-block';
}
const lastButton = document.getElementById('last-button');
const nextButton = document.getElementById('next-button');
const submitButton = document.getElementById('submit-button');
function nextCard() {
    cardIndex++;
    questionCards[cardIndex - 1].style.display = 'none';
    questionCards[cardIndex].style.display = 'inline-block';
    if (cardIndex === questionCards.length - 1) {
        nextButton.style.display = 'none';
        submitButton.style.display = 'inline-block';
    }
    if (cardIndex === 1) {
        lastButton.style.visibility = 'visible';
    }
}
nextButton?.addEventListener('click', nextCard);
function lastCard() {
    cardIndex--;
    questionCards[cardIndex + 1].style.display = 'none';
    questionCards[cardIndex].style.display = 'inline-block';
    if (cardIndex === 0) {
        lastButton.style.visibility = 'hidden';
    }
    if (cardIndex === questionCards.length - 2) {
        submitButton.style.display = 'none';
        nextButton.style.display = 'inline-block';
    }
}
lastButton?.addEventListener('click', lastCard);

// 1. Store all values in a single object so they can be updated dynamically
const state = {
    CGas: 0, CDiesel: 0, CHybrid: 0, CElectric: 0,
    PTBus: 0, PTSubway: 0,
    RTGas: 0, RTDiesel: 0, RTHybrid: 0, RTElectric: 0,
    flight: 0, boat: 0, ERail: 0, DRail: 0,
    householdPeople: 1, airConditioning: 0, NGas: 0, coal: 0, renewable: 0,
    meat: 0, dairy: 0,
    clothes: 0, electronics: 0, secondhand: 0, nonEssential: 0,
    waste: 0, recycle: 0, compost: 0, disposable: 0
};

// 2. Map HTML IDs to state keys (fixes the 'clothing-slider' typo too)
const inputMap = {
    'gasoline-c-slider': 'CGas',
    'diesel-c-slider': 'CDiesel',
    'hybrid-c-slider': 'CHybrid',
    'electric-c-slider': 'CElectric',
    'bus-slider': 'PTBus',
    'subway-slider': 'PTSubway',
    'gasoline-t-slider': 'RTGas',
    'diesel-t-slider': 'RTDiesel',
    'hybrid-t-slider': 'RTHybrid',
    'electric-t-slider': 'RTElectric',
    'flight-slider': 'flight',
    'electric-train-slider': 'ERail',
    'diesel-train-slider': 'DRail',
    'boat-slider': 'boat',
    'people-count': 'householdPeople',
    'air-conditioning': 'airConditioning',
    'N-gas-slider': 'NGas',
    'coal-slider': 'coal',
    'renewable-slider': 'renewable',
    'meat-input': 'meat',
    'dairy-input': 'dairy',
    'clothing-slider': 'clothes',
    'electronic-slider': 'electronics',
    'secondhand-slider': 'secondhand',
    'spend-slider': 'nonEssential',
    'waste-slider': 'waste',
    'recycle-slider': 'recycle',
    'compost-slider': 'compost',
    'disposable-slider': 'disposable'
};

// 3. Attach listeners cleanly using 'input' (updates live while dragging) or 'change'
for (const [elementId, stateKey] of Object.entries(inputMap)) {
    const el = document.getElementById(elementId);
    if (el) {
        el.addEventListener('input', (e) => {
            state[stateKey] = Number(e.target.value) || 0;
            calculateEmission();
        });
    }
}

// 4. Calculate emissions using the state object
let totalEmission = 0;

function calculateEmission() {
    const weeksPerYear = 52 + (1 / 7);
    const people = Math.max(1, state.householdPeople); // Prevents division by zero

    const gasEmission = (state.CGas * 0.4 * weeksPerYear) + (state.RTGas * 0.4);
    const dieselEmission = (state.CDiesel * 0.6 * weeksPerYear) + (state.RTDiesel * 0.6);
    const hybridEmission = (state.CHybrid * 0.2 * weeksPerYear) + (state.RTHybrid * 0.2);
    const electricEmission = (state.CElectric * 0.12 * weeksPerYear) + (state.RTElectric * 0.12);
    const busEmission = state.PTBus * 0.07 * weeksPerYear;
    const subwayEmission = state.PTSubway * 0.093 * weeksPerYear;
    const flightEmission = state.flight * 0.23;
    const boatEmission = state.boat * 0.35;
    const ERailEmission = state.ERail * 0.05;
    const DRailEmission = state.DRail * 0.14;

    const transportEmission = gasEmission + dieselEmission + hybridEmission + electricEmission +
        busEmission + subwayEmission + flightEmission + boatEmission + ERailEmission + DRailEmission;

    const NGasEmission = state.NGas * 0.44 * 12;
    const coalEmission = state.coal * 1.05 * 12;
    const houseEmission = (NGasEmission + coalEmission) / people;

    const veganEmission = 10.5 * weeksPerYear;
    const meatEmission = state.meat * 3.30 * weeksPerYear;
    const dairyEmission = state.dairy * 0.7 * weeksPerYear;
    const foodEmission = meatEmission + dairyEmission + veganEmission;

    const clothingEmission = state.clothes * 12 * 12;
    const electronicEmission = state.electronics * 50;
    const secondhandEmissions = state.secondhand * 1.5 * 12;
    const nonEssentialEmissions = state.nonEssential * 0.2 * 12;
    const purchaseEmission = clothingEmission + electronicEmission + secondhandEmissions + nonEssentialEmissions;

    const GwasteEmissions = (state.waste * 0.28 * weeksPerYear) / people;
    const recycleFactor = 0.3 * (state.recycle / 100);
    const compostEmissions = (state.compost * -0.35 * weeksPerYear) / people;
    const disposableEmissions = state.disposable * 0.1 * weeksPerYear;
    const wasteEmission = (GwasteEmissions + compostEmissions + disposableEmissions) * (1 - recycleFactor);

    totalEmission = transportEmission + houseEmission + foodEmission + purchaseEmission + wasteEmission;
    totalEmission = totalEmission.toFixed(2);
}


//unused old code that doesn't work
/*
//This preserves values for each question for calculation.
let CGas = 0, CDiesel = 0, CHybrid = 0, CElectric = 0, PTBus = 0, PTSubway = 0, RTGas = 0, RTDiesel = 0, RTHybrid = 0,
    RTElectric = 0, flight = 0, boat = 0, ERail = 0, DRail = 0, householdPeople = 1, airConditioning = 0,
    NGas = 0, coal = 0, renewable = 0, meat = 0, dairy = 0, clothes = 0, electronics = 0, secondhand = 0, nonEssential = 0,
    waste = 0, recycle = 0, compost = 0, disposable = 0;
function updateValue(inputElement, valueStore) {
    valueStore = inputElement.value;
    console.log(valueStore);
}
document.getElementById('gasoline-c-slider')?.addEventListener('change', () => updateValue(document.getElementById('gasoline-c-slider'), CGas));
document.getElementById('diesel-c-slider')?.addEventListener('change', () => updateValue(document.getElementById('diesel-c-slider'), CDiesel));
document.getElementById('hybrid-c-slider')?.addEventListener('change', () => updateValue(document.getElementById('hybrid-c-slider'), CHybrid));
document.getElementById('electric-c-slider')?.addEventListener('change', () => updateValue(document.getElementById('electric-c-slider', CElectric)));
document.getElementById('bus-slider')?.addEventListener('change', () => updateValue(document.getElementById('bus-slider', PTBus)));
document.getElementById('subway-slider')?.addEventListener('change', () => updateValue(document.getElementById('subway-slider', PTSubway)));
document.getElementById('gasoline-t-slider')?.addEventListener('change', () => updateValue(document.getElementById('gasoline-t-slider', RTGas)));
document.getElementById('diesel-t-slider')?.addEventListener('change', () => updateValue(document.getElementById('diesel-t-slider', RTDiesel)));
document.getElementById('hybrid-t-slider')?.addEventListener('change', () => updateValue(document.getElementById('hybrid-t-slider', RTHybrid)));
document.getElementById('electric-t-slider')?.addEventListener('change', () => updateValue(document.getElementById('electric-t-slider', RTElectric)));
document.getElementById('flight-slider')?.addEventListener('change', () => updateValue(document.getElementById('flight-slider', flight)));
document.getElementById('electric-train-slider')?.addEventListener('change', () => updateValue(document.getElementById('electric-train-slider', ERail)));
document.getElementById('diesel-train-slider')?.addEventListener('change', () => updateValue(document.getElementById('diesel-train-slider', DRail)));
document.getElementById('boat-slider')?.addEventListener('change', () => updateValue(document.getElementById('boat-slider', boat)));
document.getElementById('people-count')?.addEventListener('change', () => updateValue(document.getElementById('people-count', householdPeople)));
document.getElementById('air-conditioning')?.addEventListener('change', () => updateValue(document.getElementById('air-conditioning', airConditioning)));
document.getElementById('N-gas-slider')?.addEventListener('change', () => updateValue(document.getElementById('N-gas-slider', NGas)));
document.getElementById('coal-slider')?.addEventListener('change', () => updateValue(document.getElementById('coal-slider', coal)));
document.getElementById('renewable-slider')?.addEventListener('change', () => updateValue(document.getElementById('renewable-slider', renewable)));
document.getElementById('meat-input')?.addEventListener('change', () => updateValue(document.getElementById('meat-input', meat)));
document.getElementById('dairy-input')?.addEventListener('change', () => updateValue(document.getElementById('dairy-input', dairy)));
document.getElementById('clothing-slider')?.addEventListener('change', () => updateValue(document.getElementById('clothing-slider', clothes)));
document.getElementById('electronic-slider')?.addEventListener('change', () => updateValue(document.getElementById('electronic-slider', electronics)));
document.getElementById('secondhand-slider')?.addEventListener('change', () => updateValue(document.getElementById('secondhand-slider', secondhand)));
document.getElementById('spend-slider')?.addEventListener('change', () => updateValue(document.getElementById('spend-slider', nonEssential)));
document.getElementById('waste-slider')?.addEventListener('change', () => updateValue(document.getElementById('waste-slider', waste)));
document.getElementById('recycle-slider')?.addEventListener('change', () => updateValue(document.getElementById('recycle-slider', recycle)));
document.getElementById('compost-slider')?.addEventListener('change', () => updateValue(document.getElementById('compost-slider', compost)));
document.getElementById('disposable-slider')?.addEventListener('change', () => updateValue(document.getElementById('disposable-slider', disposable)));

//Now we start calculating the carbon footprint
let transportEmission = 0, houseEmission = 0, foodEmission = 0, purchaseEmission = 0, wasteEmission = 0, totalEmission = 0, gasEmission = 0, dieselEmission = 0, hybridEmission = 0, electricEmission = 0, 
busEmsission = 0, subwayEmission = 0, flightEmission = 0, boatEmission = 0, ERailEmission = 0, DRailEmission = 0, NGasEmission = 0, coalEmission = 0, meatEmission = 0, dairyEmission = 0, veganEmission = 10.5*(52+(1/7)),
clothingEmission = 0, electronicEmission = 0, secondhandEmissions = 0, nonEssentialEmissions = 0, GwasteEmissions = 0, recycleEmissions = 0, compostEmissions = 0, disposableEmissions = 0;
function calculateEmission() {
    gasEmission = (CGas * 0.4 * (52 + (1 / 7))) + (RTGas * 0.4);
    dieselEmission = (CDiesel * 0.6 * (52 + (1 / 7))) + (RTDiesel * 0.6);
    hybridEmission = (CHybrid * 0.2 * (52 + (1 / 7))) + (RTHybrid * 0.2);
    electricEmission = (CElectric * 0.12 * (52 + (1 / 7))) + (RTElectric * 0.12);
    busEmsission = (PTBus * 0.07 * (52 + (1 / 7)));
    subwayEmission = (PTSubway * 0.093 * (52 + (1 / 7)));
    flightEmission = flight * 0.23;
    boatEmission = boat * 0.35;
    ERailEmission = ERail * 0.05;
    DRailEmission = DRail * 0.14;
    transportEmission = gasEmission + dieselEmission + hybridEmission + electricEmission 
    + busEmsission + subwayEmission + flightEmission + boatEmission + ERailEmission + DRailEmission;
    NGasEmission = NGas * 0.44 * 12;
    coalEmission = coal * 1.05 * 12;
    houseEmission = (NGasEmission + coalEmission)/householdPeople;
    meatEmission = meat * 3.30 * (52+(1/7));
    dairyEmission = dairy * 0.7 * (52+(1/7));
    foodEmission = meatEmission + dairyEmission + veganEmission;
    clothingEmission = clothes * 12 * 12;
    electronicEmission = electronics * 50;
    secondhandEmissions = secondhand * 1.5 * 12;
    nonEssentialEmissions = nonEssential * 0.2 * 12;
    purchaseEmission = clothingEmission + electronicEmission + secondhandEmissions + nonEssentialEmissions;
    GwasteEmissions = (waste * 0.28 * (52+(1/7)))/householdPeople;
    recycleEmissions = 0.3 * (recycle/100);
    compostEmissions = (compost * -0.35 * (52+(1/7)))/householdPeople;
    disposableEmissions = disposable * 0.1 * (52+(1/7));
    wasteEmission = (GwasteEmissions + compostEmissions + disposableEmissions)*(1-recycleEmissions);
    totalEmission = transportEmission + houseEmission + foodEmission + purchaseEmission + wasteEmission;
}
    */
let transportPercent = 0, householdPercent = 0, dietPercent = 0, foodPercent = 0, purchasePercent = 0;
function displayEmission() {
    document.getElementById("submit-button").style.visibility = 'hidden';
    document.getElementById("footprint-display").textContent = totalEmission + "Kg of CO2 per year";
    questionCards[questionCards.length-1].style.display = 'none';
    lastButton.style.visibility = 'hidden';
    document.getElementById('results-display').style.display = 'inline-block';
    document.getElementById('stats-div').style.display = 'inline-block';
    document.getElementById('submit-button').style.visibility = 'hidden';
    transportPercent = (transportEmission/totalEmission) * 100;
    householdPercent = (houseEmission/totalEmission) * 100;
    dietPercent = (foodEmission/totalEmission) * 100;
    purchasePercent = (purchaseEmission/totalEmission) * 100;
    wastePercent = (wasteEmission/totalEmission) * 100;
    document.getElementById('transport-percent').textContent = transportPercent + '%';
    document.getElementById('transport-percent').style.width = transportPercent + '%'
    document.getElementById('transport-percent').value = transportPercent;
    document.getElementById('household-percent').textContent = householdPercent + '%';
    document.getElementById('household-percent').value = householdPercent
}
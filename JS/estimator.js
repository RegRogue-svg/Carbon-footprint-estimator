//This file contains all of the javascript involving specifically the Carbon Footprin estimator
//This checks the values of numerical input values

//setting variables holding elements for conciseness
const peopleInput = document.getElementById("people-count");
const meatInput = document.getElementById("meat-input");
const dairyInput = document.getElementById("dairy-input");
//this function checks for valid inputs every time the user changes the input box
//honestly, this method might only work in theory and the number type of the input fields does most of the heavy lifting.
function checkNumberInput(inputSource, min, max) {
    let input = Number(inputSource.value);
    //checks for letters and other non-numerics
    if (!Number.isNaN(input)) {
        input = Number(Math.trunc(input));
        //checks if the number is within set boundaries
        if (!Number.isNaN(min) && input < min) {
            input = min;
        }
        if (!Number.isNaN(max) && input > max) {
            input = max;
        }
    }
    else {
        //if there is non-numerics, it automatically sets the number to the average of the minimum and maximum
        input = min;
    }
    inputSource.value = input;
}
//adding event listeners to each of the input fields so that the funciton above triggers on every change
//this effectively keeps the logic components away from the HTML section.
// The "() =>" is there to make sure the eventlistener will activate more than once, 
// as not having it apparently only activates the funtion once and only once throughout the website's runtime.
peopleInput?.addEventListener('change', () => checkNumberInput(peopleInput, 1, NaN));
meatInput?.addEventListener('change', () => checkNumberInput(meatInput, 0, NaN));
dairyInput?.addEventListener('change', () => checkNumberInput(dairyInput, 0, NaN));

//This cycles between the question cards for the estimator.
//constructing an array of the question cards for the survey.
//kinda like java's CardLayout.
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
//the if statement is to make sure that card exists
if (questionCards[cardIndex]) {
    questionCards[cardIndex].style.display = 'inline-block';
}
//fetching elements and placing them in variables for concise code flow.
const lastButton = document.getElementById('last-button');
const nextButton = document.getElementById('next-button');
const submitButton = document.getElementById('submit-button');
//this function replaces the current card with the next one and prevents and out of bounds errors
function nextCard() {
    //we can immediately do this since the function can't even get called if it will cause an error.
    cardIndex++;
    //makes the current card dissappear
    questionCards[cardIndex - 1].style.display = 'none';
    //replaces the card with the next one
    questionCards[cardIndex].style.display = 'inline-block';
    //checks if any buttons would cause an error on the next click and acts accordingly
    if (cardIndex === questionCards.length - 1) {
        nextButton.style.display = 'none';
        submitButton.style.display = 'inline-block';
    }
    if (cardIndex === 1) {
        lastButton.style.visibility = 'visible';
    }
}
//adds an actionlistener to the button that will activate this function
nextButton?.addEventListener('click', nextCard);
function lastCard() {
    //we can immediately do this since the function can't even get called if it will cause an error.
    cardIndex--;
    //makes the current card dissappear
    questionCards[cardIndex + 1].style.display = 'none';
    //replaces the card with the one before it
    questionCards[cardIndex].style.display = 'inline-block';
    //checks if any buttons would cause an error on the next click and acts accordingly
    if (cardIndex === 0) {
        lastButton.style.visibility = 'hidden';
    }
    if (cardIndex === questionCards.length - 2) {
        submitButton.style.display = 'none';
        nextButton.style.display = 'inline-block';
    }
}
//adds an actionlistener to the button that will activate this function
lastButton?.addEventListener('click', lastCard);

//this array will store a bunch of variables so that they line up with the method call arrays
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

//this array is a key-value pair that stores totals of each emission category.
const total = {
    transportEmission: 0, houseEmission: 0, foodEmission: 0, purchaseEmission: 0, wasteEmission: 0
}

//This array matches the html arrays with their respective variables stores, kinda like a java hashmap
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

//This for loop attaches listeners cleanly using 'input' (updates live while dragging) or 'change'
for (const [elementId, stateKey] of Object.entries(inputMap)) {
    const el = document.getElementById(elementId);
    if (el) {
        el.addEventListener('input', (e) => {
            state[stateKey] = Number(e.target.value) || 0;
            calculateEmission();
        });
    }
}

//Calculate emissions using the state object
let totalEmission = 0;
function calculateEmission() {
    const weeksPerYear = 52 + (1 / 7);
    //I access the last input values for each input elemnet by accessing the values in the array.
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

    total.transportEmission = gasEmission + dieselEmission + hybridEmission + electricEmission +
        busEmission + subwayEmission + flightEmission + boatEmission + ERailEmission + DRailEmission;

    const airConditioning = state.airConditioning * 273.75;
    const NGasEmission = state.NGas * 0.44 * 12;
    const coalEmission = state.coal * 1.05 * 12;
    total.houseEmission = (NGasEmission + coalEmission + airConditioning) / people;

    const veganEmission = 10.5 * weeksPerYear;
    const meatEmission = state.meat * 3.30 * weeksPerYear;
    const dairyEmission = state.dairy * 0.7 * weeksPerYear;
    total.foodEmission = meatEmission + dairyEmission + veganEmission;

    const clothingEmission = state.clothes * 12 * 12;
    const electronicEmission = state.electronics * 50;
    const secondhandEmissions = state.secondhand * 1.5 * 12;
    const nonEssentialEmissions = state.nonEssential * 0.2 * 12;
    total.purchaseEmission = clothingEmission + electronicEmission + secondhandEmissions + nonEssentialEmissions;

    const GwasteEmissions = (state.waste * 0.28 * weeksPerYear) / people;
    const recycleFactor = 0.3 * (state.recycle / 100);
    const compostEmissions = (state.compost * -0.35 * weeksPerYear) / people;
    const disposableEmissions = state.disposable * 0.1 * weeksPerYear;
    total.wasteEmission = (GwasteEmissions + compostEmissions + disposableEmissions) * (1 - recycleFactor);

    totalEmission = total.transportEmission + total.houseEmission + total.foodEmission + total.purchaseEmission + total.wasteEmission;
    //rounding the total emission value to 2 decimal places for proper display
    totalEmission = totalEmission.toFixed(2);
}

//this function prepares the html elements for the results display as well as calculates and changes values on the bar graph.
let transportPercent = 0, householdPercent = 0, dietPercent = 0, foodPercent = 0, purchasePercent = 0;
function displayEmission() {
    //firstly, it makes the survey elements disappear and replaces them with elements for the results display.
    //this also changes the text content of values to be accurate.
    document.getElementById("submit-button").style.visibility = 'hidden';
    document.getElementById("footprint-display").textContent = totalEmission + "Kg of CO2 per year";
    questionCards[questionCards.length - 1].style.display = 'none';
    lastButton.style.visibility = 'hidden';
    document.getElementById('results-display').style.display = 'inline-block';
    document.getElementById('stats-div').style.display = 'inline-block';
    document.getElementById('submit-button').style.visibility = 'hidden';
    //then the code calculates the percentages of each emission category and stores it.
    let transportPercent = (total.transportEmission / totalEmission) * 100;
    let householdPercent = (total.houseEmission / totalEmission) * 100;
    let dietPercent = (total.foodEmission / totalEmission) * 100;
    let purchasePercent = (total.purchaseEmission / totalEmission) * 100;
    let wastePercent = (total.wasteEmission / totalEmission) * 100;
    //lastly, the bar graphs format and display the percentages along with changing the lengths of the bars.
    document.getElementById('transport-display').textContent = Math.round(transportPercent * 100) / 100 + '%';
    document.getElementById('transport-percent').style.width = transportPercent + '%';
    document.getElementById('household-display').textContent = Math.round(householdPercent * 100) / 100 + '%';
    document.getElementById('household-percent').style.width = householdPercent + '%';
    document.getElementById('diet-display').textContent = Math.round(dietPercent * 100) / 100 + '%';
    document.getElementById('diet-percent').style.width = dietPercent + '%';
    document.getElementById('purchase-display').textContent = Math.round(purchasePercent * 100)/100 + '%';
    document.getElementById('purchase-percent').style.width = purchasePercent + '%';
    document.getElementById('waste-display').textContent = Math.round(wastePercent * 100) /100 + '%';
    document.getElementById('waste-percent').style.width = wastePercent + '%';
}

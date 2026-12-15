//This file's sole purpose is to store data about the questions that could be displayed in the practice test.
let questionPool = [
    // SECTION 1: THE STATUS QUO
    {
        id: "1", 
        question: "What is the projected global CO2 output for 2026?",
        answers: [
            "Approximately 20 billion metric tons",
            "Approximately 43.3 billion metric tons",
            "Approximately 60 billion metric tons",
            "Approximately 100 billion metric tons"
        ],
        correctAnswer: "Approximately 43.3 billion metric tons",
        topic: "Global Emissions",
        difficulty: "Easy"
    },

    {
        id: "2", 
        question: "Which country contributes the largest share of global CO2 emissions in 2024?",
        answers: ["United States", "India", "Russia", "China"],
        correctAnswer: "China",
        topic: "Global Emissions",
        difficulty: "Easy"
    },

    {
        id: "3", 
        question: "Which country has the highest CO2 emissions per capita among the countries listed?",
        answers: ["China", "United States", "Russia", "Palau"],
        correctAnswer: "Palau",
        topic: "Global Emissions",
        difficulty: "Medium"
    },

    {
        id: "4", 
        question: "What percentage of global CO2 emissions comes from the United States according in 2024?",
        answers: ["8.0%", "11.7%", "33.1%", "5.1%"],
        correctAnswer: "11.7%",
        topic: "Global Emissions",
        difficulty: "Medium"
    },

    {
        id: "5", 
        question: "What does CO2 emissions per capita measure?",
        answers: [
            "The total emissions produced by a country",
            "The percentage of global emissions produced by a country",
            "The average emissions produced per person",
            "The emissions produced by a country's industries alone"
        ],
        correctAnswer: "The average emissions produced per person",
        topic: "Global Emissions",
        difficulty: "Easy"
    },

    {
        id: "6", 
        question: "What conclusion can be drawn from comparing China and Palau in 2024?",
        answers: [
            "Countries with larger total emissions always have higher per-capita emissions",
            "A country can have low total emissions but high emissions per capita",
            "Smaller countries always produce fewer emissions per person",
            "Total emissions and per-capita emissions are identical measurements"
        ],
        correctAnswer: "A country can have low total emissions but high emissions per capita",
        topic: "Global Emissions",
        difficulty: "Hard"
    },

    // SECTION 2: HISTORICAL EMISSIONS

    {
        id: "7", 
        question: "What are two major factors that naturally contribute to increasing carbon emissions?",
        answers: [
            "Decreasing population and reduced resource consumption",
            "Natural population growth and increased resource needs",
            "Decreased industrialization and renewable energy",
            "Reduced transportation and manufacturing"
        ],
        correctAnswer: "Natural population growth and increased resource needs",
        topic: "Historical Emissions",
        difficulty: "Easy"
    },

    {
        id: "8", 
        question: "How has industrialization influenced the rate of carbon emissions?",
        answers: [
            "It has slowed the rate of carbon emissions",
            "It has eliminated the need for fossil fuels",
            "It has increased the rate at which carbon emissions rise",
            "It has prevented population growth"
        ],
        correctAnswer: "It has increased the rate at which carbon emissions rise",
        topic: "Historical Emissions",
        difficulty: "Medium"
    },

    {
        id: "9", 
        question: "Why has increased energy usage contributed to rising carbon emissions?",
        answers: [
            "Energy production can involve burning fossil fuels",
            "Energy usage decreases atmospheric CO2",
            "All energy is generated through renewable sources",
            "Energy consumption reduces industrial activity"
        ],
        correctAnswer: "Energy production can involve burning fossil fuels",
        topic: "Historical Emissions",
        difficulty: "Medium"
    },

    {
        id: "10", 
        question: "What does the long-term CO2 graph demonstrate about recent human activity?",
        answers: [
            "Carbon dioxide levels have remained completely constant",
            "Human activity has increased atmospheric CO2 beyond its previous natural cycle",
            "Earth has stopped experiencing natural changes in CO2",
            "Carbon dioxide levels have decreased since industrialization"
        ],
        correctAnswer: "Human activity has increased atmospheric CO2 beyond its previous natural cycle",
        topic: "Historical Emissions",
        difficulty: "Hard"
    },

    {
        id: "11", 
        question: "What is the relationship between increasing atmospheric CO2 levels and global temperatures?",
        answers: [
            "Increasing CO2 levels contribute to planetary warming",
            "Increasing CO2 levels cool the planet",
            "CO2 levels have no relationship with global temperatures",
            "Increasing CO2 levels prevent climate change"
        ],
        correctAnswer: "Increasing CO2 levels contribute to planetary warming",
        topic: "Historical Emissions",
        difficulty: "Medium"
    },

    // SECTION 3: BREAKING DOWN YOUR FOOTPRINT

    {
        id: "12", 
        question: "Which of the following is NOT one of the five major carbon footprint categories?",
        answers: [
            "Transportation",
            "Household energy",
            "Food and diet",
            "Ocean currents"
        ],
        correctAnswer: "Ocean currents",
        topic: "Footprint Categories",
        difficulty: "Easy"
    },

    {
        id: "13", 
        question: "Which three factors influence the emissions produced by transportation?",
        answers: [
            "Distance traveled, vehicle type, and fuel efficiency",
            "Vehicle color, age, and manufacturer",
            "Road length, weather, and passenger height",
            "Vehicle size, destination, and road material"
        ],
        correctAnswer: "Distance traveled, vehicle type, and fuel efficiency",
        topic: "Transportation",
        difficulty: "Medium"
    },

    {
        id: "14", 
        question: "Why can household electricity consumption contribute to carbon emissions?",
        answers: [
            "Electricity is always generated through coal",
            "Electricity can come from fossil fuel sources such as coal and natural gas",
            "Household appliances directly release methane",
            "Electricity consumption prevents renewable energy production"
        ],
        correctAnswer: "Electricity can come from fossil fuel sources such as coal and natural gas",
        topic: "Household Energy",
        difficulty: "Medium"
    },

    {
        id: "15", 
        question: "Why do certain animal products generally have higher environmental impacts than plant-based foods?",
        answers: [
            "Animal products require no agricultural resources",
            "Livestock farming contributes to greenhouse gas emissions",
            "Plant-based foods always require more transportation",
            "Animal products do not require food processing"
        ],
        correctAnswer: "Livestock farming contributes to greenhouse gas emissions",
        topic: "Food and Diet",
        difficulty: "Medium"
    },

    {
        id: "16", 
        question: "How does manufacturing consumer products contribute to carbon emissions?",
        answers: [
            "Manufacturing requires energy and raw materials",
            "Manufacturing eliminates the need for transportation",
            "Manufacturing prevents resource extraction",
            "Manufacturing only produces emissions when products are discarded"
        ],
        correctAnswer: "Manufacturing requires energy and raw materials",
        topic: "Consumption and Purchasing",
        difficulty: "Medium"
    },

    {
        id: "17", 
        question: "Which greenhouse gas can be released when organic waste decomposes in landfills?",
        answers: ["Oxygen", "Nitrogen", "Methane", "Hydrogen"],
        correctAnswer: "Methane",
        topic: "Waste Production",
        difficulty: "Easy"
    },

    {
        id: "18", 
        question: "Which activity contributes to emissions through both manufacturing and transportation?",
        answers: [
            "Purchasing new electronic devices",
            "Walking to a nearby destination",
            "Turning off unused lights",
            "Composting food scraps"
        ],
        correctAnswer: "Purchasing new electronic devices",
        topic: "Consumption and Purchasing",
        difficulty: "Hard"
    },

    // SECTION 4: REDUCING YOUR FOOTPRINT

    {
        id: "19", 
        question: "Which transportation method is generally encouraged to reduce individual carbon emissions?",
        answers: [
            "Driving alone for every trip",
            "Carpooling with others",
            "Increasing unnecessary vehicle trips",
            "Using less fuel-efficient vehicles"
        ],
        correctAnswer: "Carpooling with others",
        topic: "Reducing Transportation Emissions",
        difficulty: "Easy"
    },

    {
        id: "20", 
        question: "Which of the following is an example of conserving household energy?",
        answers: [
            "Leaving electronics running overnight",
            "Increasing unnecessary heating and cooling",
            "Replacing traditional lighting with energy-efficient LEDs",
            "Using appliances more frequently"
        ],
        correctAnswer: "Replacing traditional lighting with energy-efficient LEDs",
        topic: "Reducing Household Emissions",
        difficulty: "Easy"
    },

    {
        id: "21", 
        question: "How can reducing food waste help lower carbon emissions?",
        answers: [
            "It prevents discarded food from contributing to landfill emissions",
            "It increases the demand for agricultural production",
            "It eliminates emissions from food transportation",
            "It increases the amount of organic waste sent to landfills"
        ],
        correctAnswer: "It prevents discarded food from contributing to landfill emissions",
        topic: "Reducing Food Emissions",
        difficulty: "Medium"
    },

    {
        id: "22", 
        question: "Why is repairing damaged belongings instead of replacing them beneficial?",
        answers: [
            "It increases demand for newly manufactured products",
            "It reduces the need for additional manufacturing and resources",
            "It eliminates all household energy consumption",
            "It increases transportation emissions"
        ],
        correctAnswer: "It reduces the need for additional manufacturing and resources",
        topic: "Reducing Consumption",
        difficulty: "Medium"
    },

    {
        id: "23", 
        question: "Which of the following best describes how recycling reduces environmental impact?",
        answers: [
            "It eliminates the need for all manufacturing",
            "It reduces the need to extract and process new raw materials",
            "It increases the amount of waste sent to landfills",
            "It prevents all greenhouse gas emissions"
        ],
        correctAnswer: "It reduces the need to extract and process new raw materials",
        topic: "Reducing Waste",
        difficulty: "Medium"
    },

    {
        id: "24", 
        question: "A household wants to reduce its carbon footprint. Which combination of actions would be the most effective in doing so?",
        answers: [
            "Drive individually, purchase disposable products, and increase food waste",
            "Use public transportation, conserve electricity, and purchase fewer unnecessary items",
            "Increase heating usage, replace reusable products, and discard recyclable materials",
            "Purchase more electronics, drive longer distances, and avoid composting"
        ],
        correctAnswer: "Use public transportation, conserve electricity, and purchase fewer unnecessary items",
        topic: "Reducing Your Footprint",
        difficulty: "Hard"
    },

    {
        id: "25", 
        question: "What is the main message of the information page's conclusion?",
        answers: [
            "Individuals must completely change their lifestyles immediately",
            "Only governments can make a meaningful difference in emissions",
            "Small individual changes can collectively contribute to reducing emissions",
            "Individual choices have no influence on environmental sustainability"
        ],
        correctAnswer: "Small individual changes can collectively contribute to reducing emissions",
        topic: "Reducing Your Footprint",
        difficulty: "Hard"
    }

];

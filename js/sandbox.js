const navSearch = document.querySelector("#nav-search");
const inputField = document.querySelector("#input");
const requiredMessage = document.querySelector("#input-required");
const jobCards = document.querySelector(".job-cards");
const jobView = document.querySelector(".job-view");

const searchBttn = document.querySelector("#search-bttn");
const searchBttnJobs = document.querySelector("#search-bttn-jobs");

//JOBS
const jobName = document.querySelector("#job-name")
const jobNameView = document.querySelector("#job-name-view")
const companyName = document.querySelector("#company-name")
const companyNameView = document.querySelector("#company-name-view")

const companyLogos = 
    ["icons/google-logo.svg",
    "icons/microsoft-logo.svg",
    "icons/amazon-logo.svg",
    "icons/apple-logo.svg",
    "icons/meta-logo.svg",
    "icons/netflix-logo.svg",
    "icons/tesla-logo.svg",
    "icons/ibm-logo.svg",
    "icons/intel-logo.svg",
    "icons/oracle-logo.svg"]

const jobNames = 
    ["Software Developer",
    "Web Designer",
    "Data Analyst",
    "Project Manager",
    "Graphic Designer",
    "Marketing Specialist",
    "Customer Service Representative",
    "Human Resources Manager",
    "Accountant",
    "Sales Associate"];

const companyNames = 
    ["Google",
    "Microsoft",
    "Amazon",
    "Apple",
    "Meta",
    "Netflix",
    "Tesla",
    "IBM",
    "Intel",
    "Oracle"];

const jobSalaries = 
    ["60,000",
    "45,000",
    "50,000",
    "70,000",
    "40,000",
    "48,000",
    "30,000",
    "55,000",
    "42,000",
    "35,000"];

    const aboutJobs = 
    ["Develops, tests, and maintains software applications to meet user needs. Works with programming languages, debugging tools, and development frameworks to build reliable and scalable systems.",
    "Designs visually appealing and user-friendly websites. Focuses on layout, color schemes, typography, and user experience while ensuring the website is responsive and accessible.",
    "Collects, processes, and analyzes data to help organizations make informed decisions. Uses statistical tools and data visualization to identify trends and insights.",
    "Plans, organizes, and oversees projects to ensure they are completed on time and within budget. Coordinates with teams, manages resources, and monitors project progress.",
    "Creates visual concepts and designs for digital or print media. Works on branding materials, advertisements, social media graphics, and other creative assets.",
    "Develops and implements marketing strategies to promote products or services. Analyzes market trends, manages campaigns, and helps increase brand awareness.",
    "Assists customers by answering inquiries, resolving issues, and providing product or service information. Ensures a positive customer experience and satisfaction.",
    "Manages recruitment, employee relations, training programs, and company policies. Helps maintain a productive and supportive work environment.",
    "Prepares and analyzes financial records, ensures accuracy in financial transactions, and helps organizations comply with financial regulations.",
    "Promotes and sells products or services to customers. Builds client relationships, meets sales targets, and helps grow company revenue."];

    const companyDescriptions = 
    ["Google is a global technology company known for its search engine, cloud computing, and innovative digital products that serve billions of users worldwide.",
    "Microsoft develops software, hardware, and cloud services that power businesses and individuals around the world, including the Windows operating system and Office productivity tools.",
    "Amazon is one of the world's largest e-commerce and cloud computing companies, offering online retail services, digital streaming, and advanced logistics systems.",
    "Apple designs and manufactures consumer electronics, software, and digital services known for their sleek design and seamless ecosystem.",
    "Meta focuses on building social technology that connects people through platforms like social media, virtual reality, and digital communities.",
    "Netflix is a leading global streaming service that produces and distributes films, television series, and digital entertainment for millions of subscribers.",
    "Tesla designs and manufactures electric vehicles and energy solutions aimed at accelerating the world's transition to sustainable energy.",
    "IBM is a technology and consulting company known for innovations in cloud computing, artificial intelligence, and enterprise solutions.",
    "Intel develops advanced semiconductor chips and processors that power computers, servers, and modern digital technologies.",
    "Oracle provides enterprise software, database systems, and cloud infrastructure that help organizations manage and analyze their data."];


searchBttnJobs.addEventListener("click", jobsList);
searchBttnJobs.addEventListener("click", jobsList);
searchBttnJobs.addEventListener("keyup", function(event) {
    event.preventDefault();
    if (event.keyCode === 13) {
        document.querySelector("#search-bttn-jobs").click();
    }
});


function jobsList() {


    const keyword = inputField.value.toLowerCase();
    jobCards.innerHTML = "";

    for(let i = 0; i < jobNames.length; i++) {

        if(jobNames[i].toLowerCase().includes(keyword)) {
            jobCards.innerHTML += 
            `<div class="job-card">
                <img id="company-logo" src="${companyLogos[i]}" alt="">
                <h2 id="job-name">${jobNames[i]}</h2>
                <p id="company-name">${companyNames[i]}</p>
                <button id="job-details" data-index="${i}">Details</button>
            </div>`;
        }
    }

    const jobDetailsBttn = document.querySelectorAll("#job-details");

    for(let j = 0; j < jobDetailsBttn.length; j++) {

    jobDetailsBttn[j].addEventListener("click", function() {

        const i = this.dataset.index;

        jobView.innerHTML =
        `<div class="top">
            <img src="${companyLogos[i]}" alt="" id="company-logo">
            <p id="company-name">${companyNames[i]}</p>
            <h2 id="job-name">${jobNames[i]}</h2>
            <p id="job-salary">Php ${jobSalaries[i]} monthly</p>
        </div>

        <div class="details">
            <h2 class="title">Job Description:</h2>
            <p id="about-job">${aboutJobs[i]}</p>
        </div>
        
        <div class="about-company">
            <h2 class="title">About the Company:</h2>
            <p id="company-description">${companyDescriptions[i]}</p>
        </div>
        <button id="apply-bttn">Apply Now</button>`;
    });
}

    if(jobCards.innerHTML == "") {
        jobCards.innerHTML = `<h1 id="no-job">No listing available :(</h1>`;
        jobView.innerHTML = `<div class="top">
            <h2 id="job-name">You can do it!</h2>
            <p id="company-name">Don't lose hope :)</p>
            </div>`;
    }
}

jobsList();
jobView.innerHTML = `<div class="top">
            <h2 id="job-name">Welcome to Rizumi</h2>
            <p id="company-name">Have a great day! ;)</p>
            </div>`;








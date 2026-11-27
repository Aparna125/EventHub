function eventlist(id,name,category,date,venue,description,fee){
    return{
        id,
        name,
        category,
        date,
        venue,
        description,
        fee
    };
}

const events = [
    {
        id: 1,
        name: "CodeQuest 2026",
        category: "Coding Competition",
        date: "December 10, 2026",
        venue: "Seminar Hall",
        description: "Challenge your programming skills, solve real-world problems, and compete with talented developers.",
        fee: "₹150"
    },
    {
        id: 2,
        name: "Hackathon 2026",
        category: "Coding Competition",
        date: "December 12, 2026",
        venue: "Innovation Centre",
        description: "Work in teams to develop creative software solutions and compete for exciting prizes.",
        fee: "₹250"
    },
    {
        id: 3,
        name: "Tech Trivia Challenge",
        category: "Coding Competition",
        date: "January 05, 2027",
        venue: "Conference Room",
        description: "Test your technical knowledge and problem-solving abilities in an exciting technology quiz.",
        fee: "₹100"
    },
    {
        id: 4,
        name: "Debugging Battle",
        category: "Coding Competition",
        date: "January 18, 2027",
        venue: "Computer Lab 1",
        description: "Find and fix programming errors within a limited time and demonstrate your debugging skills.",
        fee: "₹100"
    },
    {
        id: 5,
        name: "Code Sprint",
        category: "Coding Competition",
        date: "January 22, 2027",
        venue: "Computer Lab 2",
        description: "Participate in a fast-paced programming competition and solve challenging coding problems.",
        fee: "₹150"
    },
    {
        id: 6,
        name: "Web Design Challenge",
        category: "Coding Competition",
        date: "February 02, 2027",
        venue: "Innovation Centre",
        description: "Design and develop an attractive website based on a given theme within a limited time.",
        fee: "₹150"
    },
    {
        id: 7,
        name: "Algorithm Arena",
        category: "Coding Competition",
        date: "February 10, 2027",
        venue: "Computer Lab 1",
        description: "Compete with other programmers by solving algorithmic and logical problems.",
        fee: "₹200"
    },
    {
        id: 8,
        name: "Database Challenge",
        category: "Coding Competition",
        date: "February 15, 2027",
        venue: "Computer Lab 2",
        description: "Showcase your SQL and database management skills through practical challenges.",
        fee: "₹100"
    },
    {
        id: 9,
        name: "Tech Innovation Workshop",
        category: "Technical Workshop",
        date: "December 05, 2026",
        venue: "Computer Lab 1",
        description: "Learn about emerging technologies and build practical technical skills through hands-on activities.",
        fee: "₹100"
    },
    {
        id: 10,
        name: "Web Development Bootcamp",
        category: "Technical Workshop",
        date: "December 08, 2026",
        venue: "Computer Lab 2",
        description: "Learn HTML, CSS, and JavaScript by building interactive websites with practical coding exercises.",
        fee: "₹200"
    },
    {
        id: 11,
        name: "Python Programming Workshop",
        category: "Technical Workshop",
        date: "December 28, 2026",
        venue: "Computer Lab 1",
        description: "Improve your Python programming skills through hands-on exercises and practical coding challenges.",
        fee: "₹150"
    },
    {
        id: 12,
        name: "UI/UX Design Workshop",
        category: "Technical Workshop",
        date: "January 03, 2027",
        venue: "Design Studio",
        description: "Learn the fundamentals of user interface and user experience design and create attractive prototypes.",
        fee: "₹150"
    },
    {
        id: 13,
        name: "Cyber Security Workshop",
        category: "Technical Workshop",
        date: "January 10, 2027",
        venue: "Computer Lab 2",
        description: "Understand cybersecurity basics, online threats, and techniques for protecting digital information.",
        fee: "₹200"
    },
    {
        id: 14,
        name: "Full Stack Development",
        category: "Technical Workshop",
        date: "January 20, 2027",
        venue: "Computer Lab 1",
        description: "Explore frontend and backend development and build a simple full-stack application.",
        fee: "₹250"
    },
    {
        id: 15,
        name: "Cloud Computing Workshop",
        category: "Technical Workshop",
        date: "February 05, 2027",
        venue: "Seminar Hall",
        description: "Get introduced to cloud platforms, deployment, and cloud computing services.",
        fee: "₹150"
    },
    {
        id: 16,
        name: "Mobile App Development",
        category: "Technical Workshop",
        date: "February 18, 2027",
        venue: "Computer Lab 2",
        description: "Discover mobile application development and learn to create simple mobile applications.",
        fee: "₹200"
    },
    {
        id: 17,
        name: "Tech Talk 2026",
        category: "Seminar",
        date: "December 22, 2026",
        venue: "Conference Room",
        description: "Discover new technology trends and gain knowledge from experienced professionals.",
        fee: "Free"
    },
    {
        id: 18,
        name: "AI and Machine Learning",
        category: "Seminar",
        date: "December 18, 2026",
        venue: "Main Auditorium",
        description: "Explore artificial intelligence, machine learning applications, and emerging trends in technology.",
        fee: "Free"
    },
    {
        id: 19,
        name: "Future of Robotics",
        category: "Seminar",
        date: "January 06, 2027",
        venue: "Main Auditorium",
        description: "Discover how robotics is transforming industries, healthcare, and everyday life.",
        fee: "Free"
    },
    {
        id: 20,
        name: "Women in Technology",
        category: "Seminar",
        date: "January 14, 2027",
        venue: "Seminar Hall",
        description: "Explore the achievements, experiences, and opportunities of women in the technology industry.",
        fee: "Free"
    },
    {
        id: 21,
        name: "Data Science Trends",
        category: "Seminar",
        date: "January 25, 2027",
        venue: "Conference Room",
        description: "Understand data science applications, analytics, and current industry trends.",
        fee: "Free"
    },
    {
        id: 22,
        name: "Blockchain Technology",
        category: "Seminar",
        date: "February 01, 2027",
        venue: "Main Auditorium",
        description: "Learn about blockchain concepts, cryptocurrency technology, and real-world applications.",
        fee: "₹50"
    },
    {
        id: 23,
        name: "Green Technology",
        category: "Seminar",
        date: "February 12, 2027",
        venue: "Seminar Hall",
        description: "Explore sustainable technologies and innovative solutions for environmental challenges.",
        fee: "Free"
    },
    {
        id: 24,
        name: "Entrepreneurship Talk",
        category: "Seminar",
        date: "February 20, 2027",
        venue: "Conference Room",
        description: "Learn about startup ideas, business development, and entrepreneurship from industry experts.",
        fee: "Free"
    },
    {
        id: 25,
        name: "Vibrance Fest 2026",
        category: "Cultural Event",
        date: "December 20, 2026",
        venue: "College Open Stage",
        description: "Celebrate creativity and talent through exciting music, dance, art, and cultural performances.",
        fee: "₹50"
    },
    {
        id: 26,
        name: "Campus Talent Show",
        category: "Cultural Event",
        date: "December 24, 2026",
        venue: "College Open Stage",
        description: "Showcase your talents in music, dance, drama, and other creative performances.",
        fee: "₹50"
    },
    {
        id: 27,
        name: "Digital Art Exhibition",
        category: "Cultural Event",
        date: "January 12, 2027",
        venue: "College Art Gallery",
        description: "Explore creative digital artworks and showcase your artistic talent through an interactive exhibition.",
        fee: "₹50"
    },
    {
        id: 28,
        name: "Rhythm Night",
        category: "Cultural Event",
        date: "January 16, 2027",
        venue: "College Open Stage",
        description: "Enjoy an exciting evening of music, singing, and live performances by students.",
        fee: "₹100"
    },
    {
        id: 29,
        name: "Traditional Day",
        category: "Cultural Event",
        date: "January 28, 2027",
        venue: "College Auditorium",
        description: "Celebrate traditional clothing, culture, art, and heritage through student performances.",
        fee: "Free"
    },
    {
        id: 30,
        name: "Photography Contest",
        category: "Cultural Event",
        date: "February 04, 2027",
        venue: "College Art Gallery",
        description: "Capture creative moments and participate in a photography competition.",
        fee: "₹50"
    },
    {
        id: 31,
        name: "Drama and Theatre Fest",
        category: "Cultural Event",
        date: "February 14, 2027",
        venue: "Main Auditorium",
        description: "Experience entertaining stage performances, drama, and theatre presentations.",
        fee: "₹75"
    },
    {
        id: 32,
        name: "Food and Culture Fest",
        category: "Cultural Event",
        date: "February 25, 2027",
        venue: "College Ground",
        description: "Explore different cuisines, cultural traditions, and creative food stalls.",
        fee: "₹50"
    },
    {
        id: 33,
        name: "Future Connect",
        category: "Career Development",
        date: "December 15, 2026",
        venue: "Main Auditorium",
        description: "Explore career opportunities, gain valuable industry insights, and learn essential skills from experienced professionals.",
        fee: "Free"
    },
    {
        id: 34,
        name: "Resume Building Workshop",
        category: "Career Development",
        date: "December 26, 2026",
        venue: "Seminar Hall",
        description: "Learn how to create an effective resume, highlight your skills, and prepare for job applications.",
        fee: "Free"
    },
    {
        id: 35,
        name: "Leadership and Teamwork",
        category: "Career Development",
        date: "January 08, 2027",
        venue: "Main Auditorium",
        description: "Develop communication, leadership, and teamwork skills through interactive activities.",
        fee: "Free"
    },
    {
        id: 36,
        name: "Interview Preparation",
        category: "Career Development",
        date: "January 17, 2027",
        venue: "Seminar Hall",
        description: "Practice interview techniques and learn how to confidently answer common interview questions.",
        fee: "Free"
    },
    {
        id: 37,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "January 30, 2027",
        venue: "Conference Room",
        description: "Explore different career paths and receive guidance on choosing the right professional direction.",
        fee: "Free"
    },
    {
        id: 38,
        name: "LinkedIn Profile Building",
        category: "Career Development",
        date: "February 07, 2027",
        venue: "Computer Lab 1",
        description: "Learn to create a professional LinkedIn profile and build your online professional network.",
        fee: "Free"
    },
    {
        id: 39,
        name: "Group Discussion Training",
        category: "Career Development",
        date: "February 16, 2027",
        venue: "Seminar Hall",
        description: "Improve communication, confidence, and teamwork through group discussion practice.",
        fee: "Free"
    },
    {
        id: 40,
        name: "Industry Expert Interaction",
        category: "Career Development",
        date: "February 28, 2027",
        venue: "Main Auditorium",
        description: "Interact with industry professionals and understand workplace expectations and career opportunities.",
        fee: "Free"
    }
];

let eventName = document.getElementById('search-key');
let eventsContainer = document.getElementById('events');
let categoryFilter = document.getElementById('category-filter');

function displayEvents(eventList) {
    eventsContainer.innerHTML = "";
    if (eventList.length === 0) {
        eventsContainer.innerHTML = "No matching events found!";
        return;
    }
    for (let event of eventList) {
        eventsContainer.innerHTML += `
            <div class="event-body">
                <h3 class="event-title">${event.name}</h3>
                <p>${event.category}</p>
                <p>${event.date}</p>
                <p>${event.venue}</p>
                <p>${event.description}</p>
                <p>${event.fee}<p/>
                <a href="registration.html"><button class="btn">Register Now</button></a>
            </div>`;
    }
}

function search() {
    let searchValue = eventName.value.trim().toLowerCase();
    let selectedCategory = categoryFilter.value;
    let filteredEvents = events.filter(function (event) {
    let matchesName = event.name.toLowerCase().includes(searchValue);
    let matchesCategory =selectedCategory === "" ||event.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    displayEvents(filteredEvents);
}
document.querySelector('.search_bar .btn')
    .addEventListener('click', search);

categoryFilter.addEventListener('change', search);
displayEvents(events);
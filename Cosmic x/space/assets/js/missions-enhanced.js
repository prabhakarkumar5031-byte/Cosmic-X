const MISSIONS = [
  {
    id: 1,
    name: "Sputnik 1",
    agency: "Soviet Union",
    date: "October 4, 1957",
    type: "Satellite",
    status: "Success",
    duration: "3 months",
    description: "The first artificial satellite to orbit Earth, marking the beginning of the space age.",
    achievements: [
      "First artificial satellite",
      "Proved satellite technology was viable",
      "Triggered the Space Race"
    ],
    crew: "Uncrewed",
    cost: "$1.4 billion (in today's money)",
    significance: "Opened the door to space exploration and satellite communications"
  },
  {
    id: 2,
    name: "Vostok 1",
    agency: "Soviet Union",
    date: "April 12, 1961",
    type: "Human Spaceflight",
    status: "Success",
    duration: "108 minutes",
    description: "First human spaceflight, carrying Yuri Gagarin into orbit around Earth.",
    achievements: [
      "First human in space",
      "First complete orbit of Earth by human",
      "Proved humans could survive in space"
    ],
    crew: "Yuri Gagarin",
    cost: "$2.4 billion (in today's money)",
    significance: "Humanity's first step into space exploration"
  },
  {
    id: 3,
    name: "Apollo 11",
    agency: "NASA",
    date: "July 20, 1969",
    type: "Lunar Landing",
    status: "Success",
    duration: "8 days, 3 hours",
    description: "First manned mission to land on the Moon, with Neil Armstrong and Buzz Aldrin walking on the lunar surface.",
    achievements: [
      "First humans on the Moon",
      "First lunar sample return",
      "Achieved Kennedy's goal before 1970"
    ],
    crew: "Neil Armstrong, Buzz Aldrin, Michael Collins",
    cost: "$25.4 billion (in today's money)",
    significance: "Humanity's greatest exploration achievement"
  },
  {
    id: 4,
    name: "Viking 1",
    agency: "NASA",
    date: "July 20, 1976",
    type: "Mars Landing",
    status: "Success",
    duration: "6 years, 3 months (lander)",
    description: "First successful landing on Mars, conducting extensive scientific experiments and searching for life.",
    achievements: [
      "First successful Mars landing",
      "First images from Mars surface",
      "Longest operational Mars lander until 1997"
    ],
    crew: "Uncrewed",
    cost: "$1 billion (in today's money)",
    significance: "Pioneered Mars surface exploration"
  },
  {
    id: 5,
    name: "Voyager 1",
    agency: "NASA",
    date: "September 5, 1977",
    type: "Outer Solar System",
    status: "Active",
    duration: "46+ years (ongoing)",
    description: "Grand Tour of outer planets, now the most distant human-made object from Earth.",
    achievements: [
      "First detailed images of Jupiter and Saturn",
      "Discovered active volcanoes on Io",
      "First spacecraft to enter interstellar space"
    ],
    crew: "Uncrewed",
    cost: "$895 million (in today's money)",
    significance: "Revolutionized our understanding of outer planets"
  },
  {
    id: 6,
    name: "Hubble Space Telescope",
    agency: "NASA/ESA",
    date: "April 24, 1990",
    type: "Space Telescope",
    status: "Active",
    duration: "33+ years (ongoing)",
    description: "Revolutionary space telescope that has transformed our understanding of the universe.",
    achievements: [
      "Determined the age of the universe",
      "Discovered dark energy",
      "Captured iconic images of distant galaxies"
    ],
    crew: "Uncrewed (serviced by astronauts 5 times)",
    cost: "$16 billion (total including servicing)",
    significance: "Most productive scientific instrument ever built"
  },
  {
    id: 7,
    name: "Mars Pathfinder",
    agency: "NASA",
    date: "July 4, 1997",
    type: "Mars Rover",
    status: "Success",
    duration: "3 months (lander), 83 days (rover)",
    description: "First successful Mars rover mission, proving mobile exploration was possible on Mars.",
    achievements: [
      "First successful Mars rover",
      "First airbag landing system",
      "Proven Mars rover technology"
    ],
    crew: "Uncrewed",
    cost: "$280 million (in today's money)",
    significance: "Pioneered modern Mars rover exploration"
  },
  {
    id: 8,
    name: "International Space Station",
    agency: "NASA/Roscosmos/ESA/JAXA/CSA",
    date: "November 20, 1998",
    type: "Space Station",
    status: "Active",
    duration: "25+ years (ongoing)",
    description: "Largest human-made structure in space, continuously occupied since November 2000.",
    achievements: [
      "Longest continuous human presence in space",
      "International cooperation in space",
      "Thousands of scientific experiments"
    ],
    crew: "7 astronauts (typical)",
    cost: "$150 billion (total construction)",
    significance: "Humanity's permanent outpost in space"
  },
  {
    id: 9,
    name: "Spirit & Opportunity",
    agency: "NASA",
    date: "January 4 & 25, 2004",
    type: "Mars Rovers",
    status: "Success",
    duration: "Spirit: 6 years, Opportunity: 15 years",
    description: "Twin Mars rovers that revolutionized our understanding of Mars and proved past water presence.",
    achievements: [
      "Evidence of past water on Mars",
      "Longest Mars surface operations",
      "Discovered diverse Martian geology"
    ],
    crew: "Uncrewed",
    cost: "$1 billion (combined)",
    significance: "Transformed Mars exploration strategy"
  },
  {
    id: 10,
    name: "Curiosity Rover",
    agency: "NASA",
    date: "August 6, 2012",
    type: "Mars Rover",
    status: "Active",
    duration: "11+ years (ongoing)",
    description: "Advanced Mars rover analyzing rock samples and searching for signs of habitable conditions.",
    achievements: [
      "Evidence of ancient habitable environments",
      "First drilling on Mars",
      "Radiation measurements for human missions"
    ],
    crew: "Uncrewed",
    cost: "$2.5 billion",
    significance: "Most advanced Mars laboratory ever sent"
  },
  {
    id: 11,
    name: "New Horizons",
    agency: "NASA",
    date: "January 19, 2006",
    type: "Outer Solar System",
    status: "Active",
    duration: "17+ years (ongoing)",
    description: "First mission to explore Pluto and the Kuiper Belt, revealing a complex and active world.",
    achievements: [
      "First Pluto flyby",
      "Discovered Pluto's heart-shaped glacier",
      "Exploring Kuiper Belt objects"
    ],
    crew: "Uncrewed",
    cost: "$700 million",
    significance: "Completed our initial solar system exploration"
  },
  {
    id: 12,
    name: "James Webb Space Telescope",
    agency: "NASA/ESA/CSA",
    date: "December 25, 2021",
    type: "Space Telescope",
    status: "Active",
    duration: "2+ years (ongoing)",
    description: "Most powerful space telescope ever built, observing the earliest galaxies and star formation.",
    achievements: [
      "Deepest infrared images of universe",
      "First detection of atmosphere on exoplanets",
      "Observing first galaxies after Big Bang"
    ],
    crew: "Uncrewed",
    cost: "$10 billion",
    significance: "Revolutionizing astronomy and cosmology"
  },
  {
    id: 13,
    name: "Perseverance Rover",
    agency: "NASA",
    date: "February 18, 2021",
    type: "Mars Rover",
    status: "Active",
    duration: "3+ years (ongoing)",
    description: "Advanced Mars rover collecting samples for future return and testing oxygen production technology.",
    achievements: [
      "First oxygen production on Mars",
      "Collecting samples for return to Earth",
      "Ingenuity helicopter flights"
    ],
    crew: "Uncrewed",
    cost: "$2.7 billion",
    significance: "Preparing for human Mars exploration"
  },
  {
    id: 14,
    name: "Artemis I",
    agency: "NASA",
    date: "November 16, 2022",
    type: "Lunar Mission",
    status: "Success",
    duration: "25.5 days",
    description: "First uncrewed test flight of NASA's Space Launch System and Orion capsule for lunar missions.",
    achievements: [
      "First SLS launch success",
      "Orion's lunar orbit test",
      "Longest duration for Orion spacecraft"
    ],
    crew: "Uncrewed",
    cost: "$4.1 billion",
    significance: "First step in returning humans to the Moon"
  },
  {
    id: 15,
    name: "Chandrayaan-3",
    agency: "ISRO",
    date: "August 23, 2023",
    type: "Lunar Landing",
    status: "Success",
    duration: "14 days (planned)",
    description: "India's successful lunar landing mission, making India the fourth country to land on the Moon.",
    achievements: [
      "First landing near lunar south pole",
      "Fourth country to achieve lunar landing",
      "Demonstrated cost-effective lunar exploration"
    ],
    crew: "Uncrewed",
    cost: "$75 million",
    significance: "Major achievement for India's space program"
  }
];

function renderMissions() {
  const timeline = document.getElementById('missionTimeline');
  if (!timeline) return;

  timeline.innerHTML = MISSIONS.map(mission => `
    <div class="timeline-item">
      <div class="timeline-marker ${mission.status.toLowerCase()}"></div>
      <div class="timeline-content card card--glass">
        <div class="mission-header">
          <h3>${mission.name}</h3>
          <span class="mission-date">${mission.date}</span>
        </div>
        
        <div class="mission-meta">
          <span class="mission-agency">${mission.agency}</span>
          <span class="mission-type">${mission.type}</span>
          <span class="mission-status status-${mission.status.toLowerCase()}">${mission.status}</span>
        </div>
        
        <p class="mission-description">${mission.description}</p>
        
        <div class="mission-details">
          <div class="detail-section">
            <h4>Key Achievements</h4>
            <ul>
              ${mission.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
          </div>
          
          <div class="detail-grid">
            <div class="detail-item">
              <strong>Crew:</strong> ${mission.crew}
            </div>
            <div class="detail-item">
              <strong>Duration:</strong> ${mission.duration}
            </div>
            <div class="detail-item">
              <strong>Cost:</strong> ${mission.cost}
            </div>
          </div>
          
          <div class="detail-section">
            <h4>Historical Significance</h4>
            <p>${mission.significance}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', renderMissions);

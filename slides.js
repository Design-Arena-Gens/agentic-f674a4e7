const slides = [
  { title: "Brand Name", body: "AI For Everyday" },
  {
    title: "Brand Personality",
    body: "Smart, Modern, Helpful, Futuristic, Simple, Trustworthy",
  },
  {
    title: "Tone of Voice",
    body: "Clear, Simple, Educational, Trendy, Conversational, Action-focused",
  },
  {
    title: "Brand Purpose",
    body: "Educate people on how AI can simplify daily life, boost productivity, and make tasks easier.",
  },
  {
    title: "Mission Statement",
    body: "To simplify AI for everyone and make technology a part of daily habits to improve life, productivity, and creativity.",
  },
  {
    title: "Vision",
    body: "Become the most trusted source for practical AI hacks and daily automation.",
  },
  {
    title: "Brand Values",
    body: "Simplicity, Utility, Innovation, Education, Honesty",
  },
  {
    title: "Primary Audience",
    body: "Students, Job Seekers, Creatives, Busy Professionals, Lifelong Learners",
  },
  {
    title: "Secondary Audience",
    body: "Small Business Owners, Freelancers, Tech Enthusiasts, Educators, Parents exploring AI tools",
  },
  {
    title: "Value Proposition",
    body: "Daily, actionable AI guidance, tutorials, and toolkits designed for real-world productivity.",
  },
  {
    title: "Brand Promise",
    body: "We make AI accessible and actionable every day, without jargon or overwhelm.",
  },
  {
    title: "Brand Differentiators",
    body: "Daily micro-lessons, curated tool reviews, real-life automation case studies, trusted community support.",
  },
  {
    title: "Key Messages",
    body: "AI simplifies daily tasks; small automations create big productivity gains; everyone can learn AI step-by-step.",
  },
  {
    title: "Elevator Pitch",
    body: "AI For Everyday is the go-to hub for practical AI tips that help you automate tasks, stay organized, and unlock creativity.",
  },
  { title: "Tagline", body: "Simplify Your Day with AI." },
  {
    title: "Brand Voice Guidelines",
    body: "Use friendly, confident language; explain advanced ideas with relatable analogies; encourage action with clear next steps.",
  },
  {
    title: "Visual Style",
    body: "Minimalist layouts, bold typography, high-contrast colors, gradient accents, and subtle motion cues.",
  },
  {
    title: "Color Palette",
    body: "Midnight Navy #101A34, Electric Blue #2563EB, Neon Mint #6EE7B7, Soft Gray #F2F4F8, Pure White #FFFFFF",
  },
  {
    title: "Typography",
    body: "Headings: Inter SemiBold; Body: Inter Regular; Accent: Space Grotesk; maintain 1.4 line height for readability.",
  },
  {
    title: "Imagery Style",
    body: "Use lifestyle imagery of people using tech, abstract AI patterns, interface mockups, and soft lighting.",
  },
  {
    title: "Content Pillars",
    body: "Productivity workflows, automation tutorials, tool reviews, success stories, and AI ethics insights.",
  },
  {
    title: "Distribution Channels",
    body: "Website blog, email newsletters, LinkedIn, Instagram reels, YouTube explainers, and community forums.",
  },
  {
    title: "Call to Action",
    body: "Join the AI For Everyday newsletter to receive daily automation tips and step-by-step guides.",
  },
];

const slidesContainer = document.getElementById("slides");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");
const slideCount = document.getElementById("slide-count");
const progressBar = document.getElementById("progress-bar");

let currentIndex = 0;

function renderSlides() {
  slides.forEach((slide, index) => {
    const slideElement = document.createElement("article");
    slideElement.className = "slide";
    slideElement.dataset.index = index.toString();

    const title = document.createElement("h1");
    title.className = "slide-title";
    title.textContent = slide.title;

    const body = document.createElement("div");
    body.className = "slide-body";
    const paragraph = document.createElement("p");
    paragraph.textContent = slide.body;
    body.appendChild(paragraph);

    slideElement.appendChild(title);
    slideElement.appendChild(body);
    slidesContainer.appendChild(slideElement);
  });
}

function updateSlides(nextIndex) {
  const slideElements = document.querySelectorAll(".slide");
  slideElements.forEach((slideElement) => {
    slideElement.classList.toggle(
      "active",
      Number(slideElement.dataset.index) === nextIndex
    );
  });

  slideCount.textContent = `${nextIndex + 1} / ${slides.length}`;
  progressBar.style.width = `${((nextIndex + 1) / slides.length) * 100}%`;

  prevButton.disabled = nextIndex === 0;
  nextButton.disabled = nextIndex === slides.length - 1;
}

function goToSlide(index) {
  const boundedIndex = Math.max(0, Math.min(slides.length - 1, index));
  currentIndex = boundedIndex;
  updateSlides(boundedIndex);
}

function handleKeydown(event) {
  if (event.key === "ArrowRight" || event.key === "PageDown") {
    goToSlide(currentIndex + 1);
  }
  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    goToSlide(currentIndex - 1);
  }
  if (event.key === "Home") {
    goToSlide(0);
  }
  if (event.key === "End") {
    goToSlide(slides.length - 1);
  }
}

renderSlides();
updateSlides(currentIndex);

prevButton.addEventListener("click", () => goToSlide(currentIndex - 1));
nextButton.addEventListener("click", () => goToSlide(currentIndex + 1));
document.addEventListener("keydown", handleKeydown);

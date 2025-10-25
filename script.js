// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLinks")

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active")
})

// Close menu when link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active")
  })
})

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Typing animation
const typingText = document.querySelector(".typing-text")
const text = typingText.textContent
typingText.textContent = ""

let index = 0
function typeText() {
  if (index < text.length) {
    typingText.textContent += text.charAt(index)
    index++
    setTimeout(typeText, 50)
  }
}

// Start typing animation when page loads
window.addEventListener("load", () => {
  typeText()
})

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe all animated elements
document.querySelectorAll(".section-title, .skill-card, .info-item, .about-content").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Parallax effect on scroll
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallaxElements = document.querySelectorAll(".hero-image")

  parallaxElements.forEach((el) => {
    el.style.transform = `translateY(${scrolled * 0.5}px)`
  })
})

// Form submission
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form values
    const formData = new FormData(contactForm)

    // Show success message
    const submitButton = contactForm.querySelector(".submit-button")
    const originalText = submitButton.textContent
    submitButton.textContent = "Yuborildi! ✓"
    submitButton.disabled = true

    // Reset form
    contactForm.reset()

    // Reset button after 3 seconds
    setTimeout(() => {
      submitButton.textContent = originalText
      submitButton.disabled = false
    }, 3000)
  })
}

// Add stars to hero section
function createStars() {
  const starsContainer = document.querySelector(".stars")
  const starCount = 50

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div")
    star.style.position = "absolute"
    star.style.width = Math.random() * 2 + "px"
    star.style.height = star.style.width
    star.style.background = "white"
    star.style.borderRadius = "50%"
    star.style.left = Math.random() * 100 + "%"
    star.style.top = Math.random() * 100 + "%"
    star.style.opacity = Math.random() * 0.5 + 0.3
    star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`
    starsContainer.appendChild(star)
  }
}

// Add twinkle animation
const style = document.createElement("style")
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`
document.head.appendChild(style)

createStars()

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(15, 23, 42, 0.95)"
    navbar.style.borderBottomColor = "rgba(99, 102, 241, 0.3)"
  } else {
    navbar.style.background = "rgba(15, 23, 42, 0.8)"
    navbar.style.borderBottomColor = "rgba(51, 65, 85, 0.3)"
  }
})

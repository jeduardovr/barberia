// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLinks")

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active")
  menuToggle.classList.toggle("active")
})

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active")
    menuToggle.classList.remove("active")
  })
})

// Header scroll effect
const header = document.getElementById("header")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Gallery Lightbox
const galleryItems = document.querySelectorAll(".gallery-item")
const lightbox = document.getElementById("lightbox")
const lightboxImage = document.getElementById("lightboxImage")
const lightboxClose = document.getElementById("lightboxClose")
const lightboxPrev = document.getElementById("lightboxPrev")
const lightboxNext = document.getElementById("lightboxNext")

let currentImageIndex = 0
const images = Array.from(galleryItems).map((item) => item.querySelector("img").src)

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentImageIndex = index
    openLightbox()
  })
})

function openLightbox() {
  lightbox.classList.add("active")
  updateLightboxImage()
  document.body.style.overflow = "hidden"
}

function closeLightbox() {
  lightbox.classList.remove("active")
  document.body.style.overflow = ""
}

function updateLightboxImage() {
  lightboxImage.src = images[currentImageIndex]
  lightboxImage.alt = `Imagen ${currentImageIndex + 1}`
}

lightboxClose.addEventListener("click", closeLightbox)

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox()
  }
})

lightboxPrev.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex - 1 + images.length) % images.length
  updateLightboxImage()
})

lightboxNext.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex + 1) % images.length
  updateLightboxImage()
})

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return

  if (e.key === "Escape") {
    closeLightbox()
  } else if (e.key === "ArrowLeft") {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length
    updateLightboxImage()
  } else if (e.key === "ArrowRight") {
    currentImageIndex = (currentImageIndex + 1) % images.length
    updateLightboxImage()
  }
})

// Testimonials Carousel
const testimonialsTrack = document.getElementById("testimonialsTrack")
const testimonialsDots = document.getElementById("testimonialsDots")
const testimonialCards = document.querySelectorAll(".testimonial-card")

let currentTestimonial = 0
const testimonialCount = testimonialCards.length

// Create dots
for (let i = 0; i < testimonialCount; i++) {
  const dot = document.createElement("div")
  dot.classList.add("testimonial-dot")
  if (i === 0) dot.classList.add("active")
  dot.addEventListener("click", () => goToTestimonial(i))
  testimonialsDots.appendChild(dot)
}

const dots = document.querySelectorAll(".testimonial-dot")

function updateTestimonials() {
  testimonialsTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentTestimonial)
  })
}

function goToTestimonial(index) {
  currentTestimonial = index
  updateTestimonials()
  resetAutoplay()
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonialCount
  updateTestimonials()
}

// Auto-advance testimonials
let autoplayInterval = setInterval(nextTestimonial, 5000)

function resetAutoplay() {
  clearInterval(autoplayInterval)
  autoplayInterval = setInterval(nextTestimonial, 5000)
}

// Contact Form
const contactForm = document.getElementById("contactForm")
const formSuccess = document.getElementById("formSuccess")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)

  console.log("[v0] Form submitted:", data)

  // Simulate form submission
  contactForm.style.display = "none"
  formSuccess.classList.add("active")

  // Reset form after 5 seconds
  setTimeout(() => {
    contactForm.reset()
    contactForm.style.display = "block"
    formSuccess.classList.remove("active")
  }, 5000)
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerOffset = 80
      const elementPosition = target.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  })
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

// Observe service cards, team cards, etc.
document.querySelectorAll(".service-card, .team-card, .gallery-item").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

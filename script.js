// ===== NAVIGATION =====
const navbar = document.getElementById("navbar")
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")
const navLinks = document.querySelectorAll(".nav-link")

// Scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Mobile menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close menu on link click
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Active link on scroll
const sections = document.querySelectorAll("section[id]")

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight
    const sectionTop = section.offsetTop - 100
    const sectionId = section.getAttribute("id")

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.add("active")
    } else {
      document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.remove("active")
    }
  })
})

const scrollIndicator = document.querySelector(".scroll-indicator")
if (scrollIndicator) {
  scrollIndicator.addEventListener("click", () => {
    const uslugiSection = document.getElementById("uslugi")
    if (uslugiSection) {
      uslugiSection.scrollIntoView({ behavior: "smooth" })
    }
  })
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observe elements for fade-in animation
const fadeElements = document.querySelectorAll(".service-card, .occasion-card, .gallery-item, .kontakt-item")
fadeElements.forEach((el) => {
  el.classList.add("fade-in")
  observer.observe(el)
})

// ===== 3D TILT EFFECT =====
const tiltElements = document.querySelectorAll("[data-tilt]")

tiltElements.forEach((element) => {
  element.addEventListener("mousemove", (e) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10

    element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
  })

  element.addEventListener("mouseleave", () => {
    element.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)"
  })
})

// ===== PARALLAX EFFECT =====
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const shapes = document.querySelectorAll(".shape")

  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 0.1
    shape.style.transform = `translateY(${scrolled * speed}px)`
  })
})

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))

    if (target) {
      const offsetTop = target.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// ===== GALLERY LIGHTBOX EFFECT =====
const galleryItems = document.querySelectorAll(".gallery-item")

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img")
    const lightbox = document.createElement("div")
    lightbox.className = "lightbox"
    lightbox.innerHTML = `
            <div class="lightbox-content">
                <img src="${img.src}" alt="${img.alt}">
                <button class="lightbox-close">&times;</button>
            </div>
        `

    document.body.appendChild(lightbox)
    document.body.style.overflow = "hidden"

    setTimeout(() => {
      lightbox.style.opacity = "1"
    }, 10)

    const closeBtn = lightbox.querySelector(".lightbox-close")
    const closeLightbox = () => {
      lightbox.style.opacity = "0"
      setTimeout(() => {
        document.body.removeChild(lightbox)
        document.body.style.overflow = ""
      }, 300)
    }

    closeBtn.addEventListener("click", closeLightbox)
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox()
      }
    })
  })
})

// Add lightbox styles dynamically
const lightboxStyles = document.createElement("style")
lightboxStyles.innerHTML = `
    .lightbox {
        position: fixed;
        inset: 0;
        background: rgba(10, 14, 39, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
        backdrop-filter: blur(10px);
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        animation: lightboxZoom 0.3s ease;
    }
    
    .lightbox-content img {
        max-width: 100%;
        max-height: 90vh;
        border-radius: 10px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    }
    
    .lightbox-close {
        position: absolute;
        top: -50px;
        right: 0;
        background: var(--color-light);
        color: var(--color-dark);
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .lightbox-close:hover {
        background: var(--color-primary);
        color: var(--color-light);
        transform: rotate(90deg);
    }
    
    @keyframes lightboxZoom {
        from {
            transform: scale(0.8);
            opacity: 0;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }
`
document.head.appendChild(lightboxStyles)

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)

  console.log("Form submitted:", data)

  // Show success message
  const successMessage = document.createElement("div")
  successMessage.className = "success-message"
  successMessage.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✓</div>
            <h3>Dziękujemy za kontakt!</h3>
            <p>Odezwiemy się wkrótce</p>
        </div>
    `

  document.body.appendChild(successMessage)

  setTimeout(() => {
    successMessage.style.opacity = "1"
    successMessage.style.transform = "scale(1)"
  }, 10)

  setTimeout(() => {
    successMessage.style.opacity = "0"
    successMessage.style.transform = "scale(0.8)"
    setTimeout(() => {
      document.body.removeChild(successMessage)
    }, 300)
  }, 3000)

  contactForm.reset()
})

// Add success message styles
const successStyles = document.createElement("style")
successStyles.innerHTML = `
    .success-message {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.8);
        background: var(--color-light);
        padding: 3rem;
        border-radius: 20px;
        box-shadow: var(--shadow-xl);
        z-index: 10001;
        opacity: 0;
        transition: all 0.3s ease;
        text-align: center;
    }
    
    .success-icon {
        width: 80px;
        height: 80px;
        background: var(--gradient-primary);
        color: var(--color-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        margin: 0 auto 1rem;
        animation: successBounce 0.6s ease;
    }
    
    .success-content h3 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
        color: var(--color-dark);
    }
    
    .success-content p {
        color: var(--color-gray);
    }
    
    @keyframes successBounce {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
    }
`
document.head.appendChild(successStyles)

// ===== TEXT ANIMATION ON SCROLL =====
const animateText = () => {
  const textElements = document.querySelectorAll(".section-title, .section-description")

  textElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top
    const elementBottom = element.getBoundingClientRect().bottom

    if (elementTop < window.innerHeight && elementBottom > 0) {
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
    }
  })
}

window.addEventListener("scroll", animateText)
animateText()

// ===== LOADING ANIMATION =====
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease"
    document.body.style.opacity = "1"
  }, 100)
})

console.log("🎉 EVENT HORIZON - Website loaded successfully!")

document.addEventListener("DOMContentLoaded", function () {
  
  // --- Initialize Dynamic UI Content ---
  function initializeDynamicContent() {
    const userProfile = JSON.parse(sessionStorage.getItem('userPortfolio'));
    if (userProfile) {
      document.getElementById('portfolio-name').textContent = userProfile.name;
      document.getElementById('portfolio-role').textContent = userProfile.role;
      const typingText = document.querySelector(".typing");
      if (typingText) typingText.textContent = userProfile.role;
      
      document.getElementById('portfolio-bio').textContent = userProfile.bio;
      document.getElementById('portfolio-about').innerHTML = userProfile.about;

      const heroImg = document.querySelector('.hero-img');
      if(heroImg) {
          heroImg.innerHTML = '';
      }

      const skillsGrid = document.getElementById('portfolio-skills-grid');
      skillsGrid.innerHTML = '';
      userProfile.skills.forEach((skill, index) => {
        const skillBox = document.createElement('div');
        skillBox.className = 'skill-box';
        skillBox.setAttribute('data-aos', 'fade-up');
        skillBox.setAttribute('data-aos-delay', `${50 * index}`);
        skillBox.innerHTML = `<div class="skill-name">${skill.trim()}</div>`;
        skillsGrid.appendChild(skillBox);
      });

      const projectsGrid = document.querySelector('#projects-section .projects-grid');
      projectsGrid.innerHTML = '';
      if (userProfile.projects && userProfile.projects.length > 0) {
        userProfile.projects.forEach((project, index) => {
            if (project.trim() === '') return;
            const [title, description] = project.split(':');
            const projectArticle = document.createElement('article');
            projectArticle.className = 'project glass';
            projectArticle.setAttribute('data-aos', 'flip-left');
            projectArticle.setAttribute('data-aos-delay', `${80 * index}`);
            projectArticle.innerHTML = `<h3>${title ? title.trim() : 'New Project'}</h3><p>${description ? description.trim() : 'No description.'}</p>`;
            projectsGrid.appendChild(projectArticle);
        });
      }

      document.querySelector('.professional-skills').style.display = 'none';
      document.getElementById('certifications-section').style.display = 'none';
      document.getElementById('faq-section').style.display = 'none';

      document.getElementById('experienceUiBtn').style.display = 'none';
      document.getElementById('backToOriginalBtn').style.display = 'inline-block';
    } else {
        document.getElementById('experienceUiBtn').style.display = 'inline-block';
        document.getElementById('backToOriginalBtn').style.display = 'none';
        document.querySelector('.professional-skills').style.display = 'flex';
        document.getElementById('certifications-section').style.display = 'block';
        document.getElementById('faq-section').style.display = 'block';
    }
  }
  
  initializeDynamicContent();

  // --- Toast Notification ---
  function showToast(message, isError = false) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : 'success'}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 5000);
  }

  // --- Logo redirect ---
  const logo = document.querySelector(".logo a");
  if(logo) {
      logo.addEventListener("click", function(e) {
        e.preventDefault();
        sessionStorage.removeItem('userPortfolio');
        window.location.href = "portfolio.html";
      });
  }

  // --- Typing Effect (Preserving Tanuja's original words) ---
  const typingText = document.querySelector(".typing");
  if (typingText) {
    const words = ["Testing Specialist", "QA Engineer", "Automation Expert"];
    let i = 0, j = 0, isDeleting = false;
    function typeEffect() {
        if (sessionStorage.getItem('userPortfolio')) return;
        const currentWord = words[i];
        typingText.textContent = currentWord.substring(0, j);
        if (!isDeleting && j < currentWord.length) {
            j++; setTimeout(typeEffect, 150);
        } else if (isDeleting && j > 0) {
            j--; setTimeout(typeEffect, 100);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) i = (i + 1) % words.length;
            setTimeout(typeEffect, 900);
        }
    }
    typeEffect();
  }

  // --- Skills Circle Animation ---
  document.querySelectorAll(".circle").forEach(circle => {
    const percent = circle.getAttribute("data-percent");
    const small = circle.querySelector("small");
    let count = 0;
    const interval = setInterval(() => {
      if (count < percent) {
        count++;
        small.textContent = count + "%";
      } else { clearInterval(interval); }
    }, 20);
  });

  // --- EmailJS Setup (Using Tanuja's original Public Key) ---
  if (typeof emailjs !== "undefined") {
    emailjs.init("3xxO7rInDxd1vUhn-"); 
  } else { console.warn("EmailJS SDK not loaded."); }
  
  let emailTarget = 'tanuja'; // Default target

  // --- Popup Controls ---
  const contactPopup = document.getElementById("popupForm");
  const recipientChoicePopup = document.getElementById("recipientChoicePopup");
  const uiGeneratorPopup = document.getElementById("uiGeneratorPopup");

  window.openRecipientChoicePopup = () => { if(recipientChoicePopup) recipientChoicePopup.style.display = "flex"; }
  window.closeRecipientChoicePopup = () => { if(recipientChoicePopup) recipientChoicePopup.style.display = "none"; }
  window.openPopup = () => { if (contactPopup) contactPopup.style.display = "flex"; };
  window.closePopup = () => { if (contactPopup) contactPopup.style.display = "none"; };
  window.openUiGeneratorPopup = () => { if(uiGeneratorPopup) uiGeneratorPopup.style.display = "flex"; }
  window.closeUiGeneratorPopup = () => { if(uiGeneratorPopup) uiGeneratorPopup.style.display = "none"; }
  
  // Recipient choice buttons
  document.getElementById('emailTanujaBtn')?.addEventListener('click', () => {
      emailTarget = 'tanuja';
      document.getElementById('contact-form-title').textContent = 'Contact Tanuja';
      closeRecipientChoicePopup();
      openPopup();
  });
  document.getElementById('emailTeamBtn')?.addEventListener('click', () => {
      emailTarget = 'team';
      document.getElementById('contact-form-title').textContent = 'Contact The Team';
      closeRecipientChoicePopup();
      openPopup();
  });

  // --- Contact Form Submission ---
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const btn = form.querySelector("button[type='submit']");
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill all fields.", true);
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }

      // Using Tanuja's original Service ID and Template ID
      const serviceID = "service_1r4w722"; 
      const tanujaTemplateID = "template_q28yzsw"; 
      // Using the shared Team Template ID
      const teamTemplateID = "template_au0zarr";

      const templateID = emailTarget === 'team' ? teamTemplateID : tanujaTemplateID;
      const recipientName = emailTarget === 'team' ? 'the DigiCByte team' : 'Tanuja';
      
      emailjs.send(serviceID, templateID, { from_name: name, from_email: email, message: message })
      .then(() => {
        showToast(`Message sent successfully to ${recipientName}!`);
        form.reset();
        closePopup();
      }, (err) => {
        console.error("EmailJS Error:", err);
        showToast(`Failed to send. Error: ${err.text || 'Unknown issue'}.`, true);
      })
      .finally(() => {
        if (btn) { btn.disabled = false; btn.textContent = "Send"; }
      });
    });
  }
  
  // --- UI Generator Logic ---
  document.getElementById('experienceUiBtn')?.addEventListener('click', openUiGeneratorPopup);
  document.getElementById('backToOriginalBtn')?.addEventListener('click', () => {
      sessionStorage.removeItem('userPortfolio');
      window.location.reload();
  });

  const uiForm = document.getElementById('uiGeneratorForm');
  if (uiForm) {
      uiForm.addEventListener('submit', function(e) {
          e.preventDefault();
          const userProfile = {
              name: document.getElementById('gen-name').value,
              role: document.getElementById('gen-role').value,
              bio: document.getElementById('gen-bio').value,
              about: document.getElementById('gen-about').value,
              skills: document.getElementById('gen-skills').value.split(','),
              projects: document.getElementById('gen-projects').value.split('\n'),
          };
          sessionStorage.setItem('userPortfolio', JSON.stringify(userProfile));
          window.location.reload();
      });
  }

  // --- FAQ Accordion ---
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const a = btn.nextElementSibling;
      const isOpen = a.style.display === "block";
      document.querySelectorAll(".faq-a").forEach(el => el.style.display = "none");
      if (!isOpen) a.style.display = "block";
    });
  });

  // --- Chat Widget ---
  const chatToggle = document.getElementById("chatToggle");
  const chatBox = document.getElementById("chatBox");
  const chatLog = document.getElementById("chatLog");
  const chatInput = document.getElementById("chatInput");
  const chatSend = document.getElementById("chatSend");

  if(chatToggle) {
    function botReply(text) {
        const msg = document.createElement("div");
        msg.className = "chat-msg chat-bot";
        msg.innerText = text;
        chatLog.appendChild(msg);
        chatLog.scrollTop = chatLog.scrollHeight;
    }
    function userMsg(text) {
        const msg = document.createElement("div");
        msg.className = "chat-msg chat-user";
        msg.innerText = text;
        chatLog.appendChild(msg);
        chatLog.scrollTop = chatLog.scrollHeight;
    }
    chatToggle.addEventListener("click", () => {
        if (chatBox.style.display === "block") {
            chatBox.style.display = "none";
        } else {
            chatBox.style.display = "block";
            if (chatLog.children.length === 0) {
                 botReply("Hi! I'm DigiC Bot — ask about testing, skills, or contact info.");
            }
        }
    });
    chatSend.addEventListener("click", () => {
        const text = (chatInput.value || "").trim();
        if (!text) return;
        userMsg(text);
        chatInput.value = "";

        const t = text.toLowerCase();
        if (t.includes("demo") || t.includes("live")) {
            botReply("You can find Live Demo links under the Projects section.");
            document.querySelector("#projects-section").scrollIntoView({ behavior: "smooth" });
        } else if (t.includes("contact") || t.includes("email")) {
            botReply("Click the 'Get in Touch' button in the Contact section to send a message.");
            document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
        } else if (t.includes("skills") || t.includes("testing")) {
            botReply("My skills include manual and automated testing, SQL, and Python. See the Skills section for more!");
            document.querySelector("#skills").scrollIntoView({ behavior: "smooth" });
        } else {
            botReply("Thanks for your message! For specific questions, try keywords like: 'demo', 'contact', or 'skills'.");
        }
    });
    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); chatSend.click(); }
    });
  }
});

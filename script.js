// Action verbs for ATS optimization
const actionVerbs = [
    'Developed', 'Implemented', 'Designed', 'Built', 'Created', 'Engineered',
    'Optimized', 'Enhanced', 'Improved', 'Reduced', 'Increased', 'Achieved',
    'Led', 'Managed', 'Coordinated', 'Collaborated', 'Delivered', 'Deployed',
    'Integrated', 'Automated', 'Streamlined', 'Architected', 'Maintained',
    'Debugged', 'Resolved', 'Migrated', 'Refactored', 'Tested', 'Validated'
];

// Add more experience fields
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <input type="text" class="exp-title" placeholder="Job Title">
        <input type="text" class="exp-company" placeholder="Company Name">
        <input type="text" class="exp-duration" placeholder="Duration (e.g., Jan 2023 - Present)">
        <input type="text" class="exp-location" placeholder="Location">
        <textarea class="exp-description" rows="4" placeholder="Responsibilities and achievements (one per line, start with action verbs)"></textarea>
        <button type="button" class="remove-btn" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newItem);
}

// Add more project fields
function addProject() {
    const container = document.getElementById('projectsContainer');
    const newItem = document.createElement('div');
    newItem.className = 'project-item';
    newItem.innerHTML = `
        <input type="text" class="proj-name" placeholder="Project Name">
        <input type="text" class="proj-tech" placeholder="Technologies Used (comma-separated)">
        <input type="url" class="proj-link" placeholder="Project Link (GitHub/Live Demo)">
        <textarea class="proj-description" rows="3" placeholder="Project description and impact (use bullet points, start with action verbs)"></textarea>
        <button type="button" class="remove-btn" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newItem);
}

// Add more education fields
function addEducation() {
    const container = document.getElementById('educationContainer');
    const newItem = document.createElement('div');
    newItem.className = 'education-item';
    newItem.innerHTML = `
        <input type="text" class="edu-degree" placeholder="Degree (e.g., Bachelor of Science in Computer Science)">
        <input type="text" class="edu-university" placeholder="University/College Name">
        <input type="text" class="edu-year" placeholder="Graduation Year (e.g., 2024)">
        <input type="text" class="edu-gpa" placeholder="GPA (optional)">
        <button type="button" class="remove-btn" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newItem);
}

// Generate resume preview
function generatePreview() {
    const data = collectFormData();
    const resumeHTML = generateResumeHTML(data);
    
    document.getElementById('resumePreview').innerHTML = resumeHTML;
    document.getElementById('previewSection').style.display = 'block';
    
    // Scroll to preview
    document.getElementById('previewSection').scrollIntoView({ behavior: 'smooth' });
}

// Collect all form data
function collectFormData() {
    const data = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        linkedin: document.getElementById('linkedin').value,
        github: document.getElementById('github').value,
        portfolio: document.getElementById('portfolio').value,
        summary: document.getElementById('summary').value,
        technicalSkills: document.getElementById('technicalSkills').value,
        softSkills: document.getElementById('softSkills').value,
        certifications: document.getElementById('certifications').value,
        achievements: document.getElementById('achievements').value,
        experiences: [],
        projects: [],
        education: []
    };

    // Collect experiences
    document.querySelectorAll('.experience-item').forEach(item => {
        const exp = {
            title: item.querySelector('.exp-title').value,
            company: item.querySelector('.exp-company').value,
            duration: item.querySelector('.exp-duration').value,
            location: item.querySelector('.exp-location').value,
            description: item.querySelector('.exp-description').value
        };
        if (exp.title || exp.company) {
            data.experiences.push(exp);
        }
    });

    // Collect projects
    document.querySelectorAll('.project-item').forEach(item => {
        const proj = {
            name: item.querySelector('.proj-name').value,
            tech: item.querySelector('.proj-tech').value,
            link: item.querySelector('.proj-link').value,
            description: item.querySelector('.proj-description').value
        };
        if (proj.name) {
            data.projects.push(proj);
        }
    });

    // Collect education
    document.querySelectorAll('.education-item').forEach(item => {
        const edu = {
            degree: item.querySelector('.edu-degree').value,
            university: item.querySelector('.edu-university').value,
            year: item.querySelector('.edu-year').value,
            gpa: item.querySelector('.edu-gpa').value
        };
        if (edu.degree || edu.university) {
            data.education.push(edu);
        }
    });

    return data;
}

// Generate ATS-optimized resume HTML
function generateResumeHTML(data) {
    let html = '<div class="resume-content">';
    
    // Header
    html += `<h1>${data.fullName || 'YOUR NAME'}</h1>`;
    
    // Contact Info
    let contactParts = [];
    if (data.email) contactParts.push(data.email);
    if (data.phone) contactParts.push(data.phone);
    if (data.location) contactParts.push(data.location);
    if (data.linkedin) contactParts.push(data.linkedin);
    if (data.github) contactParts.push(data.github);
    if (data.portfolio) contactParts.push(data.portfolio);
    
    html += `<div class="contact-info">${contactParts.join(' | ')}</div>`;
    
    // Professional Summary
    if (data.summary) {
        html += '<div class="section-title">PROFESSIONAL SUMMARY</div>';
        html += `<div class="summary">${data.summary}</div>`;
    }
    
    // Skills
    if (data.technicalSkills || data.softSkills) {
        html += '<div class="section-title">TECHNICAL SKILLS</div>';
        if (data.technicalSkills) {
            html += `<div class="skills-list"><strong>Technical:</strong> ${data.technicalSkills}</div>`;
        }
        if (data.softSkills) {
            html += `<div class="skills-list"><strong>Soft Skills:</strong> ${data.softSkills}</div>`;
        }
    }
    
    // Professional Experience
    if (data.experiences.length > 0) {
        html += '<div class="section-title">PROFESSIONAL EXPERIENCE</div>';
        data.experiences.forEach(exp => {
            html += '<div class="experience-entry">';
            html += `<div class="entry-header">
                <span>${exp.title} - ${exp.company}</span>
                <span>${exp.duration}</span>
            </div>`;
            if (exp.location) {
                html += `<div class="entry-subheader">${exp.location}</div>`;
            }
            if (exp.description) {
                html += '<ul>';
                exp.description.split('\n').filter(line => line.trim()).forEach(line => {
                    html += `<li>${line.trim()}</li>`;
                });
                html += '</ul>';
            }
            html += '</div>';
        });
    }
    
    // Projects
    if (data.projects.length > 0) {
        html += '<div class="section-title">PROJECTS</div>';
        data.projects.forEach(proj => {
            html += '<div class="project-entry">';
            html += `<div class="entry-header">
                <span>${proj.name}</span>
                ${proj.link ? `<span>${proj.link}</span>` : ''}
            </div>`;
            if (proj.tech) {
                html += `<div class="entry-subheader"><strong>Technologies:</strong> ${proj.tech}</div>`;
            }
            if (proj.description) {
                html += '<ul>';
                proj.description.split('\n').filter(line => line.trim()).forEach(line => {
                    html += `<li>${line.trim()}</li>`;
                });
                html += '</ul>';
            }
            html += '</div>';
        });
    }
    
    // Education
    if (data.education.length > 0) {
        html += '<div class="section-title">EDUCATION</div>';
        data.education.forEach(edu => {
            html += '<div class="education-entry">';
            html += `<div class="entry-header">
                <span>${edu.degree}</span>
                <span>${edu.year}</span>
            </div>`;
            html += `<div class="entry-subheader">${edu.university}${edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</div>`;
            html += '</div>';
        });
    }
    
    // Certifications
    if (data.certifications) {
        html += '<div class="section-title">CERTIFICATIONS</div>';
        data.certifications.split('\n').filter(line => line.trim()).forEach(cert => {
            html += `<div class="cert-item">• ${cert.trim()}</div>`;
        });
    }
    
    // Achievements
    if (data.achievements) {
        html += '<div class="section-title">ACHIEVEMENTS & AWARDS</div>';
        data.achievements.split('\n').filter(line => line.trim()).forEach(achievement => {
            html += `<div class="achievement-item">• ${achievement.trim()}</div>`;
        });
    }
    
    html += '</div>';
    return html;
}

// Download as PDF
async function downloadPDF() {
    const data = collectFormData();
    
    if (!data.fullName || !data.email || !data.phone) {
        alert('Please fill in at least your name, email, and phone number before downloading.');
        return;
    }
    
    // Generate preview first
    generatePreview();
    
    // Wait a moment for rendering
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const pageWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const margin = 15;
    const contentWidth = pageWidth - (2 * margin);
    let yPosition = margin;
    
    // Helper function to add text with word wrap
    function addText(text, fontSize, isBold = false, isItalic = false) {
        pdf.setFontSize(fontSize);
        if (isBold) pdf.setFont('helvetica', 'bold');
        else if (isItalic) pdf.setFont('helvetica', 'italic');
        else pdf.setFont('helvetica', 'normal');
        
        const lines = pdf.splitTextToSize(text, contentWidth);
        lines.forEach(line => {
            if (yPosition > pageHeight - margin) {
                pdf.addPage();
                yPosition = margin;
            }
            pdf.text(line, margin, yPosition);
            yPosition += fontSize * 0.5;
        });
    }
    
    function addSpace(space = 5) {
        yPosition += space;
    }
    
    function addLine() {
        pdf.setLineWidth(0.5);
        pdf.line(margin, yPosition, pageWidth - margin, yPosition);
        yPosition += 3;
    }
    
    // Header - Name
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    const nameWidth = pdf.getTextWidth(data.fullName || 'YOUR NAME');
    pdf.text(data.fullName || 'YOUR NAME', (pageWidth - nameWidth) / 2, yPosition);
    yPosition += 8;
    
    // Contact Info
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    let contactParts = [];
    if (data.email) contactParts.push(data.email);
    if (data.phone) contactParts.push(data.phone);
    if (data.location) contactParts.push(data.location);
    const contactLine1 = contactParts.join(' | ');
    const contactWidth1 = pdf.getTextWidth(contactLine1);
    pdf.text(contactLine1, (pageWidth - contactWidth1) / 2, yPosition);
    yPosition += 4;
    
    let contactParts2 = [];
    if (data.linkedin) contactParts2.push(data.linkedin);
    if (data.github) contactParts2.push(data.github);
    if (data.portfolio) contactParts2.push(data.portfolio);
    if (contactParts2.length > 0) {
        const contactLine2 = contactParts2.join(' | ');
        const contactWidth2 = pdf.getTextWidth(contactLine2);
        pdf.text(contactLine2, (pageWidth - contactWidth2) / 2, yPosition);
        yPosition += 4;
    }
    
    addSpace(3);
    
    // Professional Summary
    if (data.summary) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('PROFESSIONAL SUMMARY', margin, yPosition);
        yPosition += 5;
        addLine();
        addText(data.summary, 10);
        addSpace();
    }
    
    // Skills
    if (data.technicalSkills || data.softSkills) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('TECHNICAL SKILLS', margin, yPosition);
        yPosition += 5;
        addLine();
        
        if (data.technicalSkills) {
            addText('Technical: ' + data.technicalSkills, 10);
        }
        if (data.softSkills) {
            addText('Soft Skills: ' + data.softSkills, 10);
        }
        addSpace();
    }
    
    // Professional Experience
    if (data.experiences.length > 0) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('PROFESSIONAL EXPERIENCE', margin, yPosition);
        yPosition += 5;
        addLine();
        
        data.experiences.forEach(exp => {
            // Job title and duration
            pdf.setFontSize(11);
            pdf.setFont('helvetica', 'bold');
            pdf.text(exp.title + ' - ' + exp.company, margin, yPosition);
            
            pdf.setFont('helvetica', 'normal');
            const durationWidth = pdf.getTextWidth(exp.duration);
            pdf.text(exp.duration, pageWidth - margin - durationWidth, yPosition);
            yPosition += 5;
            
            if (exp.location) {
                pdf.setFontSize(10);
                pdf.setFont('helvetica', 'italic');
                pdf.text(exp.location, margin, yPosition);
                yPosition += 4;
            }
            
            if (exp.description) {
                pdf.setFontSize(10);
                pdf.setFont('helvetica', 'normal');
                exp.description.split('\n').filter(line => line.trim()).forEach(line => {
                    const bulletPoint = '• ' + line.trim();
                    const lines = pdf.splitTextToSize(bulletPoint, contentWidth - 5);
                    lines.forEach(l => {
                        if (yPosition > pageHeight - margin) {
                            pdf.addPage();
                            yPosition = margin;
                        }
                        pdf.text(l, margin + 3, yPosition);
                        yPosition += 4;
                    });
                });
            }
            addSpace(3);
        });
    }
    
    // Projects
    if (data.projects.length > 0) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('PROJECTS', margin, yPosition);
        yPosition += 5;
        addLine();
        
        data.projects.forEach(proj => {
            pdf.setFontSize(11);
            pdf.setFont('helvetica', 'bold');
            pdf.text(proj.name, margin, yPosition);
            
            if (proj.link) {
                pdf.setFontSize(9);
                pdf.setFont('helvetica', 'normal');
                const linkWidth = pdf.getTextWidth(proj.link);
                pdf.text(proj.link, pageWidth - margin - linkWidth, yPosition);
            }
            yPosition += 5;
            
            if (proj.tech) {
                pdf.setFontSize(10);
                pdf.setFont('helvetica', 'italic');
                addText('Technologies: ' + proj.tech, 10, false, true);
            }
            
            if (proj.description) {
                pdf.setFontSize(10);
                pdf.setFont('helvetica', 'normal');
                proj.description.split('\n').filter(line => line.trim()).forEach(line => {
                    const bulletPoint = '• ' + line.trim();
                    const lines = pdf.splitTextToSize(bulletPoint, contentWidth - 5);
                    lines.forEach(l => {
                        if (yPosition > pageHeight - margin) {
                            pdf.addPage();
                            yPosition = margin;
                        }
                        pdf.text(l, margin + 3, yPosition);
                        yPosition += 4;
                    });
                });
            }
            addSpace(3);
        });
    }
    
    // Education
    if (data.education.length > 0) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('EDUCATION', margin, yPosition);
        yPosition += 5;
        addLine();
        
        data.education.forEach(edu => {
            pdf.setFontSize(11);
            pdf.setFont('helvetica', 'bold');
            pdf.text(edu.degree, margin, yPosition);
            
            pdf.setFont('helvetica', 'normal');
            const yearWidth = pdf.getTextWidth(edu.year);
            pdf.text(edu.year, pageWidth - margin - yearWidth, yPosition);
            yPosition += 5;
            
            pdf.setFontSize(10);
            pdf.setFont('helvetica', 'italic');
            const uniText = edu.university + (edu.gpa ? ' | GPA: ' + edu.gpa : '');
            pdf.text(uniText, margin, yPosition);
            yPosition += 5;
            addSpace(2);
        });
    }
    
    // Certifications
    if (data.certifications) {
        if (yPosition > pageHeight - 40) {
            pdf.addPage();
            yPosition = margin;
        }
        
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('CERTIFICATIONS', margin, yPosition);
        yPosition += 5;
        addLine();
        
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        data.certifications.split('\n').filter(line => line.trim()).forEach(cert => {
            pdf.text('• ' + cert.trim(), margin + 3, yPosition);
            yPosition += 4;
        });
        addSpace();
    }
    
    // Achievements
    if (data.achievements) {
        if (yPosition > pageHeight - 40) {
            pdf.addPage();
            yPosition = margin;
        }
        
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('ACHIEVEMENTS & AWARDS', margin, yPosition);
        yPosition += 5;
        addLine();
        
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        data.achievements.split('\n').filter(line => line.trim()).forEach(achievement => {
            pdf.text('• ' + achievement.trim(), margin + 3, yPosition);
            yPosition += 4;
        });
    }
    
    // Save the PDF
    const fileName = (data.fullName || 'Resume').replace(/\s+/g, '_') + '_Resume.pdf';
    pdf.save(fileName);
}

// Load sample data for demonstration
function loadSampleData() {
    document.getElementById('fullName').value = 'John Doe';
    document.getElementById('email').value = 'john.doe@email.com';
    document.getElementById('phone').value = '+1 (555) 123-4567';
    document.getElementById('location').value = 'San Francisco, CA';
    document.getElementById('linkedin').value = 'linkedin.com/in/johndoe';
    document.getElementById('github').value = 'github.com/johndoe';
    document.getElementById('portfolio').value = 'johndoe.dev';
    
    document.getElementById('summary').value = 'Results-driven Web Developer with 3+ years of experience building responsive, user-centric web applications using modern JavaScript frameworks. Proven track record of delivering high-quality code, optimizing application performance by 40%, and collaborating with cross-functional teams to exceed project goals. Passionate about creating seamless user experiences and staying current with emerging web technologies.';
    
    document.getElementById('technicalSkills').value = 'HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, PostgreSQL, REST APIs, Git, GitHub, Docker, AWS, Responsive Design, Webpack, Jest, Agile/Scrum';
    
    document.getElementById('softSkills').value = 'Problem Solving, Team Collaboration, Communication, Time Management, Adaptability, Critical Thinking';
    
    document.querySelector('.exp-title').value = 'Frontend Web Developer';
    document.querySelector('.exp-company').value = 'Tech Solutions Inc.';
    document.querySelector('.exp-duration').value = 'June 2022 - Present';
    document.querySelector('.exp-location').value = 'San Francisco, CA';
    document.querySelector('.exp-description').value = `Developed and maintained 15+ responsive web applications using React.js, resulting in 30% increase in user engagement
Optimized application performance by implementing code splitting and lazy loading, reducing load time by 40%
Collaborated with UX designers and backend developers to deliver 20+ features on schedule
Implemented automated testing using Jest and React Testing Library, achieving 85% code coverage
Mentored 3 junior developers on best practices for React development and Git workflows`;
    
    document.querySelector('.proj-name').value = 'E-Commerce Platform';
    document.querySelector('.proj-tech').value = 'React, Node.js, Express, MongoDB, Stripe API, AWS S3';
    document.querySelector('.proj-link').value = 'github.com/johndoe/ecommerce-platform';
    document.querySelector('.proj-description').value = `Built a full-stack e-commerce platform with user authentication, product catalog, and payment integration
Implemented secure payment processing using Stripe API, handling 1000+ transactions
Designed and developed RESTful APIs for product management and order processing
Deployed application on AWS EC2 with automated CI/CD pipeline using GitHub Actions`;
    
    document.querySelector('.edu-degree').value = 'Bachelor of Science in Computer Science';
    document.querySelector('.edu-university').value = 'University of California, Berkeley';
    document.querySelector('.edu-year').value = '2021';
    document.querySelector('.edu-gpa').value = '3.8/4.0';
    
    document.getElementById('certifications').value = `AWS Certified Developer - Associate (2023)
Meta Front-End Developer Professional Certificate (2022)
freeCodeCamp Responsive Web Design Certification (2021)`;
    
    document.getElementById('achievements').value = `Winner of TechCrunch Disrupt Hackathon 2023 - Built AI-powered code review tool
Published article on "Modern React Patterns" with 10K+ views on Medium
Contributed to 5+ open-source projects with 200+ GitHub stars combined`;
}

// Auto-load sample data on page load for demonstration
window.addEventListener('DOMContentLoaded', () => {
    // Uncomment the line below to load sample data automatically
    // loadSampleData();
});

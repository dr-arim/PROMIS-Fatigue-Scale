// PROMIS Fatigue Assessment Application JavaScript
// For Dr Arim Gut Reset Club

// Application data
const assessmentData = {
  tScoreConversion: {
    "7": {"tscore": 29.4, "se": 5.3},
    "8": {"tscore": 33.4, "se": 4.8},
    "9": {"tscore": 36.9, "se": 4.3},
    "10": {"tscore": 39.6, "se": 4.0},
    "11": {"tscore": 41.9, "se": 3.8},
    "12": {"tscore": 43.9, "se": 3.5},
    "13": {"tscore": 45.8, "se": 3.3},
    "14": {"tscore": 47.6, "se": 3.2},
    "15": {"tscore": 49.2, "se": 3.1},
    "16": {"tscore": 50.8, "se": 3.0},
    "17": {"tscore": 52.2, "se": 3.0},
    "18": {"tscore": 53.7, "se": 3.0},
    "19": {"tscore": 55.1, "se": 3.0},
    "20": {"tscore": 56.4, "se": 2.9},
    "21": {"tscore": 57.8, "se": 2.9},
    "22": {"tscore": 59.2, "se": 2.9},
    "23": {"tscore": 60.6, "se": 2.9},
    "24": {"tscore": 62.0, "se": 2.9},
    "25": {"tscore": 63.4, "se": 2.9},
    "26": {"tscore": 64.8, "se": 2.9},
    "27": {"tscore": 66.3, "se": 2.9},
    "28": {"tscore": 67.8, "se": 2.9},
    "29": {"tscore": 69.4, "se": 2.9},
    "30": {"tscore": 71.1, "se": 3.0},
    "31": {"tscore": 72.9, "se": 3.0},
    "32": {"tscore": 74.8, "se": 3.1},
    "33": {"tscore": 77.1, "se": 3.3},
    "34": {"tscore": 79.8, "se": 3.6},
    "35": {"tscore": 83.2, "se": 4.1}
  },
  questions: [
    {
      "id": 1,
      "text": "In the past 7 days, how often did you feel tired?",
      "code": "FATEXP20"
    },
    {
      "id": 2, 
      "text": "In the past 7 days, how often did you experience extreme exhaustion?",
      "code": "FATEXP5"
    },
    {
      "id": 3,
      "text": "In the past 7 days, how often did you run out of energy?", 
      "code": "FATEXP18"
    },
    {
      "id": 4,
      "text": "In the past 7 days, how often did your fatigue limit you at work (include work at home)?",
      "code": "FATIMP33"
    },
    {
      "id": 5,
      "text": "In the past 7 days, how often were you too tired to think clearly?",
      "code": "FATIMP30"
    },
    {
      "id": 6,
      "text": "In the past 7 days, how often were you too tired to take a bath or shower?",
      "code": "FATIMP21"
    },
    {
      "id": 7,
      "text": "In the past 7 days, how often did you have enough energy to exercise strenuously?",
      "code": "FATIMP40",
      "reverse": true
    }
  ],
  responseOptions: [
    {"value": 1, "text": "Never"},
    {"value": 2, "text": "Rarely"}, 
    {"value": 3, "text": "Sometimes"},
    {"value": 4, "text": "Often"},
    {"value": 5, "text": "Always"}
  ]
};

// Application state
let currentSection = 'welcome';
let patientData = {};
let assessmentResponses = {};
let assessmentResults = {};

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('Dr Arim Gut Reset Club Assessment App - Initializing...');
  
  // Ensure all sections are properly hidden except welcome
  initializeSections();
  
  // Render assessment questions
  renderAssessmentQuestions();
  
  // Set up event listeners
  setupEventListeners();
  
  console.log('App initialized successfully');
});

// Initialize sections visibility
function initializeSections() {
  const sections = ['welcome-section', 'patient-info-section', 'assessment-section', 'results-section'];
  
  sections.forEach(sectionId => {
    const section = document.getElementById(sectionId);
    if (section) {
      if (sectionId === 'welcome-section') {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    }
  });
  
  currentSection = 'welcome';
  console.log('Sections initialized');
}

// Set up all event listeners
function setupEventListeners() {
  // Start Assessment Button
  const startBtn = document.getElementById('start-assessment-btn');
  if (startBtn) {
    startBtn.addEventListener('click', function() {
      console.log('Start Assessment clicked');
      startAssessment();
    });
  }
  
  // Back to Welcome Button
  const backToWelcomeBtn = document.getElementById('back-to-welcome-btn');
  if (backToWelcomeBtn) {
    backToWelcomeBtn.addEventListener('click', function() {
      console.log('Back to Welcome clicked');
      goToWelcome();
    });
  }
  
  // Back to Patient Info Button
  const backToPatientBtn = document.getElementById('back-to-patient-info-btn');
  if (backToPatientBtn) {
    backToPatientBtn.addEventListener('click', function() {
      console.log('Back to Patient Info clicked');
      goToPatientInfo();
    });
  }
  
  // Results Action Buttons
  const printBtn = document.getElementById('print-results-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function() {
      console.log('Print Results clicked');
      printResults();
    });
  }
  
  const exportBtn = document.getElementById('export-pdf-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', function() {
      console.log('Export PDF clicked');
      exportToPDF();
    });
  }
  
  const contactBtn = document.getElementById('contact-doctor-btn');
  if (contactBtn) {
    contactBtn.addEventListener('click', function() {
      console.log('Contact Doctor clicked');
      contactDoctor();
    });
  }
  
  const restartBtn = document.getElementById('restart-assessment-btn');
  if (restartBtn) {
    restartBtn.addEventListener('click', function() {
      console.log('Restart Assessment clicked');
      restartAssessment();
    });
  }
  
  // Patient form submission
  const patientForm = document.getElementById('patient-form');
  if (patientForm) {
    patientForm.addEventListener('submit', handlePatientFormSubmit);
  }
  
  // Assessment form submission
  const assessmentForm = document.getElementById('assessment-form');
  if (assessmentForm) {
    assessmentForm.addEventListener('submit', handleAssessmentFormSubmit);
  }
  
  console.log('Event listeners set up');
}

// Navigation functions
function startAssessment() {
  console.log('Starting assessment...');
  showSection('patient-info-section');
  updateProgress(20);
}

function goToWelcome() {
  console.log('Going to welcome...');
  showSection('welcome-section');
  updateProgress(0);
}

function goToPatientInfo() {
  console.log('Going to patient info...');
  showSection('patient-info-section');
  updateProgress(20);
}

// Show section function
function showSection(sectionId) {
  console.log('Showing section:', sectionId);
  
  // Hide all sections
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.classList.add('hidden');
  });
  
  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.remove('hidden');
    currentSection = sectionId;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    console.log('Section shown:', sectionId);
  } else {
    console.error('Section not found:', sectionId);
  }
}

// Update progress bar
function updateProgress(percentage) {
  const progressFill = document.querySelector('.progress-fill');
  if (progressFill) {
    progressFill.style.width = percentage + '%';
    console.log('Progress updated:', percentage + '%');
  }
}

// Handle patient form submission
function handlePatientFormSubmit(e) {
  e.preventDefault();
  console.log('Patient form submitted');
  
  // Clear any existing messages
  clearMessages();
  
  const formData = new FormData(e.target);
  const email = formData.get('email');
  const name = formData.get('name') ? formData.get('name').trim() : '';
  const age = formData.get('age') ? parseInt(formData.get('age')) : 0;
  const gender = formData.get('gender');
  
  // Validation
  if (!name) {
    showErrorMessage('Please enter your full name.');
    return;
  }
  
  if (!gender) {
    showErrorMessage('Please select your gender.');
    return;
  }
  
  if (!validateEmail(email)) {
    showErrorMessage('Please enter a valid email address.');
    return;
  }
  
  if (age < 18 || age > 120) {
    showErrorMessage('Please enter a valid age between 18 and 120.');
    return;
  }
  
  // Store patient data
  patientData = {
    name: name,
    age: age,
    gender: gender,
    email: email,
    medicalHistory: formData.get('medical-history') || '',
    medications: formData.get('medications') || '',
    assessmentDate: new Date().toLocaleDateString()
  };
  
  console.log('Patient data stored:', patientData);
  showSuccessMessage('Information saved successfully! Proceeding to assessment...');
  
  setTimeout(() => {
    showSection('assessment-section');
    updateProgress(60);
  }, 1000);
}

// Handle assessment form submission
function handleAssessmentFormSubmit(e) {
  e.preventDefault();
  console.log('Assessment form submitted');
  
  // Clear any existing messages
  clearMessages();
  
  const unansweredQuestions = [];
  
  // Check if all questions are answered
  assessmentData.questions.forEach(question => {
    const checkedRadio = document.querySelector(`input[name="question_${question.id}"]:checked`);
    if (!checkedRadio) {
      unansweredQuestions.push(question.id);
    }
  });
  
  if (unansweredQuestions.length > 0) {
    showErrorMessage(`Please answer all questions. Missing: Question ${unansweredQuestions.join(', ')}`);
    return;
  }
  
  // Collect responses
  assessmentResponses = {};
  assessmentData.questions.forEach(question => {
    const checkedRadio = document.querySelector(`input[name="question_${question.id}"]:checked`);
    if (checkedRadio) {
      let value = parseInt(checkedRadio.value);
      
      // Handle reverse scoring for question 7
      if (question.reverse) {
        value = 6 - value; // Reverse scale: 1->5, 2->4, 3->3, 4->2, 5->1
      }
      
      assessmentResponses[question.id] = value;
    }
  });
  
  console.log('Assessment responses:', assessmentResponses);
  showSuccessMessage('Assessment completed! Calculating your results...');
  
  // Calculate results
  setTimeout(() => {
    calculateResults();
    showSection('results-section');
    updateProgress(100);
  }, 1500);
}

// Render assessment questions
function renderAssessmentQuestions() {
  const container = document.getElementById('questions-container');
  if (!container) return;
  
  console.log('Rendering assessment questions');
  container.innerHTML = '';
  
  assessmentData.questions.forEach((question, index) => {
    const questionElement = document.createElement('div');
    questionElement.className = 'question-group';
    
    questionElement.innerHTML = `
      <div class="question-text">
        <span class="question-number">Question ${question.id}:</span>
        ${question.text}
      </div>
      <div class="response-options">
        ${assessmentData.responseOptions.map(option => `
          <div class="response-option">
            <input type="radio" 
                   id="q${question.id}_${option.value}" 
                   name="question_${question.id}" 
                   value="${option.value}"
                   required>
            <label class="response-label" for="q${question.id}_${option.value}">
              ${option.text}
            </label>
          </div>
        `).join('')}
      </div>
    `;
    
    container.appendChild(questionElement);
  });
  
  console.log('Assessment questions rendered');
}

// Calculate assessment results
function calculateResults() {
  console.log('Calculating results...');
  
  // Calculate raw score (sum of all responses)
  const rawScore = Object.values(assessmentResponses).reduce((sum, value) => sum + value, 0);
  
  // Get T-score from conversion table
  const tScoreData = assessmentData.tScoreConversion[rawScore.toString()];
  const tScore = tScoreData ? tScoreData.tscore : 0;
  const standardError = tScoreData ? tScoreData.se : 0;
  
  assessmentResults = {
    rawScore,
    tScore,
    standardError,
    interpretation: getInterpretation(tScore),
    recommendations: getRecommendations(tScore)
  };
  
  console.log('Results calculated:', assessmentResults);
  displayResults();
}

// Get interpretation based on T-score
function getInterpretation(tScore) {
  if (tScore < 40) {
    return {
      level: 'low',
      title: 'Below Average Fatigue',
      description: `Your T-score of ${tScore.toFixed(1)} indicates that you experience less fatigue than the general population. This is a positive finding according to Dr Arim Gut Reset Club's assessment standards.`,
      details: 'Your fatigue levels are better than average, suggesting good energy management and overall wellness. Continue your current lifestyle and wellness practices.'
    };
  } else if (tScore >= 40 && tScore < 50) {
    return {
      level: 'average',
      title: 'Average to Slightly Below Average Fatigue',
      description: `Your T-score of ${tScore.toFixed(1)} indicates normal fatigue levels similar to the general population. Dr Arim Gut Reset Club recognizes this as within typical ranges.`,
      details: 'Your fatigue levels are within the normal range. Some fatigue is normal, but monitoring and preventive measures may help maintain optimal energy levels.'
    };
  } else if (tScore >= 50 && tScore < 60) {
    return {
      level: 'high',
      title: 'Above Average Fatigue',
      description: `Your T-score of ${tScore.toFixed(1)} indicates higher than average fatigue levels. Dr Arim Gut Reset Club recommends further evaluation and targeted interventions.`,
      details: 'You are experiencing more fatigue than the general population. This may impact your daily activities and quality of life. Consider discussing these results with a healthcare provider.'
    };
  } else if (tScore >= 60 && tScore < 70) {
    return {
      level: 'high',
      title: 'Significantly Elevated Fatigue',
      description: `Your T-score of ${tScore.toFixed(1)} indicates significantly elevated fatigue levels. Dr Arim Gut Reset Club strongly recommends professional evaluation.`,
      details: 'Your fatigue levels are considerably higher than normal and likely affecting multiple aspects of your daily life. Professional assessment and treatment planning are recommended.'
    };
  } else {
    return {
      level: 'severe',
      title: 'Severe Fatigue',
      description: `Your T-score of ${tScore.toFixed(1)} indicates severe fatigue levels. Dr Arim Gut Reset Club urgently recommends comprehensive medical evaluation.`,
      details: 'Your fatigue levels are in the severe range and likely significantly impacting your quality of life and daily functioning. Immediate professional medical attention is strongly recommended.'
    };
  }
}

// Get recommendations based on T-score
function getRecommendations(tScore) {
  if (tScore < 40) {
    return [
      'Maintain your current healthy lifestyle and wellness practices',
      'Continue regular exercise and stress management techniques',
      'Consider sharing your successful strategies with Dr Arim Gut Reset Club community',
      'Schedule routine wellness check-ups to maintain optimal health',
      'Use this baseline for future fatigue assessments'
    ];
  } else if (tScore >= 40 && tScore < 50) {
    return [
      'Focus on sleep hygiene - aim for 7-9 hours of quality sleep nightly',
      'Implement stress reduction techniques such as meditation or yoga',
      'Maintain regular physical activity appropriate for your fitness level',
      'Consider nutritional optimization with Dr Arim Gut Reset Club guidance',
      'Monitor fatigue levels and reassess in 4-6 weeks'
    ];
  } else if (tScore >= 50 && tScore < 60) {
    return [
      'Schedule consultation with Dr Arim Gut Reset Club for comprehensive evaluation',
      'Investigate potential underlying causes including inflammatory markers',
      'Consider basic laboratory workup (CBC, CMP, thyroid function, vitamin levels)',
      'Implement energy conservation strategies and pacing techniques',
      'Evaluate sleep quality and consider sleep study if indicated',
      'Review medications and supplements that might contribute to fatigue'
    ];
  } else if (tScore >= 60 && tScore < 70) {
    return [
      'Urgent consultation with Dr Arim Gut Reset Club recommended',
      'Comprehensive medical evaluation including inflammatory markers (hs-CRP, ESR, IL-6)',
      'Assessment for autoimmune conditions, thyroid disorders, and other systemic diseases',
      'Evaluation for depression, anxiety, and other mood disorders',
      'Consider referral to appropriate specialists based on clinical findings',
      'Implement immediate lifestyle modifications to support energy levels'
    ];
  } else {
    return [
      'IMMEDIATE medical attention recommended - contact Dr Arim Gut Reset Club urgently',
      'Comprehensive evaluation for serious underlying medical conditions',
      'Full inflammatory panel and autoimmune workup',
      'Assessment for malignancy, severe autoimmune disease, or other serious conditions',
      'Consider hospital evaluation if accompanied by other concerning symptoms',
      'Implement supportive care measures while awaiting medical evaluation',
      'Family/caregiver support may be necessary for daily activities'
    ];
  }
}

// Display results
function displayResults() {
  console.log('Displaying results');
  
  const rawScoreElement = document.getElementById('raw-score');
  const tScoreElement = document.getElementById('t-score');
  
  if (rawScoreElement) rawScoreElement.textContent = assessmentResults.rawScore;
  if (tScoreElement) tScoreElement.textContent = assessmentResults.tScore.toFixed(1);
  
  const interpretationElement = document.getElementById('score-interpretation');
  if (interpretationElement) {
    const interpretation = assessmentResults.interpretation;
    
    interpretationElement.className = `interpretation ${interpretation.level}`;
    interpretationElement.innerHTML = `
      <h3>${interpretation.title}</h3>
      <p><strong>${interpretation.description}</strong></p>
      <p>${interpretation.details}</p>
    `;
  }
  
  const recommendationsElement = document.getElementById('recommendations-content');
  if (recommendationsElement) {
    recommendationsElement.innerHTML = `
      <ul>
        ${assessmentResults.recommendations.map(rec => `<li>${rec}</li>`).join('')}
      </ul>
      <p><em>These recommendations are provided by Dr Arim Gut Reset Club based on validated assessment tools and clinical experience.</em></p>
    `;
  }
}

// Export and action functions
function printResults() {
  console.log('Printing results...');
  addPatientInfoToPrint();
  window.print();
}

function exportToPDF() {
  alert('PDF export functionality requires a PDF library integration. For now, please use the Print option and save as PDF from your browser. Contact Dr Arim Gut Reset Club for assistance with digital reports.');
}

function contactDoctor() {
  const summary = `
Assessment Summary for Dr Arim Gut Reset Club:

Patient: ${patientData.name}
Assessment Date: ${patientData.assessmentDate}
Raw Score: ${assessmentResults.rawScore}
T-Score: ${assessmentResults.tScore.toFixed(1)}
Interpretation: ${assessmentResults.interpretation.title}

This patient has completed the PROMIS Fatigue Assessment and may benefit from consultation.
  `;
  
  const subject = encodeURIComponent('PROMIS Fatigue Assessment Results - ' + patientData.name);
  const body = encodeURIComponent(summary);
  
  window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
}

function restartAssessment() {
  if (confirm('Are you sure you want to start a new assessment? All current data will be lost.')) {
    // Reset application state
    patientData = {};
    assessmentResponses = {};
    assessmentResults = {};
    
    // Clear forms
    const patientForm = document.getElementById('patient-form');
    const assessmentForm = document.getElementById('assessment-form');
    
    if (patientForm) patientForm.reset();
    if (assessmentForm) assessmentForm.reset();
    
    // Return to welcome
    showSection('welcome-section');
    updateProgress(0);
  }
}

// Helper functions
function addPatientInfoToPrint() {
  const resultsCard = document.querySelector('.results-card .card__body');
  if (!resultsCard) return;
  
  const existingPatientInfo = document.getElementById('print-patient-info');
  if (existingPatientInfo) {
    existingPatientInfo.remove();
  }
  
  const patientInfoDiv = document.createElement('div');
  patientInfoDiv.id = 'print-patient-info';
  patientInfoDiv.innerHTML = `
    <div style="border: 1px solid #ccc; padding: 16px; margin-bottom: 24px; border-radius: 8px;">
      <h3>Patient Information</h3>
      <p><strong>Name:</strong> ${patientData.name}</p>
      <p><strong>Age:</strong> ${patientData.age}</p>
      <p><strong>Gender:</strong> ${patientData.gender}</p>
      <p><strong>Assessment Date:</strong> ${patientData.assessmentDate}</p>
      <p><strong>Assessed by:</strong> Dr Arim Gut Reset Club</p>
    </div>
  `;
  
  resultsCard.insertBefore(patientInfoDiv, resultsCard.firstChild);
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function clearMessages() {
  const existingMessages = document.querySelectorAll('.error-message, .success-message');
  existingMessages.forEach(msg => msg.remove());
}

function showErrorMessage(message) {
  clearMessages();
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  
  const currentSectionEl = document.querySelector('.section:not(.hidden)');
  const card = currentSectionEl ? currentSectionEl.querySelector('.card .card__body') : null;
  if (card) {
    card.insertBefore(errorDiv, card.firstChild);
  }
}

function showSuccessMessage(message) {
  clearMessages();
  
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.textContent = message;
  
  const currentSectionEl = document.querySelector('.section:not(.hidden)');
  const card = currentSectionEl ? currentSectionEl.querySelector('.card .card__body') : null;
  if (card) {
    card.insertBefore(successDiv, card.firstChild);
  }
}

console.log('Dr Arim Gut Reset Club Assessment App - JavaScript loaded');
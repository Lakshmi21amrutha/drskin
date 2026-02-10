// src/pages/SkinQuiz.jsx - SKIN TYPE QUIZ (Shows Conditional Rendering)
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import './SkinQuiz.css';

// Quiz questions
const questions = [
  {
    id: 1,
    question: "How does your skin feel by midday?",
    options: [
      { value: "oily", label: "Oily and shiny", icon: "💧" },
      { value: "dry", label: "Tight and flaky", icon: "🏜️" },
      { value: "normal", label: "Comfortable", icon: "✨" },
      { value: "combination", label: "Oily T-zone, dry cheeks", icon: "🌓" }
    ]
  },
  {
    id: 2,
    question: "How often do you experience breakouts?",
    options: [
      { value: "often", label: "Very often", icon: "😣" },
      { value: "sometimes", label: "Occasionally", icon: "😐" },
      { value: "rarely", label: "Rarely", icon: "😊" },
      { value: "never", label: "Almost never", icon: "😄" }
    ]
  },
  {
    id: 3,
    question: "How does your skin react to new products?",
    options: [
      { value: "sensitive", label: "Gets irritated easily", icon: "🔴" },
      { value: "normal", label: "Usually fine", icon: "✅" },
      { value: "resilient", label: "Never has issues", icon: "💪" }
    ]
  }
];

// Service recommendations based on skin type
const recommendations = {
  oily: [
    { name: "Acne Treatment", price: "1500", reason: "Controls oil and clears breakouts" },
    { name: "Chemical Peels", price: "1800", reason: "Deep cleans pores" }
  ],
  dry: [
    { name: "Hydration Therapy", price: "2000", reason: "Deeply moisturizes dry skin" },
    { name: "Anti-Aging Therapy", price: "2500", reason: "Nourishes and rejuvenates" }
  ],
  normal: [
    { name: "Skin Maintenance", price: "1200", reason: "Keeps your skin healthy" },
    { name: "Chemical Peels", price: "1800", reason: "Enhances natural glow" }
  ],
  combination: [
    { name: "Balancing Treatment", price: "1700", reason: "Balances oil and moisture" },
    { name: "Acne Treatment", price: "1500", reason: "Targets problem areas" }
  ],
  sensitive: [
    { name: "Gentle Care Treatment", price: "1600", reason: "Specially formulated for sensitive skin" },
    { name: "Soothing Therapy", price: "1400", reason: "Reduces redness and irritation" }
  ]
};

function SkinQuiz() {
  const navigate = useNavigate();
  
  // State management
  const [currentStep, setCurrentStep] = useState(0); // Which question we're on
  const [answers, setAnswers] = useState({}); // Store user answers
  const [showResults, setShowResults] = useState(false); // Show results or quiz
  const [selectedAnswer, setSelectedAnswer] = useState(''); // Current answer

  // Handle answer selection
  const handleAnswer = (value) => {
    setSelectedAnswer(value);
  };

  // Go to next question
  const handleNext = () => {
    // Save the answer
    setAnswers({
      ...answers,
      [questions[currentStep].id]: selectedAnswer
    });

    // Move to next question or show results
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer('');
    } else {
      setShowResults(true);
    }
  };

  // Go back to previous question
  const handleBack = () => {
    setCurrentStep(currentStep - 1);
    setSelectedAnswer(answers[questions[currentStep].id] || '');
  };

  // Determine skin type from answers
  const getSkinType = () => {
    // Simple logic - in real app this would be more complex
    const answer1 = answers[1];
    const answer2 = answers[2];
    const answer3 = answers[3];

    if (answer3 === 'sensitive') return 'sensitive';
    if (answer1 === 'oily') return 'oily';
    if (answer1 === 'dry') return 'dry';
    if (answer1 === 'combination') return 'combination';
    return 'normal';
  };

  // Get personalized recommendations
  const getRecommendations = () => {
    const skinType = getSkinType();
    return recommendations[skinType] || recommendations.normal;
  };

  // Restart quiz
  const restartQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
    setSelectedAnswer('');
  };

  // === CONDITIONAL RENDERING ===
  // Show different UI based on quiz state

  // Results screen
  if (showResults) {
    const skinType = getSkinType();
    const personalRecommendations = getRecommendations();

    return (
      <div className="quiz-page">
        <div className="container">
          <div className="quiz-results">
            <div className="results-header">
              <CheckCircle size={60} className="success-icon" />
              <h1>Your Personalized Results!</h1>
              <p className="skin-type">
                Your skin type: <span className="gradient-text">{skinType.toUpperCase()}</span>
              </p>
            </div>

            <div className="recommended-services">
              <h2>Recommended Treatments</h2>
              <div className="services-grid">
                {personalRecommendations.map((service, index) => (
                  <div key={index} className="service-card card">
                    <h3>{service.name}</h3>
                    <p className="price">{service.price}</p>
                    <p className="reason">{service.reason}</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => navigate('/booking')}
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="quiz-actions">
              <button onClick={restartQuiz} className="btn btn-outline">
                Retake Quiz
              </button>
              <button onClick={() => navigate('/services')} className="btn btn-secondary">
                View All Services
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz questions screen
  const currentQuestion = questions[currentStep];

  return (
    <div className="quiz-page">
      <div className="container">
        <div className="quiz-container">
          
          {/* Header */}
          <div className="quiz-header">
            <Sparkles size={50} />
            <h1>Find Your Perfect Treatment</h1>
            <p>Answer 3 quick questions to get personalized recommendations</p>
          </div>

          {/* Progress bar */}
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          <p className="progress-text">
            Question {currentStep + 1} of {questions.length}
          </p>

          {/* Question */}
          <div className="question-card card">
            <h2>{currentQuestion.question}</h2>
            
            {/* Options */}
            <div className="options-grid">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.value}
                  className={`option-btn ${selectedAnswer === option.value ? 'selected' : ''}`}
                  onClick={() => handleAnswer(option.value)}
                >
                  <span className="option-icon">{option.icon}</span>
                  <span className="option-label">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="quiz-nav">
            <button 
              onClick={handleBack} 
              className="btn btn-outline"
              disabled={currentStep === 0}
            >
              <ArrowLeft size={18} />
              Back
            </button>
            
            <button 
              onClick={handleNext} 
              className="btn btn-primary"
              disabled={!selectedAnswer}
            >
              {currentStep === questions.length - 1 ? 'See Results' : 'Next'}
              <ArrowRight size={18} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SkinQuiz;
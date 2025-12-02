import React from 'react';

const VerticalStepper = ({ 
  steps, 
  activeStep = 0,
  onStepClick,
  completedColor = "border-red-500 bg-red-500",
  activeColor = "border-red-500 bg-red-500",
  defaultColor = "border-gray-600 bg-transparent"
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      {steps.map((step, index) => (
        <div key={index} className="flex items-start relative">
          {/* Vertical connector line */}
          {index < steps.length - 1 && (
            <div 
              className={`absolute left-6 top-12 w-0.5 ${
                index < activeStep ? 'bg-red-500' : 'bg-gray-600'
              } transition-colors duration-500`}
              style={{ height: 'calc(100% - 2rem)' }}
            />
          )}
          
          {/* Step circle */}
          <div 
            className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 ${
              index < activeStep 
                ? `${completedColor} text-white`
                : index === activeStep
                ? `${activeColor} text-white animate-pulse`
                : `${defaultColor} text-gray-400`
            } font-bold cursor-pointer transition-all duration-500 hover:scale-110`}
            onClick={() => onStepClick && onStepClick(index)}
          >
            {index < activeStep ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              index + 1
            )}
          </div>

          {/* Step content */}
          <div className="ml-6 pb-12 flex-1">
            <h3 className={`text-xl font-bold transition-all duration-500 ${
              index <= activeStep ? 'text-white' : 'text-gray-400'
            } ${index === activeStep ? 'scale-105' : ''}`}>
              {step.title}
            </h3>
            {step.description && (
              <p className={`mt-2 text-lg transition-all duration-500 ${
                index <= activeStep ? 'text-gray-300' : 'text-gray-500'
              }`}>
                {step.description}
              </p>
            )}
            {step.content && index === activeStep && (
              <div className="mt-6 p-6 bg-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-sm animate-fadeIn">
                {step.content}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default VerticalStepper;
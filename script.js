document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const btnEducation = document.getElementById('btn-education');
    const btnExperience = document.getElementById('btn-experience');
    
    const secEducation = document.getElementById('education');
    const secExperience = document.getElementById('experience');

    // Helper function to switch sections
    function switchSection(activeButton, inactiveButton, activeSection, inactiveSection) {
        // Double check not already active to prevent useless repaints
        if (!activeButton.classList.contains('active')) {
            // Remove active state from inactive items
            inactiveButton.classList.remove('active');
            inactiveSection.classList.remove('active');
            
            // Wait brief moment for animation purposes if needed, then add active
            activeButton.classList.add('active');
            activeSection.classList.add('active');
        }
    }

    // Event listeners for buttons
    btnEducation.addEventListener('click', () => {
        switchSection(btnEducation, btnExperience, secEducation, secExperience);
    });

    btnExperience.addEventListener('click', () => {
        switchSection(btnExperience, btnEducation, secExperience, secEducation);
    });
});

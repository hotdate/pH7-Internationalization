// NjangiLove - Cameroon Dating App JavaScript

// Sample profiles data with Cameroonian context
const profiles = [
    {
        name: "Amara",
        age: 24,
        location: "Douala, Cameroon",
        profession: "Fashion Designer",
        interests: ["Music", "Travel", "Cooking"],
        bio: "Looking for someone to explore Cameroon with! Love makossa music and traditional cuisine. 🇨🇲",
        compatibility: 85,
        image: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 600%22><rect width=%22400%22 height=%22600%22 fill=%22%23FF6B6B%22/><circle cx=%22200%22 cy=%22180%22 r=%2280%22 fill=%22%23FFEAA7%22/><ellipse cx=%22200%22 cy=%22450%22 rx=%22120%22 ry=%22150%22 fill=%22%23FFEAA7%22/><text x=%22200%22 y=%22320%22 font-size=%2280%22 text-anchor=%22middle%22>😊</text></svg>"
    },
    {
        name: "Jean",
        age: 27,
        location: "Yaoundé, Cameroon",
        profession: "Software Engineer",
        interests: ["Tech", "Football", "Hiking"],
        bio: "Passionate about technology and outdoor adventures. Let's climb Mount Cameroon together!",
        compatibility: 92,
        image: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 600%22><rect width=%22400%22 height=%22600%22 fill=%22%234ECDC4%22/><circle cx=%22200%22 cy=%22180%22 r=%2280%22 fill=%22%23FFEAA7%22/><ellipse cx=%22200%22 cy=%22450%22 rx=%22120%22 ry=%22150%22 fill=%22%23FFEAA7%22/><text x=%22200%22 y=%22320%22 font-size=%2280%22 text-anchor=%22middle%22>😎</text></svg>"
    },
    {
        name: "Fatou",
        age: 25,
        location: "Bamenda, Cameroon",
        profession: "Teacher",
        interests: ["Education", "Dance", "Photography"],
        bio: "Teaching the future generation! Love traditional dances and capturing beautiful moments.",
        compatibility: 78,
        image: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 600%22><rect width=%22400%22 height=%22600%22 fill=%22%23A29BFE%22/><circle cx=%22200%22 cy=%22180%22 r=%2280%22 fill=%22%23FFEAA7%22/><ellipse cx=%22200%22 cy=%22450%22 rx=%22120%22 ry=%22150%22 fill=%22%23FFEAA7%22/><text x=%22200%22 y=%22320%22 font-size=%2280%22 text-anchor=%22middle%22>🌟</text></svg>"
    },
    {
        name: "Michel",
        age: 29,
        location: "Buea, Cameroon",
        profession: "Entrepreneur",
        interests: ["Business", "Music", "Sports"],
        bio: "Building dreams in Cameroon! Looking for a partner to share life's journey.",
        compatibility: 88,
        image: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 600%22><rect width=%22400%22 height=%22600%22 fill=%22%23FD79A8%22/><circle cx=%22200%22 cy=%22180%22 r=%2280%22 fill=%22%23FFEAA7%22/><ellipse cx=%22200%22 cy=%22450%22 rx=%22120%22 ry=%22150%22 fill=%22%23FFEAA7%22/><text x=%22200%22 y=%22320%22 font-size=%2280%22 text-anchor=%22middle%22>🚀</text></svg>"
    }
];

let currentProfileIndex = 0;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen after animation
    setTimeout(() => {
        document.getElementById('loadingScreen').style.display = 'none';
        document.getElementById('appContainer').style.display = 'block';
    }, 2500);

    // Load first profile
    loadProfile(0);
});

// Load profile data
function loadProfile(index) {
    if (index >= profiles.length) {
        // No more profiles
        document.getElementById('cardName').textContent = "No more profiles";
        document.getElementById('cardLocation').textContent = "Check back later!";
        document.getElementById('cardProfession').textContent = "";
        document.getElementById('cardInterests').innerHTML = "";
        document.getElementById('cardBio').textContent = "We're finding more people for you!";
        document.getElementById('cardImage').src = "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 600%22><rect width=%22400%22 height=%22600%22 fill=%22%23dfe6e9%22/><text x=%22200%22 y=%22300%22 font-size=%2260%22 text-anchor=%22middle%22>🔄</text></svg>";
        document.querySelector('.score-fill').style.width = '0%';
        document.querySelector('.score-value').textContent = '0%';
        return;
    }

    const profile = profiles[index];
    
    document.getElementById('cardName').textContent = `${profile.name}, ${profile.age}`;
    document.getElementById('cardLocation').textContent = profile.location;
    document.getElementById('cardProfession').textContent = profile.profession;
    document.getElementById('cardBio').textContent = profile.bio;
    document.getElementById('cardImage').src = profile.image;
    
    // Load interests
    const interestsContainer = document.getElementById('cardInterests');
    interestsContainer.innerHTML = '';
    profile.interests.forEach(interest => {
        const tag = document.createElement('span');
        tag.className = 'interest-tag';
        tag.textContent = interest;
        interestsContainer.appendChild(tag);
    });
    
    // Update compatibility score with animation
    const scoreFill = document.querySelector('.score-fill');
    const scoreValue = document.querySelector('.score-value');
    scoreFill.style.width = '0%';
    setTimeout(() => {
        scoreFill.style.width = `${profile.compatibility}%`;
        scoreValue.textContent = `${profile.compatibility}%`;
    }, 100);
}

// Swipe functionality
function swipe(direction) {
    const card = document.getElementById('profileCard');
    
    // Add swipe animation
    if (direction === 'left') {
        card.style.transform = 'translateX(-200%) rotate(-30deg)';
        card.style.opacity = '0';
    } else if (direction === 'right') {
        card.style.transform = 'translateX(200%) rotate(30deg)';
        card.style.opacity = '0';
    } else if (direction === 'super') {
        card.style.transform = 'translateY(-200%) scale(1.1)';
        card.style.opacity = '0';
        // Show super like animation
        showSuperLikeEffect();
    }
    
    // Load next profile after animation
    setTimeout(() => {
        currentProfileIndex++;
        loadProfile(currentProfileIndex);
        
        // Reset card position
        card.style.transition = 'none';
        card.style.transform = 'translateX(0) rotate(0)';
        card.style.opacity = '1';
        
        // Re-enable transition
        setTimeout(() => {
            card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        }, 50);
    }, 300);
}

// Show super like effect
function showSuperLikeEffect() {
    const star = document.createElement('div');
    star.innerHTML = '⭐';
    star.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 5rem;
        z-index: 9999;
        animation: superLikePop 1s ease-out forwards;
    `;
    
    // Add keyframes for super like
    if (!document.getElementById('superLikeStyle')) {
        const style = document.createElement('style');
        style.id = 'superLikeStyle';
        style.textContent = `
            @keyframes superLikePop {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
                50% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1000);
}

// Tab switching
function switchTab(tabName) {
    // Hide all sections
    document.querySelectorAll('.swipe-section, .njangi-section, .matches-section, .profile-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(`${tabName}Section`).classList.add('active');
    
    // Set active nav item
    event.currentTarget.classList.add('active');
}

// Njangi Modal
function showNjangiModal() {
    document.getElementById('njangiModal').classList.add('active');
}

function closeNjangiModal() {
    document.getElementById('njangiModal').classList.remove('active');
}

// Close modal when clicking outside
document.getElementById('njangiModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('njangiModal')) {
        closeNjangiModal();
    }
});

// Add touch support for swiping
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

const cardElement = document.getElementById('profileCard');

if (cardElement) {
    cardElement.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, false);

    cardElement.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, false);
}

function handleSwipe() {
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    
    // Determine if horizontal or vertical swipe
    if (Math.abs(diffX) > Math.abs(diffY)) {
        // Horizontal swipe
        if (diffX > 50) {
            swipe('right'); // Like
        } else if (diffX < -50) {
            swipe('left'); // Dislike
        }
    } else {
        // Vertical swipe
        if (diffY < -50) {
            swipe('super'); // Super like (swipe up)
        }
    }
}

// Notification click handler
document.querySelector('.notification-btn').addEventListener('click', () => {
    alert('You have 3 new matches! Check your matches tab.');
});

// Message button handlers
document.querySelectorAll('.message-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Opening chat...');
    });
});

console.log('🇨🇲 NjangiLove - Finding love through community! ❤️');

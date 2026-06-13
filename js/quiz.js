document.addEventListener('DOMContentLoaded', function() {
  const quizForm = document.getElementById('quiz-form');
  const resultDiv = document.getElementById('result');
  
  const destinations = {
    goa: {
      name: "Goa",
      image: "images/quiz_goa.jpg",
      description: "You're a free spirit who loves sun, sand, and vibrant nightlife! Goa is perfect for you with its beautiful beaches, Portuguese heritage, delicious seafood, and laid-back atmosphere. You'll enjoy water sports, beach shacks, and the unique blend of Indian and Western cultures."
    },
    kerala: {
      name: "Kerala",
      image: "images/quiz_kerala.jpg",
      description: "You seek tranquility and natural beauty! Kerala's backwaters, lush greenery, Ayurvedic treatments, and serene beaches make it your ideal destination. You'll appreciate houseboat stays, traditional Kathakali performances, and the peaceful atmosphere of 'God's Own Country'."
    },
    rajasthan: {
      name: "Rajasthan",
      image: "images/quiz_rajasthan.jpg",
      description: "You're drawn to royalty, vibrant colors, and rich history! Rajasthan offers magnificent palaces, desert landscapes, camel safaris, and colorful festivals. You'll love exploring forts, experiencing traditional music and dance, and shopping for handicrafts in bustling markets."
    },
    himachal: {
      name: "Himachal Pradesh",
      image: "images/quiz_himachal.jpg",
      description: "You're an adventure seeker who loves mountains and cool climates! Himachal Pradesh offers breathtaking Himalayan landscapes, trekking opportunities, spiritual towns, and charming hill stations. You'll enjoy activities like paragliding, skiing, and exploring ancient temples."
    },
    varanasi: {
      name: "Varanasi",
      image: "images/quiz_varanasi.jpg",
      description: "You're spiritually inclined and fascinated by culture and traditions! Varanasi, one of the world's oldest living cities, offers profound spiritual experiences along the Ganges River. You'll appreciate the ghats, evening ceremonies, silk weaving, and the city's deep philosophical roots."
    },
    darjeeling: {
      name: "Darjeeling",
      image: "images/quiz_darjeeling.jpg",
      description: "You appreciate refined experiences and natural beauty! Darjeeling offers stunning views of the Himalayas, world-famous tea plantations, and charming colonial architecture. You'll enjoy toy train rides, tea tasting, and the cool, refreshing climate of this beautiful hill station."
    }
  };

  quizForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
  
    const answers = {
      q1: document.querySelector('input[name="q1"]:checked').value,
      q2: document.querySelector('input[name="q2"]:checked').value,
      q3: document.querySelector('input[name="q3"]:checked').value,
      q4: document.querySelector('input[name="q4"]:checked').value,
      q5: document.querySelector('input[name="q5"]:checked').value
    };
    
    
    let destination;
    
    if (answers.q1 === 'beach' && answers.q2 === 'relaxed' && answers.q3 === 'seafood') {
      destination = 'goa';
    } else if (answers.q1 === 'mountains' && answers.q4 === 'wellness') {
      destination = 'kerala';
    } else if (answers.q1 === 'historical' && answers.q3 === 'spicy') {
      destination = 'rajasthan';
    } else if (answers.q5 === 'cool' && answers.q4 === 'adventure') {
      destination = 'himachal';
    } else if (answers.q1 === 'spiritual' && answers.q2 === 'cultural') {
      destination = 'varanasi';
    } else {
  
      const answerValues = Object.values(answers);
      const counts = {};
      
      answerValues.forEach(answer => {
        counts[answer] = (counts[answer] || 0) + 1;
      });
      
      if (counts['mountains'] >= 2) destination = 'himachal';
      else if (counts['beach'] >= 2) destination = 'goa';
      else if (counts['historical'] >= 2) destination = 'rajasthan';
      else if (counts['spiritual'] >= 2) destination = 'varanasi';
      else destination = 'kerala'; 
    }
    
    
    const result = destinations[destination];
    resultDiv.innerHTML = `
      <h3>Your Perfect Destination: ${result.name}</h3>
      <img src="${result.image}" alt="${result.name}">
      <p>${result.description}</p>
      <button class="btn" onclick="location.reload()">Take Quiz Again</button>
    `;
    
    resultDiv.style.display = 'block';
    quizForm.style.display = 'none';
    
    
    resultDiv.scrollIntoView({ behavior: 'smooth' });
  });
});

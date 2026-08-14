const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
const heart = document.getElementById('cursor-heart');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
const numStars = 600;

// Create Star Objects
for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width - canvas.width / 2,
        y: Math.random() * canvas.height - canvas.height / 2,
        z: Math.random() * canvas.width,
        o: Math.random() // Opacity
    });
}

function drawStars() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    
    stars.forEach(s => {
        // The "Z" coordinate makes them move toward you
        s.z -= 2; 
        if (s.z <= 0) s.z = canvas.width;

        const x = s.x / (s.z / canvas.width);
        const y = s.y / (s.z / canvas.width);
        const size = (1 - s.z / canvas.width) * 3;
        
        ctx.fillStyle = `rgba(255, 255, 255, ${s.o})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    });
    
    ctx.restore();
    requestAnimationFrame(drawStars);
}

// Cursor Follow
document.addEventListener('mousemove', (e) => {
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
});

// Typewriter
const text = "Happy Birthday to the girl who i love the most. I coded this specifically for you because a regular gift could never capture how much I love you. You are the brightest star in my sky...";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter-text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

// Trigger typewriter when reaching the end
window.addEventListener('scroll', () => {
    const scrollPos = window.innerHeight + window.scrollY;
    if (scrollPos >= document.body.offsetHeight - 100 && i === 0) {
        typeWriter();
    }
});

drawStars();
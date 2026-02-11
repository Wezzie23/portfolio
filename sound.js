 
        // Create retro game sounds using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        let soundEnabled = true;
        
        // Hover sound (short beep)
        function playHoverSound() {
            if (!soundEnabled) return;
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800; // Frequency in Hz
            oscillator.type = 'square'; // Retro square wave
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        }
        
        // Click sound (deeper beep)
        function playClickSound() {
            if (!soundEnabled) return;
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 400; // Lower frequency
            oscillator.type = 'square';
            
            gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
        }
        
        // Power-up sound (ascending notes)
        function playPowerUpSound() {
            if (!soundEnabled) return;
            const frequencies = [523, 659, 784, 1047]; // C, E, G, C (one octave up)
            
            frequencies.forEach((freq, index) => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = freq;
                oscillator.type = 'square';
                
                const startTime = audioContext.currentTime + (index * 0.1);
                gainNode.gain.setValueAtTime(0.1, startTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.1);
                
                oscillator.start(startTime);
                oscillator.stop(startTime + 0.1);
            });
        }
        
        // Add sound to all interactive elements
        document.addEventListener('DOMContentLoaded', function() {
            // Mute button functionality
            const muteBtn = document.getElementById('muteBtn');
            muteBtn.addEventListener('click', function() {
                soundEnabled = !soundEnabled;
                muteBtn.textContent = soundEnabled ? '🔊' : '🔇';
                muteBtn.classList.toggle('muted');
                if (soundEnabled) {
                    playClickSound(); // Play sound when unmuting
                }
            });
            
            // Add hover sound to nav links
            document.querySelectorAll('nav a').forEach(link => {
                link.addEventListener('mouseenter', playHoverSound);
                link.addEventListener('click', playClickSound);
            });
            
            // Add hover sound to all buttons
            document.querySelectorAll('.btn, .project-link').forEach(btn => {
                btn.addEventListener('mouseenter', playHoverSound);
                btn.addEventListener('click', playClickSound);
            });
            
            // Add hover sound to contact icons
            document.querySelectorAll('.contact-icon').forEach(icon => {
                icon.addEventListener('mouseenter', playHoverSound);
                icon.addEventListener('click', playClickSound);
            });
            
            // Add hover sound to project cards
            document.querySelectorAll('.project-card').forEach(card => {
                card.addEventListener('mouseenter', playHoverSound);
            });
            
            // Play power-up sound when page loads
            setTimeout(playPowerUpSound, 500);
        });

/* ============================================================
   ROATA NOROCULUI PREMIUM – Modul Canvas Wheel (v5 - Responsive Dark & Center Face)
   ============================================================ */

window.Roata = window.Roata || {};

window.Roata.wheel = {
    canvas: null,
    ctx: null,
    sectoare: [],
    faceImage: null,
    
    // Rotation state
    currentAngle: 0,
    isSpinning: false,
    
    // Dark Theme Neon colors (Roz, Mov, Verde, Albastru)
    colors: [
        "#f472b6", // Roz pastel/neon
        "#a855f7", // Mov pastel/neon
        "#34d399", // Verde pastel/neon
        "#38bdf8", // Albastru pastel/neon
        "#ec4899", // Roz intens
        "#fbbf24", // Peach/Gold neon
        "#6366f1"  // Indigo neon
    ],

    init: function(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.sectoare = window.Roata.DATA.sectoare;
        
        // Handle High DPI displays
        var dpr = window.devicePixelRatio || 1;
        
        // Auto-scale depending on container width (mobile responsive)
        var parentWidth = this.canvas.parentNode.clientWidth || 320;
        var size = Math.min(parentWidth - 10, 380); // clamp max size to 380px
        if (size < 280) size = 280; // minimum size
        
        this.canvas.style.width = size + 'px';
        this.canvas.style.height = size + 'px';
        this.canvas.width = size * dpr;
        this.canvas.height = size * dpr;
        
        this.ctx.scale(dpr, dpr);

        // Încarcă fața din centru dacă nu e deja încărcată
        if (!this.faceImage) {
            this.faceImage = new Image();
            this.faceImage.src = 'assets/images/face.jpg';
            var self = this;
            this.faceImage.onload = function() {
                self.draw();
            };
        }
        
        this.draw();
    },

    /**
     * Randează roata pe Canvas
     */
    draw: function() {
        if (!this.canvas || !this.ctx) return;
        
        var dpr = window.devicePixelRatio || 1;
        var width = this.canvas.width / dpr;
        var height = this.canvas.height / dpr;
        var centerX = width / 2;
        var centerY = height / 2;
        var radius = Math.min(width, height) / 2 - 12; // margins
        
        this.ctx.clearRect(0, 0, width, height);
        
        var numSectors = this.sectoare.length;
        var arcSize = (2 * Math.PI) / numSectors;
        
        // Draw sectors
        for (var i = 0; i < numSectors; i++) {
            var angle = this.currentAngle + (i * arcSize);
            
            // Fill slice
            this.ctx.fillStyle = this.colors[i % this.colors.length];
            this.ctx.beginPath();
            this.ctx.moveTo(centerX, centerY);
            this.ctx.arc(centerX, centerY, radius, angle, angle + arcSize, false);
            this.ctx.lineTo(centerX, centerY);
            this.ctx.fill();
            
            // Draw subtle sector border (dark theme)
            this.ctx.strokeStyle = "rgba(13, 14, 21, 0.15)";
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            
            // Draw Sector Text
            this.ctx.save();
            this.ctx.fillStyle = "#0d0e15"; // Dark charcoal text
            this.ctx.font = "700 12px 'Space Grotesk', sans-serif";
            this.ctx.textAlign = "right";
            this.ctx.textBaseline = "middle";
            
            // Center of the wedge
            this.ctx.translate(centerX, centerY);
            this.ctx.rotate(angle + arcSize / 2);
            
            // Wrap text slightly to avoid outer boundary
            var textX = radius - 20;
            var textToShow = this.sectoare[i].wheelText || this.sectoare[i].text;
            this.ctx.fillText(textToShow, textX, 0);
            this.ctx.restore();
        }
        
        // Center Pin - Desenăm și decupăm imaginea feței (se învârte o dată cu roata)
        this.ctx.save();
        this.ctx.translate(centerX, centerY);
        this.ctx.rotate(this.currentAngle); // Rotește imaginea feței sincronizat cu roata!
        
        this.ctx.beginPath();
        this.ctx.arc(0, 0, 36, 0, 2 * Math.PI, false);
        
        // Glow neon pe conturul feței
        this.ctx.strokeStyle = "#a855f7"; // Inel neon mov
        this.ctx.lineWidth = 3.5;
        this.ctx.shadowColor = "rgba(168, 85, 247, 0.65)";
        this.ctx.shadowBlur = 10;
        this.ctx.stroke();
        this.ctx.shadowColor = 'transparent'; // reset
        
        this.ctx.clip(); // Decupare circulară
        
        if (this.faceImage && this.faceImage.complete) {
            // Desenăm imaginea centrată la (0,0) cu dimensiunea 72x72 (rază 36)
            this.ctx.drawImage(this.faceImage, -36, -36, 72, 72);
        } else {
            // Fallback dacă imaginea nu este încărcată
            this.ctx.fillStyle = "#0d0e15";
            this.ctx.fill();
        }
        this.ctx.restore();
        
        // Draw Outer Frame (Aura exterioară violet neon)
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI, false);
        this.ctx.strokeStyle = "rgba(168, 85, 247, 0.35)";
        this.ctx.lineWidth = 6;
        this.ctx.stroke();
    },

    /**
     * Declanșează rotația deterministică a roții spre sectorul ales (winnerIndex)
     */
    spin: function(winnerIndex, onComplete) {
        if (this.isSpinning) return;
        
        this.isSpinning = true;
        
        var numSectors = this.sectoare.length;
        var arcSize = (2 * Math.PI) / numSectors;
        
        // Păstrează unghiul curent în intervalul standard [0, 2PI]
        var startAngle = this.currentAngle % (2 * Math.PI);
        this.currentAngle = startAngle;
        
        // Calculează unghiul final pentru ca sectorul câștigător să fie fix sub indicatorul de sus (3 * PI / 2)
        var targetAngleOffset = (3 * Math.PI / 2) - ((winnerIndex + 0.5) * arcSize);
        if (targetAngleOffset < 0) {
            targetAngleOffset += 2 * Math.PI;
        }
        
        // 6 rotații complete pentru viteză și dinamism + offset-ul sectorului țintă
        var finalAngle = (Math.PI * 2 * 6) + targetAngleOffset;
        
        var startTime = null;
        var duration = 5000; // Durată animație: 5 secunde
        var self = this;
        
        function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            var elapsed = timestamp - startTime;
            var t = Math.min(elapsed / duration, 1);
            
            // Easing Cubic Ease Out: 1 - (1 - t)^3
            var ease = 1 - Math.pow(1 - t, 3);
            
            self.currentAngle = startAngle + (finalAngle - startAngle) * ease;
            self.draw();
            
            if (t < 1) {
                requestAnimationFrame(animate);
            } else {
                self.isSpinning = false;
                if (onComplete) {
                    onComplete(self.sectoare[winnerIndex]);
                }
            }
        }
        requestAnimationFrame(animate);
    }
};

// Recalculează automat dimensiunea la resize
window.addEventListener('resize', function() {
    if (window.Roata && window.Roata.wheel) {
        window.Roata.wheel.init('wheel-canvas');
    }
});

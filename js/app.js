/* ============================================================
   ROATA NOROCULUI PREMIUM – App Controller Principal
   Logica de Cooldown 2026, extragere premii și modal
   ============================================================ */

window.Roata = window.Roata || {};

window.Roata.app = {
    cooldownInterval: null,
    testMode: false,

    init: function() {
        // Inițializează Canvas-ul roții
        window.Roata.wheel.init('wheel-canvas');
        
        // Verifică starea cooldown-ului la start
        this.verificareStareSpins();
    },

    /**
     * Verifică dacă utilizatorul are dreptul să învârtă roata astazi (An 2026)
     */
    verificareStareSpins: function() {
        var btn = document.getElementById('spin-btn');
        var countdownBox = document.getElementById('cooldown-box');
        
        if (this.esteInCooldown()) {
            // Blochează butonul
            if (btn) {
                btn.disabled = true;
                btn.classList.add('btn--disabled');
                btn.textContent = 'Indisponibil astăzi';
            }
            
            // Afișează countdown
            if (countdownBox) {
                countdownBox.style.display = 'block';
            }
            
            this.startCountdownTimer();
        } else {
            // Permite învârtirea
            if (btn) {
                btn.disabled = false;
                btn.classList.remove('btn--disabled');
                btn.textContent = 'ÎNVÂRTE ROATA';
            }
            
            if (countdownBox) {
                countdownBox.style.display = 'none';
            }
            
            this.stopCountdownTimer();
        }
    },

    /**
     * Verifică dacă suntem în cooldown pe baza stocării în localStorage
     */
    esteInCooldown: function() {
        if (this.testMode) return false;
        var ultimaInvartire = localStorage.getItem('roata_last_spin_date');
        if (!ultimaInvartire) return false;

        // Anul de referință 2026
        // Obținem data curentă ajustată sau sistem
        var dataCurentaStr = this.formatareDataCurenta();
        return ultimaInvartire === dataCurentaStr;
    },

    /**
     * Returnează data curentă în format YYYY-MM-DD
     * Forțează anul 2026 dacă suntem în afara lui, sau folosește data de referință.
     */
    formatareDataCurenta: function() {
        var acum = new Date();
        // Pentru a menține logica stabilă în anul de referință 2026:
        var an = acum.getFullYear();
        if (an !== 2026) {
            an = 2026; // Forțare an 2026 conform specificațiilor de timp
        }
        
        var luna = acum.getMonth() + 1;
        var zi = acum.getDate();
        
        return an + '-' + (luna < 10 ? '0' + luna : luna) + '-' + (zi < 10 ? '0' + zi : zi);
    },

    /**
     * Start timer countdown până la miezul nopții (ora 00:00:00, An 2026)
     */
    startCountdownTimer: function() {
        var timerDisplay = document.getElementById('timer-display');
        if (!timerDisplay) return;

        this.stopCountdownTimer();
        var self = this;

        function updateTimer() {
            var acum = new Date();
            // Data de sfârșit a zilei curente (miezul nopții 00:00:00 a zilei următoare, în 2026)
            var miezulNoptii = new Date();
            miezulNoptii.setHours(24, 0, 0, 0); // Miezul nopții următoare

            var diff = miezulNoptii - acum;

            if (diff <= 0) {
                self.verificareStareSpins();
                return;
            }

            var ore = Math.floor(diff / (1000 * 60 * 60));
            var minute = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            var secunde = Math.floor((diff % (1000 * 60)) / 1000);

            timerDisplay.textContent = 
                (ore < 10 ? '0' + ore : ore) + ':' + 
                (minute < 10 ? '0' + minute : minute) + ':' + 
                (secunde < 10 ? '0' + secunde : secunde);
        }

        updateTimer();
        this.cooldownInterval = setInterval(updateTimer, 1000);
    },

    stopCountdownTimer: function() {
        if (this.cooldownInterval) {
            clearInterval(this.cooldownInterval);
            this.cooldownInterval = null;
        }
    },

    /**
     * Declanșează învârtirea roții
     */
    declansareSpin: function() {
        if (this.esteInCooldown()) return;
        
        var self = this;
        var btn = document.getElementById('spin-btn');
        if (btn) {
            btn.disabled = true;
            btn.classList.add('btn--disabled');
        }

        // Calculează sectorul câștigător pe baza probabilităților (weights)
        var sectoare = window.Roata.DATA.sectoare;
        var rand = Math.random();
        var cumulative = 0;
        var winningIndex = 0;
        
        for (var i = 0; i < sectoare.length; i++) {
            cumulative += sectoare[i].weight;
            if (rand <= cumulative) {
                winningIndex = i;
                break;
            }
        }

        window.Roata.wheel.spin(winningIndex, function(sectorCastigator) {
            // Rotația s-a terminat
            self.procesareCastig(sectorCastigator);
        });
    },

    /**
     * Extrage un premiu aleatoriu din categoria extrasă și afișează modalul
     */
    procesareCastig: function(sector) {
        var categorie = sector.clasa;
        var listaPremii = window.Roata.DATA.premiile[categorie];
        
        // Alege aleatoriu din lista categoriei respective
        var index = Math.floor(Math.random() * listaPremii.length);
        var premiu = listaPremii[index];

        // Salvează data învârtirii în localStorage ca să activeze cooldown-ul (doar dacă nu suntem în Mod Test)
        if (!this.testMode) {
            var dataCurentaStr = this.formatareDataCurenta();
            localStorage.setItem('roata_last_spin_date', dataCurentaStr);
        }

        // Afișează modal
        this.afisareModal(sector.text, categorie, premiu);
        
        // Actualizează stările butoanelor și pornește countdown-ul
        this.verificareStareSpins();
    },

    /**
     * Randează pop-up modal cu premiul extras
     */
    afisareModal: function(titluSector, categorie, premiu) {
        var overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.id = 'prize-modal';

        // Pre-generare conținut în funcție de categorie
        var contentHtml = '';
        
        if (categorie === 'lei50' || categorie === 'jackpot' || categorie === 'barfa' || categorie === 'dyson') {
            contentHtml = 
                '<div class="prize-voucher">' +
                    '<div class="prize-voucher__card">' +
                        '<div class="prize-voucher__gift">' + window.Roata.icons.gift + '</div>' +
                        '<h4 class="prize-voucher__title">VOUCHER CADOU</h4>' +
                        '<p class="prize-voucher__desc">' + premiu + '</p>' +
                    '</div>' +
                '</div>';
        } else if (categorie === 'necastigator') {
            contentHtml = 
                '<div class="prize-letter">' +
                    '<div class="prize-letter__icon" style="color: var(--pink-dark);">' + window.Roata.icons.close + '</div>' +
                    '<p class="prize-letter__text" style="font-size: 1.1rem;">' + premiu + '</p>' +
                '</div>';
        } else if (categorie === 'amintiriFoto') {
            contentHtml = 
                '<div class="prize-photo">' +
                    '<div class="prize-photo__container" onclick="window.Roata.app.deschideLightbox(\'' + premiu.url + '\')">' +
                        '<img class="prize-photo__img" src="' + premiu.url + '" alt="Amintire" onerror="this.src=\'assets/images/memory3.jpg\'">' +
                        '<div class="prize-photo__zoom-hint">Apasă pentru mărire 🔍</div>' +
                    '</div>' +
                '</div>';
        } else if (categorie === 'melodii') {
            var embedUrl = premiu.isPlaylist 
                ? 'https://open.spotify.com/embed/playlist/' + premiu.spotifyId 
                : 'https://open.spotify.com/embed/track/' + premiu.spotifyId;
                
            var embedHeight = premiu.isPlaylist ? 380 : 152;
                
            contentHtml = 
                '<div class="prize-music">' +
                    '<h4 class="prize-music__title">' + premiu.titlu + '</h4>' +
                    '<div class="prize-music__embed">' +
                        '<iframe src="' + embedUrl + '?utm_source=generator&theme=0" ' +
                            'width="100%" height="' + embedHeight + '" frameBorder="0" allowfullscreen="" ' +
                            'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy">' +
                        '</iframe>' +
                    '</div>' +
                '</div>';
        }

        overlay.innerHTML = 
            '<div class="modal fade-in-up">' +
                '<button class="modal__close" onclick="window.Roata.app.inchideModal()" aria-label="Închide">' +
                    window.Roata.icons.close +
                '</button>' +
                '<div class="modal__header">' +
                    '<span class="modal__tag">' + (categorie === 'necastigator' ? 'POATE MÂINE…' : 'FELICITĂRI!') + '</span>' +
                    '<h3 class="modal__title">' + (categorie === 'necastigator' ? 'Astăzi nu a fost cu noroc' : 'Ai câștigat: ' + titluSector) + '</h3>' +
                '</div>' +
                '<div class="modal__body">' +
                    contentHtml +
                '</div>' +
                '<div class="modal__footer">' +
                    '<button class="modal__btn" onclick="window.Roata.app.inchideModal()">' + 
                        (categorie === 'necastigator' ? 'Închide' : 'Mulțumesc! ' + window.Roata.icons.heartFilled) + 
                    '</button>' +
                '</div>' +
            '</div>';

        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden'; // block scroll
    },

    inchideModal: function() {
        var modal = document.getElementById('prize-modal');
        if (modal) {
            modal.classList.add('fade-out');
            setTimeout(function() {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 350);
        }
        document.body.style.overflow = ''; // restore scroll
    },

    toggleTestMode: function() {
        if (!this.testMode) {
            var parola = prompt("Introdu parola pentru a activa Mod Test:");
            if (parola !== "admin") {
                alert("Parolă incorectă!");
                return;
            }
        }
        
        this.testMode = !this.testMode;
        var btn = document.getElementById('test-mode-toggle');
        if (btn) {
            if (this.testMode) {
                btn.textContent = 'Mod Test: ACTIV';
                btn.classList.add('btn-test--active');
            } else {
                btn.textContent = 'Mod Test: INACTIV';
                btn.classList.remove('btn-test--active');
            }
        }
        this.verificareStareSpins();
    },

    deschideLightbox: function(imgUrl) {
        var overlay = document.createElement('div');
        overlay.className = 'lightbox-overlay';
        overlay.id = 'lightbox-overlay';
        overlay.onclick = function() {
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        };
        
        overlay.innerHTML = 
            '<div class="lightbox-content">' +
                '<img class="lightbox-img" src="' + imgUrl + '" alt="Full Photo">' +
            '</div>';
            
        document.body.appendChild(overlay);
    }
};

/* ===== PORNIRE APLICAȚIE ===== */
document.addEventListener('DOMContentLoaded', function() {
    window.Roata.app.init();
});

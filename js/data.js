/* ============================================================
   ROATA NOROCULUI PREMIUM – Baza de Date Premii (v6 - Weighted Dyson)
   ============================================================ */

window.Roata = window.Roata || {};

window.Roata.DATA = {
    // Cooldown reset: reset at midnight daily (true) or strict 24 hours (false)
    resetLaMiezulNoptii: true,

    // Baza de date cu premii, clasificate pe categoriile corespunzătoare sectoarelor
    premiile: {
        dyson: [
            "Felicitări! Ai câștigat aparatul Dyson mult visat! Iubitul tău se va ocupa să ajungă rapid la tine! 💇‍♀️🎁✨"
        ],
        lei50: [
            "Felicitări! Ai câștigat un voucher de 50 de lei de la iubitul tău. Îi poți folosi pentru ce poftești tu! 💸"
        ],
        jackpot: [
            "Felicitări! Primești 200 de lei de la iubitul tău! Ai dat lovitura cea mare! 💰🎉"
        ],
        barfa: [
            "Felicitări! Ai câștigat o oră întreagă de bârfă și de hate de calitate, fără limite, alături de mine! 🗣️🔥"
        ],
        necastigator: [
            "Oh, nu! Astăzi roata s-a oprit pe necâștigător. Nu-i nimic, dragostea mea, ai încredere că mâine va fi cu mai mult noroc! Te iubesc! ❤️"
        ],
        amintiriFoto: [
            { 
                url: "assets/images/memory1.jpg", 
                poveste: "Ziua în care am râs cel mai mult în timp ce îmbrăcai acel hanorac Eve." 
            },
            { 
                url: "assets/images/memory2.jpg", 
                poveste: "Chiar și când plângi sau ești vulnerabilă, ești cea mai frumoasă din lume pentru mine." 
            },
            { 
                url: "assets/images/memory3.jpg", 
                poveste: "O cafea simplă în doi care s-a transformat în amintirea mea preferată." 
            },
            { 
                url: "assets/images/memory4.jpg", 
                poveste: "Fie ca Forța să fie mereu cu noi doi! Master Jedi și Padawan-ul lui preferat." 
            },
            { 
                url: "assets/images/memory5.jpg", 
                poveste: "Prima noastră victorie la paddle! Suntem cea mai bună echipă." 
            },
            { 
                url: "assets/images/memory6.jpg", 
                poveste: "Fiecare meci de paddle cu tine este o bucurie și o joacă frumoasă!" 
            },
            { 
                url: "assets/images/memory7.jpg", 
                poveste: "Hanoracul Eve pe care îl porți atât de drăguț." 
            },
            { 
                url: "assets/images/memory8.jpg", 
                poveste: "Cina aceea liniștită în care ne-am făcut planuri mari pentru viitor." 
            },
            { 
                url: "assets/images/memory9.jpg", 
                poveste: "Aerul sărat al mării, vântul în păr și căldura brațelor tale." 
            },
            { 
                url: "assets/images/memory10.jpg", 
                poveste: "Oglinda din lift care ne știe toate zâmbetele și îmbrățișările pe fugă." 
            }
        ],
        // Selecție de melodii individuale extrase din playlistul tău "Pentru Bianca"
        melodii: [
            { titlu: "Dacă Pleci - Mario", spotifyId: "1vUQEfnkZooyMo0voGWLZh" },
            { titlu: "The Lost Soul Down - NBSPLV", spotifyId: "5dPy1CCYQ04xaQHpajf5CY" },
            { titlu: "Inimi de ceară - Mario Fresh", spotifyId: "1zgHn1EqUyA0HqNYMdJ5ia" },
            { titlu: "Perfect - Ed Sheeran", spotifyId: "54b8qPFqYqIndfdxiLApea" },
            { titlu: "All of Me - John Legend", spotifyId: "6QdnKD1zwEgyOWtkrdzlOF" },
            { titlu: "Say You Won't Let Go - James Arthur", spotifyId: "2cGxRwrMyEAp8dEbuZaVv6" },
            { titlu: "Yellow - Coldplay", spotifyId: "1NeLwFETswx8Fzxl2AFl91" },
            { titlu: "I Love You Baby - Frank Sinatra", spotifyId: "7AB1TtGbNXkixdYZtJRb4u" },
            { titlu: "My Heart Will Go On - Celine Dion", spotifyId: "3bnVBN67NBEzedqQuWrpP4" },
            { titlu: "Until I Found You - Stephen Sanchez", spotifyId: "0I3q5fE6wg7LIfHGngUTnV" }
        ]
    },

    // Sectoarele roții (cu probabilități definite matematic)
    // Dyson (2%) + Jackpot 200 lei (3%) + 50 de lei (10%) + Melodii (20%) + Barfa (20%) + Necâștigător (25%) + Poze (20%) = 100% (1.0)
    sectoare: [
        { 
            text: "Dyson", 
            wheelText: "Dyson", 
            clasa: "dyson", 
            icon: "gift",
            weight: 0.02 // 2% șansă ultra-rară
        },
        { 
            text: "50 de lei", 
            wheelText: "50 de lei", 
            clasa: "lei50", 
            icon: "ticket",
            weight: 0.10 // 10% șansă
        },
        { 
            text: "Jackpot (felicitări primești 200 de lei de la iubitul tău)", 
            wheelText: "Jackpot 200 lei", 
            clasa: "jackpot", 
            icon: "gift",
            weight: 0.03 // 3% șansă (foarte rară)
        },
        { 
            text: "Piesa de ascultat (pentru că trebuie să te culturalizezi muzical)", 
            wheelText: "Piesă de ascultat", 
            clasa: "melodii", 
            icon: "music",
            weight: 0.20 // 20% șansă
        },
        { 
            text: "o oră de bârfă și de hate", 
            wheelText: "Bârfă & Hate", 
            clasa: "barfa", 
            icon: "envelope",
            weight: 0.20 // 20% șansă
        },
        { 
            text: "necâștigător", 
            wheelText: "Necâștigător", 
            clasa: "necastigator", 
            icon: "close",
            weight: 0.25 // 25% șansă
        },
        { 
            text: "o poză cu noi", 
            wheelText: "Poză cu noi", 
            clasa: "amintiriFoto", 
            icon: "gallery",
            weight: 0.20 // 20% șansă
        }
    ]
};

/**
 * ===================================================================
 * 🎁 SPECIAL BIRTHDAY EXPERIENCE - CONFIGURATION FILE (config.js)
 * ===================================================================
 * Anda dapat mengubah semua teks, nama, tanggal, foto, surat, dan lagu
 * langsung di file ini tanpa perlu menyentuh kode HTML/CSS/JS inti!
 */

const birthdayConfig = {
    // ---------------------------------------------------------------
    // 👤 IDENTITAS DASAR
    // ---------------------------------------------------------------
    recipientName: "Sayangku",           // Nama orang yang berulang tahun
    senderName: "Dari Seseorang yang Menyayangimu", // Nama pengirim / panggilanmu
    birthdayDate: "30 November 2026",    // Tanggal ulang tahun
    age: "Sweet Moments",               // Umur atau teks manis

    // ---------------------------------------------------------------
    // ✉️ SECTION 1: THE ENVELOPE (Amplop Pembuka)
    // ---------------------------------------------------------------
    envelope: {
        title: "Bless the Envelope",
        subtitle: "A special digital gift crafted just for you",
        instruction: "tap to lanjut",
        waxSealInitial: "♥"             // Inisial atau simbol di segel lilin
    },

    // ---------------------------------------------------------------
    // 🎂 SECTION 2: BIRTHDAY REVEAL (Halaman Kejutan Pembuka)
    // ---------------------------------------------------------------
    reveal: {
        title: "Happy Birthday",
        subtitle: "Today is all about you.",
        tagline: "Wishing you countless reasons to smile today and always.",
        buttonText: "TAP FOR SURPRISE",
        cards: [
            {
                image: "assets/images/photos/foto-1.jpg",
                caption: "My Favorite Smile",
                rotation: -3
            },
            {
                image: "assets/images/photos/foto-2.jpg",
                caption: "Better Together",
                rotation: 3
            }
        ]
    },

    // ---------------------------------------------------------------
    // 🌟 SECTION 3: CHOOSE THE SURPRISE (Menu Pilihan Kejutan)
    // ---------------------------------------------------------------
    surprisesMenu: {
        title: "Choose the Surprise",
        subtitle: "There's something special waiting for you.",
        cards: [
            {
                id: "journey",
                title: "Journey",
                desc: "A little collection of our sweet memories.",
                tag: "Memories",
                icon: "camera"
            },
            {
                id: "moment",
                title: "Moment",
                desc: "Words that truly come from the deepest heart.",
                tag: "Letter",
                icon: "clock"
            },
            {
                id: "playlist",
                title: "Playlist",
                desc: "Songs that remind me of your beautiful soul.",
                tag: "Vibes",
                icon: "vinyl"
            },
            {
                id: "gift",
                title: "Gift",
                desc: "One last little surprise just for you.",
                tag: "Special",
                icon: "gift"
            }
        ]
    },

    // ---------------------------------------------------------------
    // 📸 SECTION 4: JOURNEY (Galeri Scrapbook Kenangan)
    // Koleksi 9 foto asli dengan caption romantis dan estetik
    // ---------------------------------------------------------------
    journey: {
        title: "Our Little Journey",
        subtitle: "Some moments deserve to stay forever in our hearts.",
        backButton: "Back to surprises",
        items: [
            {
                image: "assets/images/photos/foto-1.jpg",
                caption: "The sweetest smile in my world.",
                date: "Golden glow & sunny smiles",
                rotation: -2.5
            },
            {
                image: "assets/images/photos/foto-2.jpg",
                caption: "Always better when we are together.",
                date: "Matching in black & warmth",
                rotation: 2.8
            },
            {
                image: "assets/images/photos/foto-3.jpg",
                caption: "A little piece of quiet happiness.",
                date: "Cozy cafe & sweet talks",
                rotation: -3
            },
            {
                image: "assets/images/photos/foto-4.jpg",
                caption: "My favorite adventure partner.",
                date: "Evening ride & peace signs",
                rotation: 2.2
            },
            {
                image: "assets/images/photos/foto-5.jpg",
                caption: "Silly faces, pure happiness.",
                date: "Never a dull day with you",
                rotation: -2
            },
            {
                image: "assets/images/photos/foto-6.jpg",
                caption: "You look so effortless & gorgeous.",
                date: "Sunny afternoon memories",
                rotation: 3
            },
            {
                image: "assets/images/photos/foto-7.jpg",
                caption: "Standing right beside you.",
                date: "Under the city night lights",
                rotation: -2.8
            },
            {
                image: "assets/images/photos/foto-8.jpg",
                caption: "Soft eyes and endless grace.",
                date: "Sweet little moments",
                rotation: 2
            },
            {
                image: "assets/images/photos/foto-9.jpg",
                caption: "Forever grateful to have you.",
                date: "A memory worth keeping forever",
                rotation: -1.5
            }
        ]
    },

    // ---------------------------------------------------------------
    // 💌 SECTION 5: MOMENT (Surat Ulang Tahun Personal)
    // ---------------------------------------------------------------
    moment: {
        title: "Dear You",
        backButton: "Back",
        letterHeading: "Happy Birthday, Sweet Soul.",
        paragraphs: [
            "Hari ini adalah hari yang begitu spesial. Hari di mana seseorang yang memiliki cerita indah, hati yang tulus, dan senyuman paling manis hadir di dunia ini.",
            "Semoga setiap langkah yang kamu ambil selalu membawamu menuju hal-hal baik yang melimpah. Semoga kamu selalu dikelilingi oleh orang-orang yang tulus, diberikan kebahagiaan yang sederhana namun bermakna, dan selalu memiliki alasan untuk tersenyum bahkan di hari yang paling sulit sekalipun.",
            "Jangan pernah lupa bahwa kamu sangat berharga, kamu pantas mendapatkan semua hal baik di semesta ini, dan kamu layak untuk selalu bahagia.",
            "Terima kasih sudah selalu menjadi pribadi yang hangat dan ceria. Semoga tahun ini membawa petualangan baru dan ribuan cerita indah yang belum pernah kamu bayangkan sebelumnya.",
            "Enjoy your day to the fullest, and never stop being the genuinely beautiful soul that you are."
        ],
        signature: "With all my warmest love & prayers,",
        sender: "Someone who always roots for you ♡"
    },

    // ---------------------------------------------------------------
    // 🎵 SECTION 6: PLAYLIST (Vintage Music Room)
    // ---------------------------------------------------------------
    playlist: {
        title: "Vintage Music Room",
        subtitle: "Songs that remind me of you & our sweet melody",
        backButton: "Back",
        songs: [
            {
                title: "Shape of My Heart",
                artist: "Sting",
                cover: "assets/images/photos/foto-1.jpg",
                src: "assets/music/shape-of-my-heart.mp3"
            },
            {
                title: "Shape of My Heart (Acoustic)",
                artist: "Dominic Miller / Acoustic Guitar",
                cover: "assets/images/photos/foto-2.jpg",
                src: "assets/music/shape-of-my-heart-acoustic.mp3"
            },
            {
                title: "Until I Found You",
                artist: "Stephen Sanchez",
                cover: "assets/images/photos/foto-7.jpg",
                src: "assets/music/until-i-found-you.mp3"
            }
        ]
    },

    // ---------------------------------------------------------------
    // 🎁 SECTION 7: GIFT (Kejutan Hadiah Terakhir)
    // ---------------------------------------------------------------
    gift: {
        title: "One Last Surprise",
        subtitle: "There's one more thing wrapped with love for you.",
        instruction: "OPEN YOUR GIFT",
        finalLetter: {
            title: "Happy Birthday!",
            badge: "A SPECIAL WISH",
            message: "Terima kasih sudah hadir dan menjadi bagian terindah dari cerita ini. Semoga dunia selalu memperlakukanmu dengan penuh kelembutan, semoga semua doa baikmu menemukan jalannya, dan semoga kamu selalu memiliki sejuta alasan untuk tersenyum bahagia setiap hari.",
            quote: "Enjoy every little thing in your life. You deserve all the beautiful things in this world.",
            signature: "Forever grateful for you ✨"
        },
        replayButton: "Replay Our Little Story"
    }
};

// Pastikan konfigurasi tersedia secara global di browser
if (typeof window !== "undefined") {
    window.birthdayConfig = birthdayConfig;
}

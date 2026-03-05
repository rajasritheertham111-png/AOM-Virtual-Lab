// AOM Experiments Data re-mapped to specific Application Domains
const allExperiments = [
    {
        id: "beam-steering", domain: "lidar", title: "Beam Steering Using AOM",
        obj: "Demonstrate how changing RF frequency alters the diffraction angle.",
        set: "Laser \u2192 AOM \u2192 Screen", out: "Bragg diffraction", icon: "⚡",
        img: "assets/exp1_beam_steering_1772608579794.png",
        details: "The diffraction angle is directly proportional to the applied RF acoustic frequency. By changing the RF frequency on the function generator, you change the spacing of the 'acoustic grating' inside the crystal.",
        apps: "LiDAR steering systems, laser light shows, precise laser targeting."
    },
    {
        id: "diff-eff", domain: "metrology", title: "Diffraction Efficiency vs RF",
        obj: "Measure how diffraction intensity changes with RF power.",
        set: "Laser \u2192 AOM \u2192 Photodetector", out: "Acoustic amplitude", icon: "📊",
        img: "assets/exp2_diffraction_eff_1772608597970.png",
        details: "The intensity of the diffracted beam depends on the amplitude of the acoustic wave, which is controlled by RF power. At low powers, diffraction efficiency increases linearly, but saturates at high powers.",
        apps: "Precise laser power control, optical gray-scaling."
    },
    {
        id: "temp-mod", domain: "telecom", title: "Temporal Modulation",
        obj: "Modulate laser intensity in time domain.",
        set: "Laser \u2192 AOM \u2192 Oscilloscope", out: "Optical switching", icon: "⏱️",
        img: "assets/exp3_temporal_mod_1772608612869.png",
        details: "Because the AOM responds almost instantly to RF changes, varying the RF signal amplitude in time modulates the intensity of the diffracted beam. Applying a pattern turns light into a high-speed optical signal.",
        apps: "Free-space optical communication, ultra-high-speed camera shutters."
    },
    {
        id: "bragg-align", domain: "quantum", title: "Bragg Condition Alignment",
        obj: "Satisfy Bragg condition for maximum diffraction.",
        set: "Laser \u2192 AOM \u2192 Screen", out: "Phase matching", icon: "📐",
        img: "assets/exp4_bragg_align_1772608630475.png",
        details: "Pure Bragg diffraction occurs only at a specific angle of incidence, called the Bragg angle. When this phase-matching condition is perfectly met, the intensity of the 1st-order beam is maximized and other diffraction orders are suppressed.",
        apps: "Optimizing highly efficient AOM systems, precise optical alignment tools."
    },
    {
        id: "doppler-shift", domain: "quantum", title: "Frequency Shift Measurement",
        obj: "Measure Doppler frequency shift.",
        set: "Laser \u2192 AOM \u2192 Interferometer", out: "Doppler shift", icon: "📻",
        img: "assets/exp5_doppler_shift_1772608645665.png",
        details: "Because the acoustic grating is moving through the crystal at the speed of sound, the diffracted light experiences a Doppler shift. The optical frequency is shifted by exactly the frequency of the acoustic wave.",
        apps: "Laser Doppler Vibrometry (LDV), heterodyne interferometry, and cooling atoms in quantum physics."
    },
    {
        id: "opt-switch", domain: "metrology", title: "Optical Switching",
        obj: "Use AOM to switch laser beams on/off rapidly.",
        set: "Generator \u2192 AOM \u2192 Scope", out: "Nanosecond shutters", icon: "🔌",
        img: "assets/exp6_optical_switch_1772608671280.png",
        details: "By switching the RF signal completely off and on with a fast square wave, the AOM acts as an ultra-fast shutter. It can switch beams in mere nanoseconds.",
        apps: "Pulse picking in ultrafast lasers, laser micromachining."
    },
    {
        id: "am-mod", domain: "telecom", title: "AM of Laser Beam",
        obj: "Modulate laser intensity using analog RF signals.",
        set: "Sine Wave \u2192 AOM \u2192 Scope", out: "Analog modulation", icon: "〰️",
        img: "assets/exp7_am_modulation_1772608688045.png",
        details: "Using an analog sine wave to modulate the amplitude of the high-frequency RF carrier smoothly varies the diffracted beam's intensity, creating an optical analog of the input electronic signal.",
        apps: "Laser scanning microscopy, analog optical audio transmission."
    },
    {
        id: "signal-viz", domain: "telecom", title: "Real-Time Signal Viz",
        obj: "Correlate RF input waveform with optical output.",
        set: "RF \u2192 AOM \u2192 Scope", out: "Signal processing", icon: "📺",
        img: "assets/exp10_signal_viz_1772608749808.png",
        details: "Feeding a complex arbitrary waveform (like a data stream) into the RF amplitude control imprints that data onto the laser beam. Comparing both on an oscilloscope proves light carries complex signals.",
        apps: "Telecommunications base stations, RF-over-fiber systems."
    },
    {
        id: "opt-chopper", domain: "metrology", title: "AOM as Optical Chopper",
        obj: "Replace mechanical chopper for high-speed.",
        set: "Square Wave \u2192 AOM", out: "MHz modulation", icon: "✂️",
        img: "assets/exp13_optical_chopper_1772608822764.png",
        details: "Mechanical spinning wheels are limited to kHz speeds. An AOM driven by a square wave can chop the beam at MHz rates for extreme noise-reduction.",
        apps: "High-frequency lock-in amplification."
    },
    {
        id: "rf-char", domain: "telecom", title: "RF Characterization",
        obj: "Analyze RF waveform properties and optical output.",
        set: "Generator \u2192 Scope", out: "Phase vs Light", icon: "📡",
        img: "assets/exp14_rf_char_1772608838626.png",
        details: "Maps the distortion, phase lag, and acoustic bandwidth limits inherent in the physical crystal's response.",
        apps: "Optimizing high-speed electro-optic systems, calibrating telecom modulators."
    },
    {
        id: "deflection-map", domain: "lidar", title: "Beam Deflection Map",
        obj: "Quantify beam deflection angle vs RF frequency.",
        set: "Laser \u2192 AOM \u2192 Screen", out: "Spatial control", icon: "🗺️",
        img: "assets/exp8_deflection_map_1772608713704.png",
        details: "By steadily sweeping the RF frequency across the AOM's bandwidth, you plot the exact position of the laser spot versus the input frequency. Calibrates spatial response.",
        apps: "Precision laser metrology, robotic vision spatial triangulation."
    },
    {
        id: "multi-freq", domain: "quantum", title: "Multi-Freq Splitting",
        obj: "Generate multiple beams via composite RF.",
        set: "Mixer \u2192 AOM \u2192 Screen", out: "Multiplexing", icon: "➗",
        img: "assets/exp9_multi_freq_split_1772608730589.png",
        details: "Feeding two or more different RF frequencies creates multiple acoustic gratings. The single laser splits into independent diffracted beams running at different angles.",
        apps: "Optical WDM, generating multiple simultaneous optical traps for atomic physics."
    },
    {
        id: "sweep-track", domain: "lidar", title: "RF Sweep Tracking",
        obj: "Continuous beam steering via swept frequency.",
        set: "Sweep Gen \u2192 AOM", out: "Dynamic scanning", icon: "🔭",
        img: "assets/exp12_sweep_tracking_1772608806850.png",
        details: "Applying a fast, continuous frequency sweep (a 'chirp') to the AOM causes the beam to scan smoothly and rapidly across a physical plane.",
        apps: "High-speed barcode scanners, solid-state LiDAR systems."
    },
    {
        id: "beam-profile", domain: "metrology", title: "Beam Profile Analysis",
        obj: "Study spatial profile of diffracted beam.",
        set: "Laser \u2192 AOM \u2192 Camera", out: "Beam diagnostics", icon: "📷",
        img: "assets/aom_setup_3d_1772608152479.png",
        details: "The acoustic wave can subtly distort the laser's pure Gaussian profile. Using a high-resolution camera analyzes these spatial intensity distributions.",
        apps: "Assessing laser beam quality, fine-tuning spatial micromachining."
    },
    {
        id: "raster-scan", domain: "lidar", title: "Raster Scanning",
        obj: "2D scan using AOM (X) and galvo (Y).",
        set: "AOM + Mirror \u2192 Screen", out: "Laser imaging (LiDAR)", icon: "🎯",
        img: "assets/aom_lab_overview_1772608182646.png",
        details: "Combining a fast horizontal sweep from the AOM with a slower vertical sweep from a mechanical galvo-mirror creates a full 2D grid of light pulses.",
        apps: "Laser light shows, scanning confocal microscopes, 3D mapping."
    },
    {
        id: "intensity-stab", domain: "quantum", title: "Intensity Stabilization",
        obj: "Stabilize laser intensity via AOM control loop.",
        set: "AOM + Feedback Loop", out: "Noise Eater system", icon: "⚖️",
        img: "assets/exp11_intensity_stab_1772608790325.png",
        details: "By sampling the laser beam and feeding it into an inverted PID controller, the AOM automatically adjusts its own diffraction efficiency to counteract laser flicker.",
        apps: "Ultra-stable 'Noise Eater' lasers for atomic clocks, quantum computing."
    },
    {
        id: "q-switch", domain: "metrology", title: "Q-Switching Sim",
        obj: "Simulate laser cavity loss control.",
        set: "Cavity \u2192 AOM \u2192 Scope", out: "Giant pulse generation", icon: "💥",
        img: "assets/aom_crystal_close_1772608168008.png",
        details: "An AOM inside the cavity continuously diffracts light out preventing lasing. Turning the AOM suddenly off lets the stored energy fire in one massive giant pulse.",
        apps: "Industrial laser cutting machines, tattoo removal lasers."
    },
    {
        id: "fm-mod", domain: "telecom", title: "Frequency Modulation",
        obj: "Observe frequency shift via FM RF.",
        set: "FM Mode \u2192 AOM", out: "Color/Doppler shift", icon: "🌈",
        img: "assets/aom_crystal_close_1772608168008.png",
        details: "Modulates the frequency of the RF driver over time. The diffracted beam inherits an exact optical Frequency Modulation (FM).",
        apps: "FM spectroscopy, coherent optical communications, PDH laser locking."
    },
    {
        id: "opt-atten", domain: "metrology", title: "Optical Attenuator",
        obj: "Control beam intensity dynamically.",
        set: "Laser \u2192 AOM", out: "Power regulation", icon: "🎛️",
        img: "assets/aom_setup_3d_1772608152479.png",
        details: "Adjusting the RF power turns the AOM into a programmable, vibration-free neutral density filter for continuous laser beam dimming.",
        apps: "Protecting delicate biological samples in microscopy, detector calibration."
    },
    {
        id: "spec-filter", domain: "metrology", title: "Spectral Filtering",
        obj: "Select specific wavelengths using AOTF.",
        set: "Broadband \u2192 AOTF", out: "Electronic color filter", icon: "🔬",
        img: "assets/aom_lab_overview_1772608182646.png",
        details: "Tuning the RF frequency satisfies the Bragg condition for only one specific color, selecting which exact wavelength goes through and blocking the rest.",
        apps: "Hyperspectral imaging in satellites, dynamic fluorescence microscopy."
    }
];

function generateCard(exp) {
    let imgHTML = exp.img ? `<img src="${exp.img}" class="card-img" alt="${exp.title}" loading="lazy">` : '';
    return `
    <div class="card glass scroll-animate">
        ${imgHTML}
        <h3>${exp.title}</h3>
        <div class="card-footer" style="display: flex; justify-content: space-between; align-items: center;">
            <span class="outcome">Focus: ${exp.out}</span>
            <button class="btn" onclick="openModal('${exp.id}')" style="padding: 6px 15px; font-size: 0.85rem; border: 1px solid var(--accent-primary); background: transparent; color: var(--accent-primary);">Explore</button>
        </div>
    </div>`;
}

// Modal Logic
const modal = document.getElementById("experiment-modal");
const closeBtn = document.querySelector(".close-btn");

function openModal(id) {
    const exp = allExperiments.find(e => e.id === id);
    if (!exp) return;

    document.getElementById("modal-title").innerText = `${exp.title}`;
    document.getElementById("modal-objective").innerHTML = `<strong>Objective:</strong> ${exp.obj}`;
    document.getElementById("modal-setup").innerHTML = `<strong>Setup:</strong> ${exp.set}`;
    document.getElementById("modal-outcome").innerHTML = `<strong>Focus:</strong> ${exp.out}`;

    document.getElementById("modal-details").innerText = exp.details;
    document.getElementById("modal-apps").innerText = exp.apps;

    const modalImg = document.getElementById("modal-img");
    if (exp.img) {
        modalImg.src = exp.img;
        modalImg.style.display = "block";
    } else {
        modalImg.style.display = "none";
    }

    modal.style.display = "flex";
    setTimeout(() => {
        modal.classList.add("show");
    }, 10);
}

closeBtn.onclick = function () {
    modal.classList.remove("show");
    setTimeout(() => {
        modal.style.display = "none";
    }, 300);
}

// Image Modal Logic
const imageModal = document.getElementById("image-only-modal");
const imageModalImg = document.getElementById("full-screen-img");
const imageCloseBtn = document.querySelector(".image-close-btn");

function openImageModal(imgSrc) {
    if (!imgSrc) return;

    imageModalImg.src = imgSrc;
    imageModal.style.display = "flex";

    setTimeout(() => {
        imageModal.classList.add("show");
    }, 10);
}

imageCloseBtn.onclick = function () {
    imageModal.classList.remove("show");
    setTimeout(() => {
        imageModal.style.display = "none";
        imageModalImg.src = ""; // Clear src when closed
    }, 300);
}

window.onclick = function (event) {
    if (event.target == modal) {
        modal.classList.remove("show");
        setTimeout(() => {
            modal.style.display = "none";
        }, 300);
    }

    if (event.target == imageModal) {
        imageModal.classList.remove("show");
        setTimeout(() => {
            imageModal.style.display = "none";
            imageModalImg.src = "";
        }, 300);
    }
}

// Inject content on load
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("grid-domain-quantum").innerHTML = allExperiments.filter(e => e.domain === 'quantum').map(generateCard).join("");
    document.getElementById("grid-domain-telecom").innerHTML = allExperiments.filter(e => e.domain === 'telecom').map(generateCard).join("");
    document.getElementById("grid-domain-lidar").innerHTML = allExperiments.filter(e => e.domain === 'lidar').map(generateCard).join("");
    document.getElementById("grid-domain-metrology").innerHTML = allExperiments.filter(e => e.domain === 'metrology').map(generateCard).join("");

    // Initialize Intersection Observer for scroll animations
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));
});

// Interactive Background Canvas (Connecting Nodes)
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

let width, height, particles;

function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = [];
    let numParticles = width > 768 ? 60 : 30;

    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1
        });
    }
}

function drawBackground() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(0, 255, 170, 0.4)";

    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    // Draw connections
    ctx.strokeStyle = "rgba(0, 255, 170, 0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x;
            let dy = particles[i].y - particles[j].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(drawBackground);
}

window.addEventListener("resize", () => {
    initCanvas();
});

initCanvas();
drawBackground();

let currentCategory = null;

// SPA Dashboard Flow
function enterLab(e) {
    if (e) e.preventDefault();
    const hero = document.querySelector('.hero');
    const main = document.getElementById('experiments-section');
    const loader = document.getElementById('loader');

    // Show Loader
    loader.classList.add('active');

    setTimeout(() => {
        hero.style.display = 'none';

        // Setup Category View vs Experiments View
        const catMenu = document.getElementById('category-selection');
        const expWrap = document.getElementById('experiments-wrapper');
        const introSec = document.getElementById('intro-section');
        if (catMenu && expWrap) {
            catMenu.style.display = 'block';
            if (introSec) introSec.style.display = 'block';
            expWrap.style.display = 'none';
        }

        document.querySelector('.back-btn').innerHTML = '&#8592; Back to Home';
        currentCategory = null;

        // Reset all cards
        document.querySelectorAll('.card').forEach(c => c.style.display = 'flex');

        main.style.display = 'block';
        window.scrollTo(0, 0);

        // Hide loader and fade in main
        loader.classList.remove('active');
        setTimeout(() => main.style.opacity = '1', 50);
    }, 800);
}

function exitLab() {
    if (currentCategory !== null) {
        const loader = document.getElementById('loader');
        loader.classList.add('active');

        setTimeout(() => {
            document.getElementById('category-selection').style.display = 'block';
            const introSec = document.getElementById('intro-section');
            if (introSec) introSec.style.display = 'block';
            document.getElementById('experiments-wrapper').style.display = 'none';
            document.querySelector('.back-btn').innerHTML = '&#8592; Back to Home';
            currentCategory = null;

            document.querySelectorAll('.card').forEach(c => c.style.display = 'flex');

            window.scrollTo(0, 0);
            loader.classList.remove('active');
        }, 300);
    } else {
        const hero = document.querySelector('.hero');
        const main = document.getElementById('experiments-section');

        main.style.opacity = '0';
        setTimeout(() => {
            main.style.display = 'none';

            hero.style.display = 'flex';
            setTimeout(() => hero.style.opacity = '1', 50);
            window.scrollTo(0, 0);
        }, 500);
    }
}

function openCategory(catId) {
    const loader = document.getElementById('loader');
    loader.classList.add('active');

    setTimeout(() => {
        document.getElementById('category-selection').style.display = 'none';

        const introSec = document.getElementById('intro-section');
        if (introSec) introSec.style.display = 'none';

        document.getElementById('experiments-wrapper').style.display = 'block';

        const domains = ['quantum', 'telecom', 'lidar', 'metrology'];
        domains.forEach(d => {
            const mod = document.getElementById(`module-${d}`);
            if (mod) {
                mod.style.display = (d === catId) ? 'block' : 'none';

                // Trigger visibility for immediate display inside module
                if (d === catId) {
                    mod.querySelectorAll('.scroll-animate').forEach(el => el.classList.add('visible'));
                }
            }
        });

        document.querySelector('.back-btn').innerHTML = '&#8592; Back to Categories';
        currentCategory = catId;
        window.scrollTo(0, 0);

        loader.classList.remove('active');
    }, 400); // slightly faster transition for categories
}

import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import VideoSlider from "./VideoSlider.jsx";
import ViewAll from "./ViewAll.jsx";
import "@fontsource-variable/bricolage-grotesque";
import './css/theme.css';
import './css/root.css';
import './css/motion.css';
import useScrollReveal from "./scrollReveal.js";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";
import Privacy from "./Privacy.jsx";

import wisconsinThumb from "./assets/thumbnails/wisconsinThumb.png";
import londonThumb from "./assets/thumbnails/londonThumb.png";
import thumb2024 from "./assets/thumbnails/2024Thumb.png";
import menuMentorThumb from "./assets/thumbnails/MenuMentorThumb.png";
import diy66Thumb from "./assets/thumbnails/diy66Thumb.png";
import interrailThumb from "./assets/thumbnails/interrail.png";
// import prettySkiesThumb from "./assets/thumbnails/prettySkiesThumb.png";
// import montainsThumb from "./assets/thumbnails/mountainsThumbs.png";
// import footballStadiumsThumb from "./assets/thumbnails/footballStadiumsThmb.png";
import colorPaletteGeneratorThumb from "./assets/thumbnails/colorPaletteGeneratorThumb.png";
// import yaya80Thumb from "./assets/thumbnails/yaya80Thumb.JPG";
import reactHowToThumb from "./assets/thumbnails/reactHowToThumb.png";
import musicPlayerThumb from "./assets/thumbnails/musica-i-codi.webp";
// The DIY section shows the same video with its own cover
import musicPlayerDiyThumb from "./assets/thumbnails/music-player-diy.webp";
import parallaxEffectThumb from "./assets/thumbnails/parallax.webp";
import waveRepresentationThumb from "./assets/thumbnails/ones-audio.webp";
import mathsFunctionsViewerThumb from "./assets/thumbnails/funcions.webp";
import recap2025Thumb from "./assets/thumbnails/2025Thumb.png";
import recap2026Thumb from "./assets/thumbnails/2026Thumb.jpg";
// import copenhagenThumb from "./assets/thumbnails/copenhagenThumb.jpg";
// import visitedCountriesThumb from "./assets/thumbnails/visitedCountriesThumb.png";
import loadingThumb from "./assets/thumbnails/loadingThumb.png";
import introThumb from "./assets/thumbnails/introThumb.png";
import orbitThumb from "./assets/thumbnails/orbitThumb.png";4
import starThumb from "./assets/thumbnails/starThumb.png";
import packmanThumb from "./assets/thumbnails/packmanThumb.png";
import barcelonaThumb from "./assets/thumbnails/barcelonaThumb.png";
// import velerThumb from "./assets/thumbnails/velerThumb.png";
import logoThumb from "./assets/thumbnails/logoThumb.png";
import cookiesThumb from "./assets/thumbnails/galetes.webp";
import backendThumb from "./assets/thumbnails/http.webp";
import origensThumb from "./assets/thumbnails/programar-cosa-de-dones.webp";
import mapsThumb from "./assets/thumbnails/cami-mes-curt.webp";
import llmThumb from "./assets/thumbnails/llm.webp";
import canadaThumb from "./assets/thumbnails/canadaThumb.png";

// Videos are not bundled. In production they come from the address in VITE_VIDEO_BASE
// (set in .env.production); locally they are served from public/videos/ (ignored by git).
// To add a video: put the file in public/videos/, upload it to the video storage,
// and add a line like these.
const VIDEO_BASE = import.meta.env.VITE_VIDEO_BASE || "/videos/";
const menuMentorVideo = `${VIDEO_BASE}menumentor.mp4`;
const diy66Video = `${VIDEO_BASE}diy-route-66.mp4`;
// const prettySkiesVideo = `${VIDEO_BASE}pretty-skies.mp4`;
// const mountainsVideo = `${VIDEO_BASE}mountains.mp4`;
// const footballStadiumsVideo = `${VIDEO_BASE}football-stadiums.mp4`;
const colorPaletteGeneratorVideo = `${VIDEO_BASE}color-palette-generator.mp4`;
// const yaya80Video = `${VIDEO_BASE}yaya-80.mp4`;
const reactHowToVideo = `${VIDEO_BASE}react-how-to.mp4`;
const musicPlayerVideo = `${VIDEO_BASE}music-player.mp4`;
const parallaxEffectVideo = `${VIDEO_BASE}parallax-effect.mp4`;
const waveRepresentationVideo = `${VIDEO_BASE}wave-representation.mp4`;
const mathsFunctionsViewerVideo = `${VIDEO_BASE}maths-viewer.mp4`;
// const visitedCountries = `${VIDEO_BASE}visited-countries.mp4`;
const loading = `${VIDEO_BASE}loading.mp4`;
const intro = `${VIDEO_BASE}intro.mp4`;
const orbit = `${VIDEO_BASE}orbit.mp4`;
const star = `${VIDEO_BASE}star.mp4`;
const packman = `${VIDEO_BASE}packman.mp4`;
const barcelona = `${VIDEO_BASE}barcelona.mp4`;
// const veler = `${VIDEO_BASE}veler.mp4`;
const logo = `${VIDEO_BASE}logo.mp4`;
const cookies = `${VIDEO_BASE}cookies.mp4`;
const backend = `${VIDEO_BASE}backend.mp4`;
const origens = `${VIDEO_BASE}origens.mp4`;
const maps = `${VIDEO_BASE}maps.mp4`;
const llm = `${VIDEO_BASE}llm.mp4`;

const arquitecteIa1 = `${VIDEO_BASE}arquitecte-ia-1.mp4`;
const arquitecteIa2 = `${VIDEO_BASE}arquitecte-ia-2.mp4`;
const arquitecteIa3 = `${VIDEO_BASE}arquitecte-ia-3.mp4`;
import arquitecteIa1Thumb from "./assets/thumbnails/arquitecte-ia-1.webp";
import arquitecteIa2Thumb from "./assets/thumbnails/arquitecte-ia-2.webp";
import arquitecteIa3Thumb from "./assets/thumbnails/arquitecte-ia-3.webp";

const paradigms1 = `${VIDEO_BASE}paradigmes-1.mp4`;
const paradigms2 = `${VIDEO_BASE}paradigmes-2.mp4`;
const paradigms3 = `${VIDEO_BASE}paradigmes-3.mp4`;
import paradigms1Thumb from "./assets/thumbnails/paradigmes-1.webp";
import paradigms2Thumb from "./assets/thumbnails/paradigmes-2.webp";
import paradigms3Thunb from "./assets/thumbnails/paradigmes-3.webp";

const digitalSecrets1 = `${VIDEO_BASE}secrets-digitals-1.mp4`;
const digitalSecrets2 = `${VIDEO_BASE}secrets-digitals-2.mp4`;
const digitalSecrets3 = `${VIDEO_BASE}secrets-digitals-3.mp4`;
const digitalSecrets4 = `${VIDEO_BASE}secrets-digitals-4.mp4`;
const digitalSecrets5 = `${VIDEO_BASE}secrets-digitals-5.mp4`;
import digitalSecrets1Thumb from "./assets/thumbnails/secrets-1.webp";
import digitalSecrets2Thumb from "./assets/thumbnails/secrets-2.webp";
import digitalSecrets3Thumb from "./assets/thumbnails/secrets-3.webp";
import digitalSecrets4Thumb from "./assets/thumbnails/secrets-4.webp";
import digitalSecrets5Thumb from "./assets/thumbnails/secrets-5.webp";

const ethicalCode1 = `${VIDEO_BASE}codi-etic-1.mp4`;
const ethicalCode2 = `${VIDEO_BASE}codi-etic-2.mp4`;
const ethicalCode3 = `${VIDEO_BASE}codi-etic-3.mp4`;
const ethicalCode4 = `${VIDEO_BASE}codi-etic-4.mp4`;
import ethicalCode1Thumb from "./assets/thumbnails/codi-etic-1.webp";
import ethicalCode2Thumb from "./assets/thumbnails/codi-etic-2.webp";
import ethicalCode3Thumb from "./assets/thumbnails/codi-etic-3.webp";
import ethicalCode4Thumb from "./assets/thumbnails/codi-etic-4.webp";

const algorithmOfLife1 = `${VIDEO_BASE}algoritme-vida-1.mp4`;
const algorithmOfLife2 = `${VIDEO_BASE}algoritme-vida-2.mp4`;
const algorithmOfLife3 = `${VIDEO_BASE}algoritme-vida-3.mp4`;
const algorithmOfLife4 = `${VIDEO_BASE}algoritme-vida-4.mp4`;
import algorithmOfLife1Thumb from "./assets/thumbnails/algoritme-vida-1.webp";
import algorithmOfLife2Thumb from "./assets/thumbnails/algoritme-vida-2.webp";
import algorithmOfLife3Thumb from "./assets/thumbnails/algoritme-vida-3.webp";
import algorithmOfLife4Thumb from "./assets/thumbnails/algoritme-vida-4.webp";

const overfitting = `${VIDEO_BASE}overfitting.mp4`;
const weightsBiases = `${VIDEO_BASE}weights-and-biases.mp4`;
const hiperfocus = `${VIDEO_BASE}hiperfocus.mp4`;
const masking = `${VIDEO_BASE}masking.mp4`;
import overfittingThumb from "./assets/thumbnails/overfitting.webp";
import weightsBiasesThumb from "./assets/thumbnails/pesos-i-biaixos.webp";
import hiperfocusThumb from "./assets/thumbnails/hiperfocus.webp";
import maskingThumb from "./assets/thumbnails/masking.webp";

const aprendre = `${VIDEO_BASE}aprendre.mp4`;
const turing = `${VIDEO_BASE}turing.mp4`;
import aprendreThumb from "./assets/thumbnails/respira-i-programa.webp";
import turingThumb from "./assets/thumbnails/turing.webp";


// Unique ids for the video lists (replaces the uuid package)
const newId = () =>
    (typeof crypto !== "undefined" && crypto.randomUUID)
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);

function Root() {
    const navigate = useNavigate();
    const location = useLocation();
    const viewRef = useRef(null);

    // Every page starts at the very top: with a link, back/forward or a reload.
    // Runs before the scroll effect so blocks are measured from the top.
    useLayoutEffect(() => {
        if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
    }, [location.pathname]);

    // Blocks come in and go out with the scroll
    useScrollReveal(location.pathname);

    // Browsers without page transitions: the new page fades in
    const firstPage = useRef(true);
    useLayoutEffect(() => {
        if (firstPage.current) { firstPage.current = false; return; }
        if (document.startViewTransition) return;
        const route = document.getElementById("route");
        if (!route) return;
        route.classList.remove("page-enter");
        void route.offsetWidth; // restart the animation
        route.classList.add("page-enter");
        const done = () => route.classList.remove("page-enter");
        route.addEventListener("animationend", done, { once: true });
    }, [location.pathname]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [theme, setTheme] = useState(() => {
        try { return localStorage.getItem("theme") || "dark"; } catch (e) { return "dark"; }
    });

    // Same theme handling as miiree12lb.site
    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark-mode", theme === "dark");
        root.classList.toggle("light-mode", theme === "light");
        root.setAttribute("data-theme", theme);
        try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
    }, [theme]);

    const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
    const [currentVideoId, setCurrentVideoId] = useState(null);

    const [catalaVideos, setCatalaVideos] = useState([]);
    const [travelVideos, setTravelVideos] = useState([]);
    const [recapVideos, setRecapVideos] = useState([]);
    const [softwarePromoVideos, setSoftwarePromoVideos] = useState([]);
    const [diyVideos, setDiyVideos] = useState([]);
    // const [photoAndVideoSelection, setPhotoAndVideoSelection] = useState([]);
    // const [celebrationsVideos, setCelebrationsVideos] = useState([]);
    const [codingVideos, setCodingVideos] = useState([]);
    const [animationVideos, setAnimationVideos] = useState([]);
    const [arquitecteIaVideos, setArquitecteIaVideos] = useState([]);
    const [paradigmsVideos, setParadigmsVideos] = useState([]);
    const [digitalSecretsVideos, setDigitalSecretsVideos] = useState([]);
    const [neurodiversityVideos, setNeurodiversityVideos] = useState([]);
    const [ethicalCodeVideos, setEthicalCodeVideos] = useState([]);
    const [algorithmOfLifeVideos, setAlgorithmOfLifeVideos] = useState([]);

    const video2024 = { instagramUrl: "https://www.instagram.com/reel/DEQDLqCuPom/", vertical: true, title: "2024", subtitle: "Around the world", thumbnail: thumb2024 };
    const videoMenu = { videoUrl: menuMentorVideo, vertical: false, title: "MenuMentor", thumbnail: menuMentorThumb };
    const videoInterrail = { instagramUrl: "https://www.instagram.com/reel/DOAykh5jNUN/", vertical: true, title: "Interrail", subtitle: "Summer '25", thumbnail: interrailThumb };
    // const videoPrettySkies = { videoUrl: prettySkiesVideo, vertical: true, title: "Pretty Skies", thumbnail: prettySkiesThumb };
    const videoMusicPlayer = { videoUrl: musicPlayerVideo, vertical: true, title: "Music Player", subtitle: "with React", thumbnail: musicPlayerThumb };
    const videoMusicPlayerDiy = { ...videoMusicPlayer, thumbnail: musicPlayerDiyThumb };
    const videoParallax = { videoUrl: parallaxEffectVideo, vertical: true, title: "Parallax Effect", subtitle: "with React", thumbnail: parallaxEffectThumb };
    const videoWave = { videoUrl: waveRepresentationVideo, vertical: true, title: "Wave Representation", subtitle: "with React", thumbnail: waveRepresentationThumb };
    const video2025 = {instagramUrl: "https://www.instagram.com/reel/DS7R1dqDDot/", vertical: true, title: "2025", thumbnail: recap2025Thumb};
    const video2026 = {instagramUrl: "https://www.instagram.com/reel/Dhnm0H1h4QE/", vertical: true, title: "2026", thumbnail: recap2026Thumb};
    // const videoVeler = {videoUrl: veler, vertical: false, title: "Veler", thumbnail: velerThumb};
    const videoCookies = {videoUrl: cookies, vertical: true, title: "Galetes", subtitle: "Cookies", thumbnail: cookiesThumb};
    const videoBackend = {videoUrl: backend, vertical: true, title: "Backend", thumbnail: backendThumb}

    const initialAnimationVideos = [
        {videoUrl: logo, vertical: true, title: "Logo", thumbnail: logoThumb},
        // videoVeler,
        {videoUrl: barcelona, vertical: true, title: "Panot", thumbnail: barcelonaThumb},
        {videoUrl: packman, vertical: false, title: "Packman", thumbnail: packmanThumb},
        {videoUrl: orbit, vertical: false, title: "Orbit", thumbnail: orbitThumb},
        {videoUrl: star, vertical: false, title: "Star", thumbnail: starThumb},
        {videoUrl: intro, vertical: false, title: "Intro", thumbnail: introThumb},
        {videoUrl: loading, vertical: false, title: "Loading", thumbnail: loadingThumb}
    ];

    const initialTravelVideos = [
        {instagramUrl: "https://www.instagram.com/reel/DZTrUW2OQMK/", vertical: true, title: "Canada", thumbnail: canadaThumb},
        // Hidden for now:
        // {videoUrl: visitedCountries, vertical: true, title: "Visited Countries", subtitle: "10/06/2026", thumbnail: visitedCountriesThumb},
        // Hidden for now (highlight link opens the first story on phones):
        // { instagramUrl: "https://www.instagram.com/s/aGlnaGxpZ2h0OjE3OTkxMTg0OTI4NzU1Mjcy?story_media_id=3826008991638235916_1590241605", vertical: true, title: "Copenhagen", thumbnail: copenhagenThumb },
        videoInterrail,
        video2024,
        { instagramUrl: "https://www.instagram.com/reel/DCzGUtdtAWT/", vertical: true, title: "London", thumbnail: londonThumb },
        { instagramUrl: "https://www.instagram.com/reel/C_n4IA9NZic/", vertical: true, title: "Wisconsin", subtitle: "Summer '24", thumbnail: wisconsinThumb },
    ];

    // Hidden for now: Photo & Video Selection
    // const initialPhotoAndVideoSelection = [
        // { videoUrl: footballStadiumsVideo, vertical: true, title: "Football Stadiums", thumbnail: footballStadiumsThumb },
        // videoPrettySkies,
        // { videoUrl: mountainsVideo, vertical: true, title: "Mountains", thumbnail: montainsThumb }
    // ];

    const initialRecapVideos = [
        video2026,
        video2025,
        video2024
    ];

    const initialSoftwarePromoVideos = [
        { videoUrl: reactHowToVideo, vertical: false, title: "React How To", thumbnail: reactHowToThumb },
        { videoUrl: colorPaletteGeneratorVideo, vertical: false, title: "Color Palette Generator", thumbnail: colorPaletteGeneratorThumb },
        videoMenu
    ];

    const initialDiyVideos = [
        videoMusicPlayerDiy,
        { videoUrl: diy66Video, vertical: true, title: "Route 66", subtitle: "", thumbnail: diy66Thumb }
    ];

    const initialCodingVideos = [
        {videoUrl: turing, title: "Alan Turing", subtitle: "Breaking Enigma", vertical: true, thumbnail: turingThumb},
        {videoUrl: aprendre, title: "Breathe and Program", vertical: true, thumbnail: aprendreThumb},
        {videoUrl: llm, title: "LLM", vertical: true, thumbnail: llmThumb},
        {videoUrl: maps, title: "Maps", subtitle: "Dijkstra i A*", vertical: true, thumbnail: mapsThumb},
        {videoUrl: origens, title: "Programació i Dona", vertical: true, thumbnail: origensThumb},
        videoBackend,
        videoCookies,
        { videoUrl: mathsFunctionsViewerVideo, title: "Maths Viewer", vertical: true, thumbnail: mathsFunctionsViewerThumb },
        videoWave,
        videoParallax,
        videoMusicPlayer
    ];

    // Hidden for now: Celebrations
    // const initialCelebrationsVideos = [
        // { videoUrl: yaya80Video, vertical: true, title: "Yaya 80", thumbnail: yaya80Thumb }
    // ];

    const initialArquitecteIaVideos= [
        {videoUrl: arquitecteIa3, vertical: true, title: "Low-Code", subtitle: "Part 3", thumbnail: arquitecteIa3Thumb},
        {videoUrl: arquitecteIa2, vertical: true, title: "Validation", subtitle: "Part 2", thumbnail: arquitecteIa2Thumb},
        {videoUrl: arquitecteIa1, vertical: true, title: "Prompts", subtitle: "Part 1", thumbnail: arquitecteIa1Thumb}
    ];

    const initialParadigmsVideos = [
        {videoUrl: paradigms3, vertical: true, title: "Functional Programming", subtitle: "Part 3", thumbnail: paradigms3Thunb},
        {videoUrl: paradigms2, vertical: true, title: "Object-Oriented Programming", subtitle: "Part 2", thumbnail: paradigms2Thumb},
        {videoUrl: paradigms1, vertical: true, title: "Imperative vs Declarative", subtitle: "Part 1", thumbnail: paradigms1Thumb}
    ];

    const initialNeurodiversityVideos = [
        {videoUrl: masking, vertical: true, title: "Masking", subtitle: "Part 4", thumbnail: maskingThumb},
        {videoUrl: hiperfocus, vertical: true, title: "Hyperfocus", subtitle: "Part 3", thumbnail: hiperfocusThumb},
        {videoUrl: weightsBiases, vertical: true, title: "Weights & Biases", subtitle: "Part 2", thumbnail: weightsBiasesThumb},
        {videoUrl: overfitting, vertical: true, title: "Overfitting", subtitle: "Part 1", thumbnail: overfittingThumb},
    ];

    const initialEthicalCodeVideos = [
        {videoUrl: ethicalCode4, vertical: true, title: "Deepfakes", subtitle: "Part 4", thumbnail: ethicalCode4Thumb},
        {videoUrl: ethicalCode3, vertical: true, title: "Soft Delete", subtitle: "Part 3", thumbnail: ethicalCode3Thumb},
        {videoUrl: ethicalCode2, vertical: true, title: "AI Bias", subtitle: "Part 2", thumbnail: ethicalCode2Thumb},
        {videoUrl: ethicalCode1, vertical: true, title: "The Algorithm", subtitle: "Part 1", thumbnail: ethicalCode1Thumb},
    ];

    const initialAlgorithmOfLifeVideos = [
        {videoUrl: algorithmOfLife4, vertical: true, title: "Technical Debt", subtitle: "Part 4", thumbnail: algorithmOfLife4Thumb},
        {videoUrl: algorithmOfLife3, vertical: true, title: "Infinite Loop", subtitle: "Part 3", thumbnail: algorithmOfLife3Thumb},
        {videoUrl: algorithmOfLife2, vertical: true, title: "Garbage Collector", subtitle: "Part 2", thumbnail: algorithmOfLife2Thumb},
        {videoUrl: algorithmOfLife1, vertical: true, title: "Divide and Conquer", subtitle: "Part 1", thumbnail: algorithmOfLife1Thumb},
    ];

    const initialDigitalSecretsVideos = [
        {videoUrl: digitalSecrets5, vertical: true, title: "Quantum Threat", subtitle: "Part 5", thumbnail: digitalSecrets5Thumb},
        {videoUrl: digitalSecrets4, vertical: true, title: "HTTPS", subtitle: "Part 4", thumbnail: digitalSecrets4Thumb},
        {videoUrl: digitalSecrets3, vertical: true, title: "Hashing", subtitle: "Part 3", thumbnail: digitalSecrets3Thumb},
        {videoUrl: digitalSecrets2, vertical: true, title: "Asymetric Cryptography", subtitle: "Part 2", thumbnail: digitalSecrets2Thumb},
        {videoUrl: digitalSecrets1, vertical: true, title: "Caesar Code", subtitle: "Part 1", thumbnail: digitalSecrets1Thumb},
    ];

    useEffect(() => {
        const assignVideoIds = (videos) => videos.map((video) => ({ ...video, id: newId() }));
        setAnimationVideos(assignVideoIds(initialAnimationVideos));
        setTravelVideos(assignVideoIds(initialTravelVideos));
        setRecapVideos(assignVideoIds(initialRecapVideos));
        setSoftwarePromoVideos(assignVideoIds(initialSoftwarePromoVideos));
        setDiyVideos(assignVideoIds(initialDiyVideos));
        // setPhotoAndVideoSelection(assignVideoIds(initialPhotoAndVideoSelection));
        // setCelebrationsVideos(assignVideoIds(initialCelebrationsVideos));
        setCodingVideos(assignVideoIds(initialCodingVideos));
        setArquitecteIaVideos(assignVideoIds(initialArquitecteIaVideos));
        setParadigmsVideos(assignVideoIds(initialParadigmsVideos));
        setDigitalSecretsVideos(assignVideoIds(initialDigitalSecretsVideos));
        setNeurodiversityVideos(assignVideoIds(initialNeurodiversityVideos));
        setEthicalCodeVideos(assignVideoIds(initialEthicalCodeVideos));
        setAlgorithmOfLifeVideos(assignVideoIds(initialAlgorithmOfLifeVideos));
    }, []);

    const sections = [
        {title: "Travel", videos: travelVideos, link: "/travel"},
        {title: "Year Recap", videos: recapVideos, link: "/year-recap"},
        {title: "Neurodiversity & AI", videos: neurodiversityVideos, link: "/neurodiversity-ai"},
        {title: "Ethical Code", videos: ethicalCodeVideos, link: "/ethical-code"},
        {title: "Algorithm of Life", videos: algorithmOfLifeVideos, link: "/algorithm-of-life"},
        {title: "Digital Secrets", videos: digitalSecretsVideos, link: "/digital-secrets"},
        {title: "Programming Paradigms", videos: paradigmsVideos, link: "/programming-paradigms"},
        {title: "AI Architect", videos: arquitecteIaVideos, link: "/ai-architect"},
        {title: "Coding", videos: codingVideos, link: "/coding"},
        {title: "Animations", videos: animationVideos, link: "/animations"},
        // {title: "Photo & Video Selection", videos: photoAndVideoSelection, link: "/photo-video"},
        {title: "DIY", videos: diyVideos, link: "/diy"},
        // {title: "Celebrations", videos: celebrationsVideos, link: "/celebrations"},
        {title: "Software Promo", videos: softwarePromoVideos, link: "/software-promo"},
    ];

    const [categories, setCategories] = useState(["All"].concat(sections.map((s) => s.title)));

    const filterVideos = (videos) => {
        if (!searchQuery) return videos;
        return videos.filter(
            (video) =>
                (video.title && video.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (video.subtitle && video.subtitle.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    };

    const handleViewAll = (path) => {
        navigate(path, { viewTransition: true });
    };

    const isHomePage = location.pathname === "/";

    return (
        <>
            <Navbar
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                showFilters={isHomePage}
                theme={theme}
                toggleTheme={toggleTheme}
            />

            <main id="route">
            <Routes>
                <Route
                    path="/"
                    element={
                        <div id="view" ref={viewRef}>
                            {sections.map((s) => (
                                <Section key={s.title} title={s.title} videos={filterVideos(s.videos)} currentVideoId={currentVideoId} setCurrentVideoId={setCurrentVideoId} onViewAll={() => handleViewAll(s.link)} selectedCategory={selectedCategory} />
                            ))}
                        </div>
                    }
                />

                <Route path="/privacy" element={<Privacy />} />

                {sections.map((s) => (
                    <Route key={s.link} path={s.link} element={<ViewAll title={s.title} videos={s.videos} currentVideoId={currentVideoId} setCurrentVideoId={setCurrentVideoId} />} />
                ))}                
            </Routes>
            </main>

            <Footer />
        </>
    );
}

function Section({ title, videos, currentVideoId, setCurrentVideoId, onViewAll, selectedCategory }) {
    if (selectedCategory !== "All" && selectedCategory !== title) return;

    if (videos.length === 0) return (
        <div>
            <div className="header">
                <h2>{title}</h2>
                <button type="button" className="text-link view-all" onClick={onViewAll} aria-label={`View all ${title} videos`}>
                    View all →
                </button>
            </div>
            <p className="section-empty">No videos match your search.</p>
        </div>
    )

    const verticalVideos = videos.filter((v) => v.vertical === true);
    const horziontalVideos = videos.filter((v) => v.vertical === false);

    return (
        <div>
            <div className="header">
                <h2>{title}</h2>
                <button type="button" className="text-link view-all" onClick={onViewAll} aria-label={`View all ${title} videos`}>
                    View all →
                </button>
            </div>

            {verticalVideos.length > 0 && <VideoSlider
                videoList={verticalVideos}
                currentVideoId={currentVideoId}
                setCurrentVideoId={setCurrentVideoId}
            />}

            {horziontalVideos.length > 0 && <VideoSlider
                videoList={horziontalVideos}
                currentVideoId={currentVideoId}
                setCurrentVideoId={setCurrentVideoId}
            />}
        </div>
    );
}

const rootElement = document.getElementById("root");
if (rootElement) {
    // Data router: needed for page transitions
    const router = createBrowserRouter([{ path: "*", element: <Root /> }]);
    createRoot(rootElement).render(<RouterProvider router={router} />);
}
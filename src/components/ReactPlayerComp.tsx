'use client';
import { useCallback, useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import {AnimatePresence, motion, type Variants} from "motion/react";

export default function ReactPlayerComp() {
    const playerRef = useRef<HTMLVideoElement | null>(null);

    const initialState = {
        pip: false,
        playing: false,
        controls: false,
        light: false,
        volume: 1,
        muted: false,
        played: 0,
        loaded: 0,
        duration: 0,
        playbackRate: 1.0,
        loop: false,
        seeking: false,
        loadedSeconds: 0,
        playedSeconds: 0,
    };

    type PlayerState = Omit<typeof initialState, 'src'> & {
        src?: string;
    };

    const [state, setState] = useState<PlayerState>(initialState);
    const [modal, setModal] = useState<boolean>(false);

    const setPlayerRef = useCallback((player: HTMLVideoElement) => {
        if (!player) return;
        playerRef.current = player;
    }, []);

    const handlePlay = () => {
        setState(prevState => ({ ...prevState, playing: true }));
    };
    const handlePause = () => {
        setState(prevState => ({ ...prevState, playing: false }));
        setModal(true);
    };
    const handleEnded = () => {
        setState(prevState => ({ ...prevState, playing: prevState.loop }));
    };
    const handleProgress = () => {
        const player = playerRef.current;
        if (!player || state.seeking || !player.buffered?.length) return;

        setState(prevState => ({
            ...prevState,
            loadedSeconds: player.buffered?.end(player.buffered?.length - 1),
            loaded: player.buffered?.end(player.buffered?.length - 1) / player.duration,
        }));
    };
    const handleDurationChange = () => {
        const player = playerRef.current;
        if (!player) return;
        setState(prevState => ({ ...prevState, duration: player.duration }));
    };
    const handlePlayPause = () => {
        setState(prevState => ({ ...prevState, playing: !prevState.playing }));
    };
    const handleTimeUpdate = () => {
        const player = playerRef.current;
        if (!player || state.seeking) return;

        if (!player.duration) return;

        setState(prevState => ({
            ...prevState,
            playedSeconds: player.currentTime,
            played: player.currentTime / player.duration,
        }));
    };

    const {
        playing,
        played,
        duration,
    } = state;
    const entireTime = parseInt((duration * played).toFixed(0))

    useEffect(() => {
        if(entireTime === 3){
            handlePause()
            setModal(true);
        }
        if(entireTime === 10){
            handlePause()
            setModal(true);
        }
    },[entireTime])

    return (
        <>
            <motion.header className="back" style={{
                padding:"2rem"
            }} variants={backBtn} exit="exit" initial="hidden" animate="visible">
                <a href="/" className="btns">Volver</a>
            </motion.header>
            <div className="videoContainer">

                <ReactPlayer 
                    ref={setPlayerRef}
                    className="player"
                    src={import.meta.env.PUBLIC_VIDEO_URL}
                    playing={playing}
                    onPlay={handlePlay}
                    onPause={handlePause}
                    onEnded={handleEnded}
                    onProgress={handleProgress}
                    onDurationChange={handleDurationChange}
                    onTimeUpdate={handleTimeUpdate}
                    loop
                    autoPlay
                />
            </div>

            <footer className="controls" >
                <motion.button type="button" onClick={handlePlayPause} className="btn" variants={footerAppear} initial="hidden" animate="visible" exit="exit">
                    {playing ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
                            <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>
                        </svg>
                    )}
                </motion.button>

                <motion.progress max={1} value={played} variants={footerAppear} initial="hidden" animate="visible" exit="exit"/>

                <motion.div variants={footerAppear} initial="hidden" animate="visible" exit="exit">
                    <time dateTime={`P${Math.round(duration * played)}S`}>
                        {format(duration * played)}
                    </time>
                </motion.div>
            </footer>

            <AnimatePresence mode="popLayout" propagate>
                {modal ? (
                    <main key="modal" id="modalQuizz">
                        <section className="overlay">
                            <motion.article className="card" variants={entireTime !== 3 ? cardIntroRight : cardIntro} initial="hidden" animate="visible" exit="exit">
                                {entireTime === 3 && (
                                    <header>
                                        <h1>Pregunta 01</h1>
                                        <p>Esta es la pregunta numero 1</p>

                                        <nav>
                                            <a className="btns" href="/">Volver</a>
                                            <button className="btns" onClick={(e) => {
                                                e.preventDefault();
                                                setModal(!modal);
                                                handlePlay();
                                            }}>Avanzar</button>
                                        </nav>
                                    </header>
                                )}
                                {entireTime === 10 && (
                                    <header>
                                        <h1>Pregunta 02</h1>
                                        <p>Esta es la pregunta numero 2</p>

                                        <nav>
                                            <a className="btns" href="#">Volver</a>
                                            <a className="btns" href="/form/result">terminar</a>
                                        </nav>
                                    </header>
                                )}
                                {(!playing && (entireTime !== 3 && entireTime !== 10)) && (
                                    <header>
                                        <h1>Deseas saber más</h1>
                                        <p>Entra y descubre más</p>

                                        <blockquote style={{
                                            fontStyle:"italic",
                                            fontSize:".8em"
                                        }}>El trozo de texto estándar de Lorem Ipsum usado desde el año 1500 es reproducido debajo para aquellos interesados. Las secciones 1.10.32 y 1.10.33 de "de Finibus Bonorum et Malorum" por Cicero son también reproducidas en su forma original exacta, acompañadas por versiones en Inglés de la traducción realizada en 1914 por H. Rackham.</blockquote>

                                        <nav>
                                            <button className="btns" onClick={() => {
                                                setModal(false);
                                                handlePlay();    
                                            }}>Volver</button>
                                            <a className="btns" href="/form/result">ir a más</a>
                                        </nav>
                                    </header>
                                )}
                            </motion.article>
                        </section>
                    </main>

                ) : null}
            </AnimatePresence>
        </>
    )
}

function format(seconds: number) {
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = pad(date.getUTCSeconds());
    if (hh) {
        return `${hh}:${pad(mm)}:${ss}`;
    }
    return `${mm}:${ss}`;
}

function pad(string: string | number) {
    return (`0${string}`).slice(-2);
}

const backBtn: Variants = {
    hidden:{
        x:-200,
    },
    visible:{
        x:0,
        transition:{
            duration:.2
        }
    },
    exit:{
        x:-200,
        opacity:0
    }
}
const footerAppear: Variants = {
    hidden:{
        y:200
    },
    visible:{
        y:0,
        transition:{
            delay:.5,
            ease: "easeOut"
        }
    },
    exit:{
        y:200,
        opacity:0
    }
}
const cardIntro: Variants = {
    hidden:{
        y:1000,
    },
    visible:{
        y:0,
        transition:{
            duration: .3,
            ease: "easeIn"
        }
    },
    exit:{
        y:1000,
        transition:{
            duration:.3,
            ease: "easeInOut"
        }
    }
}
const cardIntroRight: Variants = {
    hidden:{
        x:1000,
    },
    visible:{
        x:0,
        transition:{
            duration: .3,
            ease: "easeIn"
        }
    },
    exit:{
        x:1000,
        transition:{
            duration:.3,
            ease: "easeInOut"
        }
    }
}
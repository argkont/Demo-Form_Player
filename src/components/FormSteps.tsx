'use client';
import {AnimatePresence, motion, type Variants} from "motion/react";
import "../styles/forms.sass";
import { useState } from "react";

export default function FormSteps({query}:{query:string}) {
    const isStepDos = query.includes('stepdos');
    const isStepTres = query.includes('steptres');
    const isStepUno = !isStepDos && !isStepTres;
    return (
        <form className="container" style={{
            flexDirection: "column"
        }}>
            <div style={{
                position: "relative",
                zIndex: 9
            }}>

            <AnimatePresence mode="wait">
                {isStepUno && <StepUno key="step1" />}
                {isStepDos && <StepDos key="step2" />}
                {isStepTres && <StepTres key="step3" />}
            </AnimatePresence>
            </div>
        </form>
    )
}

export const StepUno = () => {
    const [data, setData] = useState<undefined | {
        nombre:string,
        apellido:string
    }>();

    return (
        <motion.div initial="hidden" animate="visible" exit="exit" variants={containerVariants}>
            <section className="stepFormMain">

                <motion.label variants={itemVariantsLeft}>
                    <span>
                        nombre:
                    </span>
                    <input type="text" id="nombre" onChange={(e) => {
                        e.preventDefault();
                        setData(prev => ({
                            ...prev,
                            nombre:e.target.value
                        }))
                    }}/>
                </motion.label>

                <motion.label variants={itemVariantsRight}>
                    <span>
                        apellido:
                    </span>
                    <input type="text" id="apellido" onChange={(e) => {
                        e.preventDefault();
                        setData(prev => ({
                            ...prev,
                            apellido:e.target.value
                        }))
                    }}/>
                </motion.label>
            </section>

            <motion.section className="stepFormFooter" variants={itemVariantsBottom}>
                <a href="/" className="btns">volver</a>
                
                {!data?.nombre || !data?.apellido ? '' : (

                    <a href="/form?stepdos" className="btns" onClick={() => {
                        sessionStorage.setItem('stepUno', JSON.stringify(data));
                    }}>avanzar</a>
                )}              
            </motion.section>
        </motion.div>
    )
}
export const StepDos = () => {
    const [data, setData] = useState<undefined | {
        comuna:string,
        region:string
    }>();
    return (
        <motion.div initial="hidden" animate="visible" exit="exit" variants={containerVariants}>
            <section className="stepFormMain">
                <motion.label variants={itemVariantsLeft}>
                    <span>
                        comuna:
                    </span>
                    <input type="text" id="comuna" onChange={(e) => {
                        e.preventDefault();
                        setData(prev => ({
                            ...prev,
                            comuna:e.target.value
                        }))
                    } }/>
                </motion.label>
                <motion.label variants={itemVariantsRight}>
                    <span>
                        regíon:
                    </span>
                    <input type="text" id="region" onChange={(e) => {
                        e.preventDefault();
                        setData(prev => ({
                            ...prev,
                            region:e.target.value
                        }))
                    } }/>
                </motion.label>
            </section>

            <motion.section className="stepFormFooter" variants={itemVariantsBottom}>
                <a href="/form" className="btns">volver</a>
                {!data?.region || !data?.comuna ? '' : (

                    <a href="/form?steptres" className="btns" onClick={() => {
                        sessionStorage.setItem('stepDos', JSON.stringify(data));
                    }}>avanzar</a>
                )}
            </motion.section>
        </motion.div>
    )
}
export const StepTres = () => {
    const [data, setData] = useState<undefined | {
        pais:string,
        rut:number
    }>();
    return (
        <motion.div initial="hidden" animate="visible" exit="exit" variants={containerVariants}>
            <section className="stepFormMain">
                <motion.label variants={itemVariantsLeft}>
                    <span>
                        país:
                    </span>
                    <input type="text" id="pais" onChange={(e) => {
                        e.preventDefault();
                        setData(prev => ({
                            ...prev,
                            pais:e.target.value
                        }))
                    }}/>
                </motion.label>
                <motion.label variants={itemVariantsRight}>
                    <span>
                        rut:
                    </span>
                    <input type="number" id="rut" onChange={(e) => {
                        e.preventDefault();
                        setData(prev => ({
                            ...prev,
                            rut:parseInt(e.target.value)
                        }))
                    }}/>
                    <span><small>Sólo números</small></span>
                </motion.label>
            </section>

            <motion.section className="stepFormFooter" variants={itemVariantsBottom}>
                <a href="/form?stepdos" className="btns">volver</a>
                
                {!data?.pais || !data?.rut ? '' : (

                    <a href="/form/result" className="btns" onClick={() => {
                        sessionStorage.setItem('stepTres', JSON.stringify(data));
                    }}>terminar</a>
                )}
            </motion.section>
        </motion.div>
    )
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1, 
        }
    },
    exit: {
        opacity: 0,
        transition: {
            staggerChildren: 0.05,
            staggerDirection: -1,
            duration:.4
        }
    }
};

const itemVariantsLeft: Variants = {
    hidden: { x:-100, opacity: 0 },
    visible: { 
        x: 0, 
        opacity: 1,
        transition: { type: "spring", stiffness: 300, damping: 24 }
    },
    exit: { 
        x:-100, 
        opacity: 0,
        transition:{
            duration:.5
        } 
    }
};
const itemVariantsRight: Variants = {
    hidden: { x:100, opacity: 0 },
    visible: { 
        x: 0, 
        opacity: 1,
        transition: { type: "spring", stiffness: 300, damping: 24 }
    },
    exit: { 
        x:100, 
        opacity: 0,
        transition:{
            duration:.5
        } 
    }
};
const itemVariantsBottom: Variants = {
    hidden: { y:100, opacity: 0 },
    visible: { 
        y: 0, 
        opacity: 1,
        transition: { type: "spring", stiffness: 300, damping: 24 }
    },
    exit: { 
        y:100, 
        opacity: 0,
        transition:{
            duration:.5
        } 
    }
};
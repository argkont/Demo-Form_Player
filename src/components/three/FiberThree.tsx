'use client'
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import { useRef } from "react";
import { GLTFLoader } from "three/examples/jsm/Addons.js";


const Model = () => {
    const group = useRef(null);
    const {scene} = useLoader(GLTFLoader,import.meta.env.PUBLIC_MODEL_3D);

    return (
        <group ref={group}>
            <primitive object={scene} scale={.2}/>
        </group>
    )
}

const RotateLoop = (props:any) => {
    const meshRef = useRef(null);
    useFrame((state, delta) => {
        if( meshRef.current){
            meshRef.current.rotation.x += delta * 0;
            meshRef.current.rotation.y += delta * 1;
        }
    })

    return (
        <mesh {...props} ref={meshRef}>
            <Model/>
            <OrbitControls/>
            <Environment preset="park" background/>
        </mesh>
    )
}
export default function ReactFiber({children}:{children?:React.ReactNode}) {
    return (
        <div className="containerModel">
            <Canvas camera={{
                position:[0,1,5]
            }}>
                <ambientLight intensity={0.5}/>
                <pointLight position={[0, 1, 5]} />
                <directionalLight castShadow intensity={0.5}  position={[0,-2.5,5]} shadow-mapSize={[3000,1024]}>
                    <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10]} />
                </directionalLight>
                <RotateLoop position={[3,1,-2]}/>
                <Html as="section" wrapperClass="innerModel">
                    {children}
                </Html>
            </Canvas>
        </div>
    )
}
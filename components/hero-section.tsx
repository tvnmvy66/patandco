"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  ContactShadows,
} from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";

import { CONTAINER } from "@/components/brand";
import { Button } from "@/components/ui/button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* -------------------------------------------------------------------------- */
/*  WebGL Error Boundary                                                      */
/* -------------------------------------------------------------------------- */

class CanvasBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/* -------------------------------------------------------------------------- */
/*  3D Scene: Three Orbiting Nodes ("One team, start to finish")              */
/* -------------------------------------------------------------------------- */

function AgencySculpture({
  scrollProgress,
}: {
  scrollProgress: React.MutableRefObject<number>;
}) {
  const { viewport, size } = useThree();
  const stageRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);
  const sphere1Ref = useRef<THREE.Mesh>(null);
  const sphere2Ref = useRef<THREE.Mesh>(null);
  const sphere3Ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Full-screen canvas, while positioning the 3D sculpture on the right on desktop
  const xOffset = size.width >= 1024 ? viewport.width * 0.19 : 0;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgress.current;

    if (groupRef.current) {
      const targetRotY = t * 0.22 + scroll * Math.PI * 1.4;
      const targetRotX = Math.sin(t * 0.28) * 0.14 + scroll * 0.55;

      const pointerX = (state.pointer.x * Math.PI) / 10;
      const pointerY = (state.pointer.y * Math.PI) / 10;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY + pointerX,
        delta * 4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX - pointerY,
        delta * 4
      );

      const scale = 1 + scroll * 0.2;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, scale, delta * 5)
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.12 + scroll * 0.8;
    }

    const spread = 1.16 + scroll * 0.52;
    if (sphere1Ref.current && sphere2Ref.current && sphere3Ref.current) {
      sphere1Ref.current.position.set(
        Math.sin(t * 0.8) * 0.14,
        spread * 0.86 + Math.cos(t * 0.8) * 0.1,
        Math.cos(t * 0.6) * 0.2
      );
      sphere2Ref.current.position.set(
        -spread * 0.82 + Math.cos(t * 0.7) * 0.12,
        -spread * 0.54,
        Math.sin(t * 0.7) * 0.24
      );
      sphere3Ref.current.position.set(
        spread * 0.82 + Math.sin(t * 0.9) * 0.12,
        -spread * 0.54,
        -Math.cos(t * 0.8) * 0.24
      );
    }
  });

  return (
    <group ref={stageRef} position={[xOffset, 0, 0]}>
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.36}>
        <group ref={groupRef}>
          {/* Node 1: Signature PAT & Co. Warm Amber */}
          <mesh ref={sphere1Ref} castShadow receiveShadow>
            <sphereGeometry args={[0.72, 64, 64]} />
            <meshPhysicalMaterial
              color="#f0983e"
              roughness={0.18}
              metalness={0.16}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </mesh>

          {/* Node 2: Signature Deep Espresso */}
          <mesh ref={sphere2Ref} castShadow receiveShadow>
            <sphereGeometry args={[0.68, 64, 64]} />
            <meshPhysicalMaterial
              color="#1d1a16"
              roughness={0.24}
              metalness={0.68}
              clearcoat={0.85}
            />
          </mesh>

          {/* Node 3: Frosted Architectural Glass */}
          <mesh ref={sphere3Ref} castShadow receiveShadow>
            <sphereGeometry args={[0.7, 64, 64]} />
            <MeshTransmissionMaterial
              backside
              samples={4}
              thickness={1.1}
              chromaticAberration={0.04}
              anisotropy={0.2}
              distortion={0.14}
              distortionScale={0.2}
              temporalDistortion={0.1}
              ior={1.45}
              color="#fff7ed"
              roughness={0.12}
            />
          </mesh>

          {/* Precision Orbital Rings */}
          <mesh ref={ringRef} rotation={[Math.PI / 2.35, 0.2, 0]}>
            <torusGeometry args={[1.68, 0.012, 16, 120]} />
            <meshStandardMaterial
              color="#1d1a16"
              transparent
              opacity={0.22}
              roughness={0.35}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 3.2, -0.35, 0.2]}>
            <torusGeometry args={[2.02, 0.008, 12, 120]} />
            <meshStandardMaterial
              color="#f0983e"
              transparent
              opacity={0.28}
              roughness={0.3}
            />
          </mesh>
        </group>
      </Float>

      <ContactShadows
        position={[0, -2.25, 0]}
        opacity={0.24}
        scale={10}
        blur={2.5}
        far={4}
        color="#1d1a16"
      />
    </group>
  );
}

function SculptureFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center lg:justify-end lg:pr-[12%]">
      <div className="relative size-64 sm:size-80">
        <div className="absolute left-1/2 top-4 size-24 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#f6b873] to-[#e07d1f] shadow-xl" />
        <div className="absolute bottom-8 left-6 size-24 rounded-full bg-gradient-to-br from-[#342f29] to-[#1d1a16] shadow-xl" />
        <div className="absolute bottom-8 right-6 size-24 rounded-full border border-[#1d1a16]/15 bg-white/75 shadow-lg backdrop-blur-md" />
        <div className="absolute inset-4 rounded-full border border-[#1d1a16]/10" />
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

function HeroCanvas({
  scrollProgress,
}: {
  scrollProgress: React.MutableRefObject<number>;
}) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return <SculptureFallback />;
  }

  return (
    <CanvasBoundary fallback={<SculptureFallback />}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.5], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        className="pointer-events-auto"
      >
        <ambientLight intensity={0.78} />
        <directionalLight position={[5, 8, 5]} intensity={1.85} color="#fff6eb" />
        <pointLight position={[-5, -4, -3]} intensity={1.25} color="#f0983e" />

        <Environment resolution={256}>
          <Lightformer
            form="circle"
            intensity={2.5}
            color="#fff5e6"
            scale={5}
            position={[3, 4, 4]}
          />
          <Lightformer
            form="rect"
            intensity={2}
            color="#f0983e"
            scale={[6, 2, 1]}
            position={[-4, 1, 2]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#ffffff"
            scale={8}
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        <AgencySculpture scrollProgress={scrollProgress} />
      </Canvas>
    </CanvasBoundary>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero Section Component                                                    */
/* -------------------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textWrapperRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      gsap.to(textWrapperRef.current, {
        y: -56,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "45% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative h-[145vh] w-full bg-[#faf8f5] font-sans text-[#1d1a16]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 flex min-h-screen w-full items-center overflow-hidden pt-[72px] lg:pt-[88px]">
        {/* Ambient Studio Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-[10%] h-[520px] w-[520px] rounded-full bg-[#f0983e]/16 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-10%] left-[-5%] h-[420px] w-[420px] rounded-full bg-[#1d1a16]/[0.05] blur-[110px]"
        />

        {/* Full-Screen Interactive 3D Canvas Layer with subtle mobile blur */}
        <div className="absolute inset-0 z-0 opacity-75 blur-[1.5px] sm:opacity-85 lg:opacity-100 lg:blur-none">
          <HeroCanvas scrollProgress={scrollProgress} />
        </div>

        {/* Light readability scrim so orbs remain visible on mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#faf8f5]/55 via-[#faf8f5]/45 to-[#faf8f5]/60 lg:w-[56%] lg:bg-gradient-to-r lg:from-[#faf8f5]/95 lg:via-[#faf8f5]/80 lg:to-transparent"
        />

        {/* Foreground Content Container */}
        <div className={`${CONTAINER} pointer-events-none relative z-10 py-10`}>
          <div
            ref={textWrapperRef}
            className="pointer-events-auto max-w-2xl lg:max-w-[740px]"
          >
            {/* Eyebrow Pill */}
            <motion.div
              custom={0.05}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1d1a16]/12 bg-white/85 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1d1a16]/80 shadow-xs backdrop-blur-md"
            >
              <Sparkles className="size-3.5 text-[#f0983e]" aria-hidden="true" />
              <span>Bespoke Web Studio · Design, Build &amp; Care</span>
            </motion.div>

            {/* Main Headline — single-line "Your first impression," */}
            <motion.h1
              custom={0.14}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-[31px] font-light leading-[1.04] tracking-[-0.035em] text-[#1d1a16] sm:text-[48px] lg:text-[58px] xl:text-[66px]"
            >
              <span className="block whitespace-nowrap text-[#1d1a16]/85">
                Your first impression,
              </span>
              <span className="mt-1 inline-block text-[44px] font-semibold tracking-[-0.04em] text-[#1d1a16] sm:text-[64px] lg:text-[74px] xl:text-[82px]">
                PERFECTED
                <span aria-hidden="true" className="text-[#f0983e]">
                  .
                </span>
              </span>
            </motion.h1>

            {/* Subheadline — authentic, raw, and classy */}
            <motion.p
              custom={0.24}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#1d1a16]/75 sm:text-[18px]"
            >
              Most websites say everything and mean nothing. We design and
              build bespoke sites from scratch—quietly confident, unmistakably
              yours, and looked after long after launch.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              custom={0.34}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9"
            >
              <Button
                asChild
                className="h-12 rounded-full bg-[#1d1a16] px-7 text-[15px] font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#2c2721] focus-visible:ring-[#f0983e]"
              >
                <Link href="/contact">
                  Start Your Build
                  <ArrowUpRight className="ml-1.5 size-4 text-[#f0983e]" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-[#1d1a16]/15 bg-white/80 px-7 text-[15px] font-medium text-[#1d1a16] backdrop-blur-md hover:bg-white focus-visible:ring-[#f0983e]"
              >
                <Link href="#offer">
                  What We Offer
                  <ArrowDownRight className="ml-1.5 size-4 text-[#1d1a16]/60" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Interactive Hint */}
        <div className="pointer-events-none absolute bottom-6 right-6 z-10 hidden items-center gap-2 rounded-full border border-[#1d1a16]/10 bg-white/75 px-3.5 py-1.5 font-mono text-[11px] text-[#1d1a16]/65 backdrop-blur-md lg:flex">
          <span className="inline-block size-1.5 animate-pulse rounded-full bg-[#f0983e]" />
          <span>Interactive 3D · Move cursor or scroll</span>
        </div>
      </div>
    </section>
  );
}
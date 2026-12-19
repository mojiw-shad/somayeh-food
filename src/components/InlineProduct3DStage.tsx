import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Expand, RotateCw } from 'lucide-react';
import { Lang } from '../data/i18n';
import { getProductText, PAGES_I18N } from '../data/locales';
import { ProductItem, formatWeight } from '../data/products';
import { buildRealProduct3D, BuiltRealProduct } from '../three/realProduct3D';

export type CulinaryStageTheme = 'auto' | 'porcelain' | 'walnut' | 'citrus' | 'ruby' | 'botanical' | 'dark' | 'blush';

interface InlineProduct3DStageProps {
  product: ProductItem;
  lang: Lang;
  onInspect?: (product: ProductItem) => void;
  showInspectButton?: boolean;
  heightClass?: string;
  theme?: CulinaryStageTheme;
  scrollReactive?: boolean;
  badge?: string;
  roundedClass?: string;
  className?: string;
}

export const InlineProduct3DStage: React.FC<InlineProduct3DStageProps> = ({
  product,
  lang,
  onInspect,
  showInspectButton = true,
  heightClass = 'h-[400px] sm:h-[460px]',
  theme = 'porcelain',
  scrollReactive = true,
  badge,
  roundedClass = 'rounded-[36px]',
  className = '',
}) => {
  const ui = PAGES_I18N[lang];
  const prodText = getProductText(product, lang);
  const isDark = theme === 'dark';

  const hostRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const glanceTargetRef = useRef<number | null>(null);
  const glanceStepRef = useRef(0);

  const triggerFrontGlance = () => {
    const seq = [0.34, -0.34, 0];
    glanceTargetRef.current = seq[glanceStepRef.current % seq.length];
    glanceStepRef.current += 1;
  };

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      setModelReady(false);
      return;
    }

    const wrap = canvasWrapRef.current;
    if (!wrap) return;

    let cancelled = false;
    setModelReady(false);

    const width = Math.max(wrap.clientWidth, 280);
    const height = Math.max(wrap.clientHeight, 260);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 40);
    camera.position.set(0, 0.04, 6.85);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    // NeutralToneMapping preserves 100% accurate brand red (#E02020), deep emerald, and dark ruby without washout
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    wrap.appendChild(renderer.domElement);

    // Calibrated 1.0x Color-Accurate Studio Lighting (zero overexposure, vivid natural contrast, crisp 3D depth)
    const ambientFill = new THREE.HemisphereLight(0xffffff, 0xe8dfd2, isDark ? 1.85 : 2.05);
    scene.add(ambientFill);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(2.8, 3.6, 5.2);
    scene.add(keyLight);

    const leftRim = new THREE.DirectionalLight(0xfff6e8, 0.65);
    leftRim.position.set(-4.0, 2.0, 2.6);
    scene.add(leftRim);

    const holder = new THREE.Group();
    scene.add(holder);

    const MAX_YAW = 0.44;
    const MAX_PITCH = 0.07;

    let currentBuilt: BuiltRealProduct | null = null;
    let manualYaw = 0;
    let manualPitch = 0;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragDistance = 0;
    let idlePhase = 0;
    let scrollYaw = 0;
    let scrollPitch = 0;
    let scrollScale = 1;

    const logoImg = new Image();
    logoImg.crossOrigin = 'anonymous';
    logoImg.src = './assets/somayeh/logo_en.webp';

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const buildNow = async () => {
      try {
        const built = await buildRealProduct3D(
          product,
          maxAnisotropy,
          logoImg.complete && logoImg.naturalWidth > 0 ? logoImg : null
        );
        if (cancelled) {
          built.dispose();
          return;
        }
        currentBuilt = built;
        built.root.scale.setScalar(0.98);
        holder.add(built.root);
        holder.rotation.y = manualYaw;
        holder.rotation.x = manualPitch;
        renderer.render(scene, camera);
        setModelReady(true);
      } catch {
        // Fallback image stays visible if texture decode fails
      }
    };

    if (logoImg.complete) {
      buildNow();
    } else {
      logoImg.onload = buildNow;
      logoImg.onerror = buildNow;
    }

    const dom = renderer.domElement;
    dom.style.touchAction = 'pan-y';

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      glanceTargetRef.current = null;
      setIsDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
      dragDistance = 0;
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragDistance += Math.abs(dx) + Math.abs(dy);
      velX = dx * 0.008;
      manualYaw = THREE.MathUtils.clamp(manualYaw + velX, -MAX_YAW, MAX_YAW);
      manualPitch = THREE.MathUtils.clamp(manualPitch + dy * 0.0022, -MAX_PITCH, MAX_PITCH);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }
      if (dragDistance <= 5) {
        triggerFrontGlance();
      }
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!wrap) return;
      const w = Math.max(wrap.clientWidth, 280);
      const h = Math.max(wrap.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(wrap);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (cancelled) return;
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!dragging) {
        if (glanceTargetRef.current !== null) {
          const diff = glanceTargetRef.current - manualYaw;
          manualYaw += diff * Math.min(dt * 6.5, 1);
          velX = 0;
          if (Math.abs(diff) < 0.004) {
            manualYaw = glanceTargetRef.current;
            glanceTargetRef.current = null;
          }
        } else {
          manualYaw = THREE.MathUtils.clamp(manualYaw + velX, -MAX_YAW, MAX_YAW);
          velX *= Math.pow(0.05, dt);
          idlePhase += dt * 0.85;
        }
        manualPitch *= Math.pow(0.08, dt);
      }

      if (scrollReactive && hostRef.current) {
        const rect = hostRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = THREE.MathUtils.clamp((vh - rect.top) / (vh + rect.height), 0, 1);
        const targetScrollYaw = (progress - 0.5) * 0.34;
        const targetScrollPitch = (0.5 - progress) * 0.045;
        const targetScale = 0.98 + Math.sin(progress * Math.PI) * 0.06;

        scrollYaw += (targetScrollYaw - scrollYaw) * Math.min(dt * 7, 1);
        scrollPitch += (targetScrollPitch - scrollPitch) * Math.min(dt * 7, 1);
        scrollScale += (targetScale - scrollScale) * Math.min(dt * 7, 1);
      }

      const idleSway = Math.sin(idlePhase) * 0.12;
      const boundedYaw = THREE.MathUtils.clamp(manualYaw + scrollYaw + idleSway, -MAX_YAW, MAX_YAW);
      const boundedPitch = THREE.MathUtils.clamp(manualPitch + scrollPitch, -MAX_PITCH, MAX_PITCH);
      const liftY = Math.sin(idlePhase * 1.15) * 0.022;

      holder.rotation.y = boundedYaw;
      holder.rotation.x = boundedPitch;
      holder.position.y = liftY;
      holder.scale.setScalar(scrollScale);

      if (currentBuilt) {
        currentBuilt.shadowPlane.position.y = -2.75 * 0.5 - 0.035 - liftY * 0.8;
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (currentBuilt) {
        holder.remove(currentBuilt.root);
        currentBuilt.dispose();
      }
      renderer.dispose();
      if (dom.parentNode === wrap) {
        wrap.removeChild(dom);
      }
    };
  }, [inView, product, isDark, scrollReactive]);

  // Pure, clean, high-contrast studio surfaces (no green or pink color casts)
  const themeBg = isDark
    ? 'bg-gradient-to-b from-[#292119] to-[#1A1510] border border-[#B49559]/30 text-white shadow-[0_28px_64px_-24px_rgba(30,25,20,0.48)]'
    : 'bg-gradient-to-b from-[#FFFFFF] via-[#FDFBF7] to-[#F5EFE6] border border-[#B49559]/22 text-[#1E1914] shadow-[0_24px_54px_-26px_rgba(30,25,20,0.12)]';

  const pillSurface = isDark
    ? 'bg-white/10 text-white border-white/15 hover:bg-white/18'
    : 'bg-white/90 text-[#1E1914] border-[#887050]/22 hover:bg-white';

  return (
    <div
      ref={hostRef}
      className={`relative w-full overflow-hidden select-none transition-all duration-300 ${roundedClass} ${heightClass} ${themeBg} ${className}`}
    >
      {/* Subtle neutral warm studio spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 45%, rgba(180,149,89,0.16) 0%, rgba(224,32,32,0.08) 44%, transparent 72%)'
            : 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.9) 0%, rgba(180,149,89,0.08) 52%, transparent 76%)',
        }}
      />

      {/* Top corner curved pills */}
      <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
            isDark
              ? 'border-[#B49559]/35 bg-[#1E1914]/75 text-[#E9E1D3]'
              : 'border-[#887050]/22 bg-white/92 text-[#5F4D35] shadow-2xs'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
          <span className="line-clamp-1">{badge ?? formatWeight(product.weight, lang)}</span>
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerFrontGlance();
          }}
          className={`pointer-events-auto inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition cursor-pointer ${pillSurface}`}
          aria-label={ui.rotateView}
          title={ui.rotateView}
        >
          <RotateCw className="h-3.5 w-3.5 text-[#E02020]" />
        </button>
      </div>

      {/* High-res PNG fallback while WebGL builds */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-10 transition-opacity duration-300 ${
          modelReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <img
          src={product.image}
          alt={prodText.name}
          className="h-full max-h-[76%] w-auto object-contain drop-shadow-[0_20px_32px_rgba(30,25,20,0.18)]"
        />
      </div>

      {/* Interactive WebGL Product Canvas */}
      <div
        ref={canvasWrapRef}
        className={`relative z-10 h-full w-full transition-opacity duration-300 ${
          modelReady ? 'opacity-100' : 'opacity-0'
        } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        aria-label={prodText.name}
      />

      {/* Bottom clean product CTA */}
      {onInspect && showInspectButton && (
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-center justify-end">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#E02020] px-4 py-1.5 text-[11px] font-semibold text-white shadow-md transition hover:bg-[#B81818] cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>{ui.detailsBtn}</span>
          </button>
        </div>
      )}
    </div>
  );
};

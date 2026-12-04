import { useCallback, useEffect, useRef, useState } from 'react';

export interface ArCameraController {
  isArActive: boolean;
  isStarting: boolean;
  arError: string | null;
  facingMode: 'environment' | 'user';
  arScale: number;
  webXrSupported: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  startAr: (preferredFacing?: 'environment' | 'user') => Promise<void>;
  stopAr: () => void;
  flipCamera: () => Promise<void>;
  adjustScale: (delta: number) => void;
  resetScale: () => void;
}

export function useArCamera(): ArCameraController {
  const [isArActive, setIsArActive] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [arError, setArError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [arScale, setArScale] = useState<number>(1);
  const [webXrSupported, setWebXrSupported] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Detect optional WebXR immersive-ar capability (Android ARCore / WebXR devices)
  useEffect(() => {
    let mounted = true;
    const nav = navigator as Navigator & {
      xr?: { isSessionSupported?: (mode: string) => Promise<boolean> };
    };
    if (nav.xr?.isSessionSupported) {
      nav.xr
        .isSessionSupported('immersive-ar')
        .then((ok) => {
          if (mounted) setWebXrSupported(Boolean(ok));
        })
        .catch(() => {
          if (mounted) setWebXrSupported(false);
        });
    }
    return () => {
      mounted = false;
    };
  }, []);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const attachStream = useCallback((stream: MediaStream) => {
    streamRef.current = stream;
    const video = videoRef.current;
    if (video) {
      video.srcObject = stream;
      video.play().catch(() => {
        // Autoplay policy handled by muted + playsInline attributes
      });
    }
  }, []);

  // Re-attach stream if video element mounts right after isArActive flips true
  useEffect(() => {
    if (isArActive && streamRef.current && videoRef.current) {
      if (videoRef.current.srcObject !== streamRef.current) {
        videoRef.current.srcObject = streamRef.current;
        videoRef.current.play().catch(() => {});
      }
    }
  }, [isArActive]);

  const startAr = useCallback(
    async (preferredFacing?: 'environment' | 'user') => {
      const targetFacing = preferredFacing ?? facingMode;
      setArError(null);
      setIsStarting(true);
      stopStream();

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setIsStarting(false);
        setArError(
          'Pelayar atau peranti ini tidak menyokong akses kamera untuk Mod AR.'
        );
        setIsArActive(true);
        return;
      }

      try {
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: targetFacing },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false,
          });
        } catch {
          // Fallback to any available camera (e.g. desktop webcam)
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });
        }

        setFacingMode(targetFacing);
        setIsArActive(true);
        setIsStarting(false);
        // Attach immediately if video exists, and useEffect also ensures attachment on mount
        attachStream(stream);
      } catch (err) {
        setIsStarting(false);
        const msg =
          err instanceof DOMException && err.name === 'NotAllowedError'
            ? 'Kebenaran kamera ditolak. Sila benarkan akses kamera pada pelayar untuk menggunakan Mod AR.'
            : 'Kamera tidak dapat diakses. Pastikan tiada aplikasi lain sedang menggunakan kamera.';
        setArError(msg);
        setIsArActive(true);
      }
    },
    [attachStream, facingMode, stopStream]
  );

  const stopAr = useCallback(() => {
    stopStream();
    setIsArActive(false);
    setArError(null);
    setIsStarting(false);
    setArScale(1);
  }, [stopStream]);

  const flipCamera = useCallback(async () => {
    const next = facingMode === 'environment' ? 'user' : 'environment';
    await startAr(next);
  }, [facingMode, startAr]);

  const adjustScale = useCallback((delta: number) => {
    setArScale((prev) => Math.max(0.55, Math.min(1.85, Number((prev + delta).toFixed(2)))));
  }, []);

  const resetScale = useCallback(() => {
    setArScale(1);
  }, []);

  // Stop camera cleanly on unmount or Escape key
  useEffect(() => {
    if (!isArActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') stopAr();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isArActive, stopAr]);

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, [stopStream]);

  return {
    isArActive,
    isStarting,
    arError,
    facingMode,
    arScale,
    webXrSupported,
    videoRef,
    startAr,
    stopAr,
    flipCamera,
    adjustScale,
    resetScale,
  };
}

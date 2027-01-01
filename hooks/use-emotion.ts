"use client";

import { useState, useEffect, useRef } from "react";
import type { RefObject } from "react";
import type {
  FaceExpressions,
  nets,
  detectSingleFace,
  TinyFaceDetectorOptions,
} from "@vladmandic/face-api";

interface FaceApiModule {
  nets: typeof nets;
  detectSingleFace: typeof detectSingleFace;
  TinyFaceDetectorOptions: typeof TinyFaceDetectorOptions;
}

const EMOTIONS: ReadonlyArray<Exclude<Emotion, null>> = [
  "happy",
  "sad",
  "angry",
  "fearful",
  "disgusted",
  "surprised",
  "neutral",
];

function getDominantEmotion(expressions: FaceExpressions): Emotion {
  let best: Exclude<Emotion, null> = "neutral";
  let bestScore = -1;
  for (const emotion of EMOTIONS) {
    const score = expressions[emotion];
    if (score > bestScore) {
      bestScore = score;
      best = emotion;
    }
  }
  return best;
}

export type Emotion =
  | "happy"
  | "sad"
  | "angry"
  | "fearful"
  | "disgusted"
  | "surprised"
  | "neutral"
  | null;

export function useEmotion(
  isEnabled: boolean,
  onError?: (err: string) => void,
  externalVideoRef?: RefObject<HTMLVideoElement | null>,
) {
  const [dominantEmotion, setDominantEmotion] = useState<Emotion>(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const createdVideoRef = useRef(false);
  const intervalRef = useRef<number | null>(null);
  const faceApiRef = useRef<FaceApiModule | null>(null);
  const prevEnabledRef = useRef(isEnabled);

  useEffect(() => {
    const wasEnabled = prevEnabledRef.current;
    prevEnabledRef.current = isEnabled;
    if (isEnabled && !wasEnabled) {
      setError(null);
    }
  }, [isEnabled]);

  useEffect(() => {
    let isMounted = true;

    const loadModels = async () => {
      try {
        setIsLoadingModels(true);
        const faceApi = faceApiRef.current ?? (await import("@vladmandic/face-api"));
        faceApiRef.current = faceApi;
        await faceApi.nets.tinyFaceDetector.loadFromUri("/models");
        await faceApi.nets.faceExpressionNet.loadFromUri("/models");
        if (isMounted) {
          setIsModelLoaded(true);
        }
      } catch (error_) {
        console.error("Failed to load face-api models", error_);
        if (isMounted) {
          const msg = "Could not load Mood Sync models. Check connection and try again.";
          setError(msg);
          onError?.(msg);
        }
      } finally {
        if (isMounted) {
          setIsLoadingModels(false);
        }
      }
    };

    if (isEnabled && !isModelLoaded && !error) {
      void loadModels();
    }

    return () => {
      isMounted = false;
    };
  }, [isEnabled, isModelLoaded, error, onError]);

  useEffect(() => {
    if (!isEnabled || !isModelLoaded) {
      return;
    }

    let activeStream: MediaStream | null = null;
    let cancelled = false;
    let isDetecting = false;

    const startVideo = async () => {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("Webcam requires HTTPS or localhost");
        }
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (cancelled) {
          mediaStream.getTracks().forEach((track) => track.stop());
          return;
        }
        activeStream = mediaStream;
        setStream(mediaStream);

        const targetVideo = externalVideoRef?.current ?? null;
        if (targetVideo) {
          videoRef.current = targetVideo;
          createdVideoRef.current = false;
        } else if (!videoRef.current) {
          const video = document.createElement("video");
          video.style.display = "none";
          video.muted = true;
          video.playsInline = true;
          videoRef.current = video;
          createdVideoRef.current = true;
          document.body.append(video);
        }

        if (videoRef.current.srcObject !== mediaStream) {
          videoRef.current.srcObject = mediaStream;
        }
        await videoRef.current.play();
        if (cancelled) {
          return;
        }

        intervalRef.current = window.setInterval(() => {
          if (isDetecting || cancelled || !videoRef.current || videoRef.current.readyState !== 4) {
            return;
          }
          isDetecting = true;
          void (async () => {
            try {
              const video = videoRef.current;
              const faceApi = faceApiRef.current;
              if (!video || !faceApi || cancelled) {
                return;
              }
              const detections = await faceApi
                .detectSingleFace(video, new faceApi.TinyFaceDetectorOptions())
                .withFaceExpressions();

              if (cancelled) {
                return;
              }
              if (detections && detections.expressions) {
                setDominantEmotion(getDominantEmotion(detections.expressions));
              } else {
                setDominantEmotion(null);
              }
            } catch (error_) {
              console.error("Failed to detect emotion", error_);
            } finally {
              isDetecting = false;
            }
          })();
        }, 2000);
      } catch (error_) {
        if (cancelled) {
          return;
        }
        const msg = error_ instanceof Error ? error_.message : "Webcam access denied";
        console.error("Error accessing webcam", error_);
        setError(msg);
        onError?.(msg);
      }
    };

    void startVideo();

    return () => {
      cancelled = true;
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
      setStream(null);
      setDominantEmotion(null);

      if (videoRef.current) {
        videoRef.current.srcObject = null;
        if (createdVideoRef.current && videoRef.current.parentNode) {
          videoRef.current.parentNode.removeChild(videoRef.current);
        }
        videoRef.current = null;
        createdVideoRef.current = false;
      }
    };
  }, [isEnabled, isModelLoaded, onError, externalVideoRef]);

  return { dominantEmotion, error, isLoadingModels, stream };
}

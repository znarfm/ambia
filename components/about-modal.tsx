"use client";

import React from "react";
import { X, ExternalLink, Info, BookOpen, MonitorPlay } from "lucide-react";
import { useModal } from "@/hooks/use-modal";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  const { dialogRef, isAnimate, handleClose } = useModal({ isOpen, onClose });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="about-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className={`m-0 h-dvh max-h-none w-full max-w-none flex-col justify-end overflow-x-hidden overflow-y-auto bg-transparent p-0 backdrop:bg-black/60 backdrop:backdrop-blur-md backdrop:transition-opacity backdrop:duration-300 open:flex sm:items-center sm:justify-center sm:p-6 ${
        isAnimate ? "backdrop:opacity-100" : "backdrop:opacity-0"
      }`}
    >
      <div
        className={`relative mx-auto max-h-[90dvh] w-[92%] max-w-lg overflow-y-auto rounded-t-[2.5rem] border-t border-outline-variant/20 bg-surface-container-high p-8 text-on-surface shadow-2xl backdrop-blur-3xl transition-all duration-300 ease-out sm:my-auto sm:rounded-3xl sm:border sm:p-10 ${
          isAnimate
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-full opacity-0 sm:translate-y-8 sm:scale-95"
        }`}
      >
        <div className="mx-auto mb-8 h-1.5 w-12 rounded-full bg-on-surface/15 sm:hidden" />

        <button
          type="button"
          onClick={handleClose}
          className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all hover:bg-on-surface/5 hover:text-on-surface active:scale-90"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                className="shrink-0 rounded-xl bg-primary/10 p-2.5"
                style={{ color: "var(--dynamic-primary)" }}
              >
                <Info className="h-6 w-6 shrink-0" />
              </div>
              <h2 id="about-modal-title" className="text-3xl font-bold tracking-tight">
                About Ambia
              </h2>
            </div>
            <p className="text-lg leading-relaxed font-light text-on-surface-variant">
              A simple, calming sound space designed to help you focus, relax, and breathe easier.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-[0.2em] text-on-surface-variant uppercase">
              Science & Research
            </h3>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Research shows that red (<span className="font-bold text-primary">Brown</span>ian) and{" "}
              <span className="font-bold" style={{ color: "var(--noise-pink-text)" }}>
                pink
              </span>{" "}
              noise can enhance productivity, executive function, and working memory. While{" "}
              <span className="font-bold">white</span> noise may improve focus for individuals with
              ADHD, scientific evidence regarding its effectiveness for sleep remains inconsistent
              across different populations. Ambia offers a customizable utility to mask distractions
              and stabilize your acoustic environment.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://youtu.be/-rUBgPiQngg?t=335"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-2 rounded-full border border-on-surface/5 bg-on-surface/5 px-4 py-3 text-left text-xs font-medium transition-all hover:bg-on-surface/10"
              >
                <MonitorPlay className="h-3.5 w-3.5 shrink-0" />
                <span className="flex-grow">Types of Noise and Their Names</span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
              </a>
              <a
                href="https://acoustics.asn.au/conference_proceedings/AAS2024/papers/p76.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-2 rounded-full border border-on-surface/5 bg-on-surface/5 px-4 py-3 text-left text-xs font-medium transition-all hover:bg-on-surface/10"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span className="flex-grow">
                  The effect of white noise and “coloured” noise on cognition and sleep
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
              </a>
              <a
                href="https://journals.lww.com/nohe/fulltext/2020/22040/spectral_content__colour__of_noise_exposure.3.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-2 rounded-full border border-on-surface/5 bg-on-surface/5 px-4 py-3 text-left text-xs font-medium transition-all hover:bg-on-surface/10"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span className="flex-grow">
                  Spectral Content (color) of Noise Exposure Affects Work Efficiency
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p
            className="text-xs font-bold tracking-[0.3em] uppercase transition-all duration-500"
            style={{
              color: "var(--dynamic-primary)",
              opacity: 0.9,
              textShadow: "0 0 12px var(--dynamic-glow)",
            }}
          >
            <a
              href="https://github.com/znarfm"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-100"
            >
              znarfm
            </a>{" "}
            /{" "}
            <a
              href="https://github.com/znarfm/ambia"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-100"
            >
              ambia
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
};

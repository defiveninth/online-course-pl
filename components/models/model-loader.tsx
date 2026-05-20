"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

function LoadingFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-sm text-muted-foreground">3D модель жүктелуде...</p>
    </div>
  );
}

const Cell3D = dynamic(
  () => import("./cell-3d").then((mod) => ({ default: mod.Cell3D })),
  { ssr: false, loading: LoadingFallback }
);

const Heart3D = dynamic(
  () => import("./heart-3d").then((mod) => ({ default: mod.Heart3D })),
  { ssr: false, loading: LoadingFallback }
);

const Photosynthesis3D = dynamic(
  () =>
    import("./photosynthesis-3d").then((mod) => ({
      default: mod.Photosynthesis3D,
    })),
  { ssr: false, loading: LoadingFallback }
);

const Dna3D = dynamic(
  () => import("./dna-3d").then((mod) => ({ default: mod.Dna3D })),
  { ssr: false, loading: LoadingFallback }
);

interface ModelLoaderProps {
  topicId: string;
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}

export function ModelLoader({
  topicId,
  activeStep,
  onAnnotationClick,
}: ModelLoaderProps) {
  switch (topicId) {
    case "cell":
      return (
        <Cell3D activeStep={activeStep} onAnnotationClick={onAnnotationClick} />
      );
    case "heart":
      return (
        <Heart3D
          activeStep={activeStep}
          onAnnotationClick={onAnnotationClick}
        />
      );
    case "photosynthesis":
      return (
        <Photosynthesis3D
          activeStep={activeStep}
          onAnnotationClick={onAnnotationClick}
        />
      );
    case "dna":
      return (
        <Dna3D activeStep={activeStep} onAnnotationClick={onAnnotationClick} />
      );
    default:
      return (
        <div className="flex h-full items-center justify-center text-muted-foreground">
          Модель табылмады
        </div>
      );
  }
}

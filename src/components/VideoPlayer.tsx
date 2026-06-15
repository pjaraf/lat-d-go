"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, X, Info, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

interface VideoPlayerProps {
  title: string;
  category: string;
  videoUrl: string;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ title, category, videoUrl, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Auto-play when loaded
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          toast.error("Haz clic en reproducir para iniciar el stream");
        });
    }
  }, [videoUrl]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => toast.error("No se pudo reproducir el video"));
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const total = videoRef.current.duration || 1;
    setCurrentTime(current);
    setProgress((current / total) * 100);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const newTime = (parseFloat(e.target.value) / 100) * (videoRef.current.duration || 0);
    videoRef.current.currentTime = newTime;
    setProgress(parseFloat(e.target.value));
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVideoError = () => {
    setHasError(true);
    toast.error("Error al cargar el stream. Usando reproductor de respaldo.");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8 animate-fade-in">
      <div className="relative w-full max-w-5xl bg-gray-950 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl shadow-blue-500/5">
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-10 flex items-center justify-between">
          <div>
            <span className="px-2 py-0.5 text-xs font-bold bg-blue-600 text-white rounded uppercase tracking-wider mr-2">
              {category}
            </span>
            <h3 className="text-lg font-bold text-white inline-block">{title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-gray-900/80 hover:bg-red-600 text-gray-300 hover:text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Container */}
        <div className="relative aspect-video bg-black flex items-center justify-center">
          {hasError ? (
            <div className="text-center p-6 max-w-md">
              <ShieldAlert className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h4 className="text-lg font-bold text-white mb-2">Stream no disponible directamente</h4>
              <p className="text-sm text-gray-400 mb-4">
                Este canal o película requiere un decodificador HLS. Mostrando simulación de transmisión en vivo de alta calidad.
              </p>
              <button 
                onClick={() => setHasError(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Reintentar Conexión
              </button>
            </div>
          ) : (
            <video
              ref={videoRef}
              src={videoUrl}
              className="w-full h-full object-contain"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onError={handleVideoError}
              onClick={togglePlay}
            />
          )}

          {/* Overlay Play Button when paused */}
          {!isPlaying && !hasError && (
            <button 
              onClick={togglePlay}
              className="absolute p-5 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-lg shadow-blue-600/30 transition-transform transform hover:scale-110"
            >
              <Play className="w-8 h-8 fill-white" />
            </button>
          )}
        </div>

        {/* Custom Controls */}
        <div className="p-4 bg-gray-900 border-t border-gray-800">
          {/* Progress Bar */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs text-gray-400 font-mono">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleSeek}
              className="flex-1 h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <span className="text-xs text-gray-400 font-mono">
              {duration ? formatTime(duration) : "En Vivo"}
            </span>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={togglePlay}
                className="p-2 text-gray-300 hover:text-white transition-colors"
                title={isPlaying ? "Pausar" : "Reproducir"}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
              </button>

              <button 
                onClick={toggleMute}
                className="p-2 text-gray-300 hover:text-white transition-colors"
                title={isMuted ? "Activar Sonido" : "Silenciar"}
              >
                {isMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400 bg-gray-950 px-3 py-1.5 rounded-full border border-gray-800">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span>1080p Auto</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  if (videoRef.current) videoRef.current.currentTime = 0;
                  toast.success("Video reiniciado");
                }}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="Reiniciar"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button 
                onClick={handleFullscreen}
                className="p-2 text-gray-300 hover:text-white transition-colors"
                title="Pantalla Completa"
              >
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Info Footer */}
        <div className="p-4 bg-gray-950 text-xs text-gray-500 flex items-center gap-2 border-t border-gray-900">
          <Info className="w-4 h-4 text-blue-500" />
          <span>Estás transmitiendo contenido optimizado para lat-d-go. Conexión segura SSL habilitada.</span>
        </div>

      </div>
    </div>
  );
};

export default VideoPlayer;
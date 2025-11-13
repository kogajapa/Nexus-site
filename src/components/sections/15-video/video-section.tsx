'use client'

import React, { useState } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'

export function VideoSection() {
  return (
    <section className='bg-black py-6 md:py-12'>
      <div className='mx-auto max-w-7xl px-6'>
        <AnimatedSectionHeader
          badge='VÍDEO'
          title='Veja Nossa Plataforma em Ação'
          description='Assista como nossa plataforma de automação com IA transforma processos empresariais em tempo real'
          className='mb-16'
        />

        <div className='max-w-7xl mx-auto'>
          <VideoPlayer />
        </div>
      </div>
    </section>
  )
}

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

const CustomSlider = ({
  value,
  onChange,
  className,
}: {
  value: number
  onChange: (value: number) => void
  className?: string
}) => {
  return (
    <div
      className={`relative w-full h-1 bg-white/20 rounded-full cursor-pointer ${className}`}
      onClick={e => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const percentage = (x / rect.width) * 100
        onChange(Math.min(Math.max(percentage, 0), 100))
      }}
    >
      <div
        className='absolute top-0 left-0 h-full bg-white rounded-full transition-all duration-300'
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

function VideoPlayer() {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(1)
  const [progress, setProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [showControls, setShowControls] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleVolumeChange = (value: number) => {
    if (videoRef.current) {
      const newVolume = value / 100
      videoRef.current.volume = newVolume
      setVolume(newVolume)
      setIsMuted(newVolume === 0)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const progress =
        (videoRef.current.currentTime / videoRef.current.duration) * 100
      setProgress(isFinite(progress) ? progress : 0)
      setCurrentTime(videoRef.current.currentTime)
      setDuration(videoRef.current.duration)
    }
  }

  const handleSeek = (value: number) => {
    if (videoRef.current && videoRef.current.duration) {
      const time = (value / 100) * videoRef.current.duration
      if (isFinite(time)) {
        videoRef.current.currentTime = time
        setProgress(value)
      }
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
      if (!isMuted) {
        setVolume(0)
      } else {
        setVolume(1)
        videoRef.current.volume = 1
      }
    }
  }

  const setSpeed = (speed: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed
      setPlaybackSpeed(speed)
    }
  }

  return (
    <div
      className='relative w-full aspect-[18/9] rounded-xl overflow-hidden bg-black shadow-2xl transform-gpu'
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <video
        ref={videoRef}
        className='w-full h-full object-cover'
        onTimeUpdate={handleTimeUpdate}
        src='/assets/Educacao-Hiperpersonalizada.m4v'
        onClick={togglePlay}
      />

      {showControls && (
        <div className='absolute bottom-0 mx-auto max-w-2xl left-0 right-0 p-6 m-4 bg-black/80 backdrop-blur-lg rounded-2xl transition-all duration-300'>
          <div className='flex items-center gap-2 mb-2'>
            <span className='text-white text-sm'>
              {formatTime(currentTime)}
            </span>
            <CustomSlider
              value={progress}
              onChange={handleSeek}
              className='flex-1'
            />
            <span className='text-white text-sm'>{formatTime(duration)}</span>
          </div>

          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-4'>
              <button
                onClick={togglePlay}
                className='text-white hover:bg-[#111111d1] hover:text-white p-2 rounded transition-all hover:scale-110'
              >
                {isPlaying ? (
                  <Pause className='h-5 w-5' />
                ) : (
                  <Play className='h-5 w-5' />
                )}
              </button>

              <div className='flex items-center gap-x-1'>
                <button
                  onClick={toggleMute}
                  className='text-white hover:bg-[#111111d1] hover:text-white p-2 rounded transition-all hover:scale-110'
                >
                  {isMuted ? (
                    <VolumeX className='h-5 w-5' />
                  ) : volume > 0.5 ? (
                    <Volume2 className='h-5 w-5' />
                  ) : (
                    <Volume2 className='h-5 w-5' />
                  )}
                </button>

                <div className='w-24'>
                  <CustomSlider
                    value={volume * 100}
                    onChange={handleVolumeChange}
                  />
                </div>
              </div>
            </div>

            <div className='flex items-center gap-2'>
              {[0.5, 1, 1.5, 2].map(speed => (
                <button
                  key={speed}
                  onClick={() => setSpeed(speed)}
                  className={`text-white hover:bg-[#111111d1] hover:text-white p-2 rounded transition-all hover:scale-110 ${
                    playbackSpeed === speed ? 'bg-[#111111d1]' : ''
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

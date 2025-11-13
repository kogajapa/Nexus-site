'use client'
import { useState, useEffect, useRef, useCallback, memo } from 'react'
import Image from 'next/image'
import { Link, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/forms/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRightIcon } from '@radix-ui/react-icons'

interface TimelineItem {
  id: number
  title: string
  date: string
  content: string
  category: string
  icon: React.ComponentType<any>
  relatedIds: number[]
  status: 'completed' | 'in-progress' | 'pending'
  energy: number
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[]
}

// Memoized Timeline Node Component
const TimelineNode = memo(
  ({
    item,
    position,
    isSelected,
    isPulsing,
    onClick,
  }: {
    item: TimelineItem
    position: { x: number; y: number; angle: number }
    isSelected: boolean
    isPulsing: boolean
    onClick: (event: React.MouseEvent) => void
  }) => {
    const Icon = item.icon

    return (
      <div
        className='absolute top-1/2 left-1/2 cursor-pointer z-10'
        style={{
          transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px)`,
          transition: isSelected ? 'transform 0.3s ease-out' : 'none',
          willChange: isSelected ? 'transform' : 'auto',
        }}
        onClick={onClick}
      >
        {/* Pulse effect background */}
        {(isPulsing || isSelected) && (
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              isPulsing ? 'animate-pulse' : ''
            }`}
            style={{
              width: `${60 + item.energy * 0.5}px`,
              height: `${60 + item.energy * 0.5}px`,
              background:
                'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
            }}
          />
        )}

        {/* Node circle */}
        <div
          className={`relative w-12 h-12 rounded-full flex items-center justify-center border backdrop-blur-sm ${
            isSelected
              ? 'bg-white text-black border-white shadow-lg shadow-white/50'
              : 'bg-black/80 text-white border-white/40 hover:bg-black/60'
          }`}
          style={{
            transform: isSelected ? 'scale(1.25)' : 'scale(1)',
            transition: 'transform 0.2s ease-out, background-color 0.2s ease-out',
          }}
        >
          <Icon size={18} />
        </div>

        {/* Node label */}
        <div
          className={`absolute top-14 text-center text-xs font-medium whitespace-nowrap ${
            isSelected ? 'text-white font-semibold' : 'text-white/80'
          }`}
          style={{
            left: '50%',
            transform: `translateX(-50%) ${isSelected ? 'scale(1.1)' : 'scale(1)'}`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          {item.title}
        </div>
      </div>
    )
  }
)

TimelineNode.displayName = 'TimelineNode'

function RadialOrbitalTimeline({
  timelineData,
}: RadialOrbitalTimelineProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [rotation, setRotation] = useState<number>(0)
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true)
  const [pulseNodes, setPulseNodes] = useState<Set<number>>(new Set())

  const containerRef = useRef<HTMLDivElement>(null)

  // Auto rotation effect - Throttled to 30fps instead of 60fps for better performance
  useEffect(() => {
    if (!isAutoRotating) return

    let animationFrame: number
    let lastTime = 0
    const fps = 30
    const interval = 1000 / fps

    const animate = (currentTime: number) => {
      animationFrame = requestAnimationFrame(animate)

      const elapsed = currentTime - lastTime

      if (elapsed > interval) {
        lastTime = currentTime - (elapsed % interval)
        setRotation(prev => (prev + 0.1) % 360)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isAutoRotating])

  // Memoize position calculations to avoid unnecessary recalculations
  const getNodePosition = useCallback(
    (index: number, total: number) => {
      const angle = (index / total) * 360 + rotation
      const radius = 250
      const radian = (angle * Math.PI) / 180

      return {
        x: Math.cos(radian) * radius,
        y: Math.sin(radian) * radius,
        angle,
      }
    },
    [rotation]
  )

  // Handle node click
  const handleNodeClick = (item: TimelineItem, e: React.MouseEvent) => {
    e.stopPropagation()

    if (selectedId === item.id) {
      // Close if already selected
      setSelectedId(null)
      setIsAutoRotating(true)
      setPulseNodes(new Set())
    } else {
      // Select new node
      setSelectedId(item.id)
      // Keep rotating even when selected
      // setIsAutoRotating(false)

      // Set pulse effect for related nodes
      setPulseNodes(new Set(item.relatedIds))
    }
  }

  // Handle container click (close)
  const handleContainerClick = () => {
    setSelectedId(null)
    setIsAutoRotating(true)
    setPulseNodes(new Set())
  }

  // Get status styles
  const getStatusStyles = (status: TimelineItem['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'pending':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  return (
    <div
      className='w-full flex justify-center'
      style={{ pointerEvents: 'none' }}
    >
      <div
        className='relative w-[600px] h-[600px]'
        ref={containerRef}
        onClick={handleContainerClick}
        style={{ pointerEvents: 'auto' }}
      >
        {/* Central logo */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20'>
          <div className='w-20 h-20 rounded-full bg-black/60 backdrop-blur-md border border-white/30 flex items-center justify-center'>
            <Image
              src='/images/logos/logo-white.png'
              alt='Lumiti Logo'
              className='w-12 h-12 object-contain'
              width={48}
              height={48}
            />
          </div>
        </div>

        {/* Orbital ring */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/30' />

        {/* Timeline nodes */}
        {timelineData.map((item, index) => {
          const position = getNodePosition(index, timelineData.length)
          const isSelected = selectedId === item.id
          const isPulsing = pulseNodes.has(item.id)

          return (
            <TimelineNode
              key={item.id}
              item={item}
              position={position}
              isSelected={isSelected}
              isPulsing={isPulsing}
              onClick={event => handleNodeClick(item, event)}
            />
          )
        })}

        {/* Selected item card */}
        {selectedId && (
          <div className='fixed inset-0 flex items-center justify-center z-50 pointer-events-none'>
            <div className='pointer-events-auto'>
              <Card className='w-80 bg-black/95 backdrop-blur-xl border-white/30 shadow-2xl'>
                <CardHeader className='pb-3'>
                  <div className='flex justify-between items-center mb-2'>
                    <Badge
                      className={`text-xs px-2 py-1 ${getStatusStyles(
                        timelineData.find(i => i.id === selectedId)?.status ||
                          'pending'
                      )}`}
                    >
                      {(() => {
                        const status = timelineData.find(
                          i => i.id === selectedId
                        )?.status
                        switch (status) {
                          case 'completed':
                            return 'CONCLUÍDO'
                          case 'in-progress':
                            return 'EM PROGRESSO'
                          case 'pending':
                            return 'PENDENTE'
                          default:
                            return 'PENDENTE'
                        }
                      })()}
                    </Badge>
                    <span className='text-xs text-white/60 font-mono'>
                      {timelineData.find(i => i.id === selectedId)?.date}
                    </span>
                  </div>
                  <CardTitle className='text-lg text-white'>
                    {timelineData.find(i => i.id === selectedId)?.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className='space-y-4'>
                  <p className='text-sm text-white/80 leading-relaxed'>
                    {timelineData.find(i => i.id === selectedId)?.content}
                  </p>

                  {/* Energy level */}
                  <div className='space-y-2'>
                    <div className='flex justify-between items-center text-xs'>
                      <span className='flex items-center text-white/70'>
                        <Zap size={12} className='mr-1' />
                        Nível de Energia
                      </span>
                      <span className='font-mono text-white'>
                        {timelineData.find(i => i.id === selectedId)?.energy}%
                      </span>
                    </div>
                    <div className='w-full h-2 bg-white/10 rounded-full overflow-hidden'>
                      <div
                        className='h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-500'
                        style={{
                          width: `${timelineData.find(i => i.id === selectedId)?.energy || 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Related connections */}
                  {(() => {
                    const selectedItem = timelineData.find(
                      i => i.id === selectedId
                    )
                    if (!selectedItem?.relatedIds.length) return null

                    return (
                      <div className='space-y-3 pt-3 border-t border-white/10'>
                        <div className='flex items-center text-xs text-white/70'>
                          <Link size={12} className='mr-1' />
                          <span className='uppercase tracking-wider font-medium'>
                            Conexões
                          </span>
                        </div>
                        <div className='flex flex-wrap gap-2'>
                          {selectedItem.relatedIds.map(relatedId => {
                            const relatedItem = timelineData.find(
                              i => i.id === relatedId
                            )
                            if (!relatedItem) return null

                            return (
                              <Button
                                key={relatedId}
                                variant='outline'
                                size='sm'
                                className='h-7 px-3 text-xs bg-white/5 border-white/20 text-white/80 hover:bg-white/10 hover:text-white transition-all'
                                onClick={e => {
                                  e.stopPropagation()
                                  handleNodeClick(relatedItem, e)
                                }}
                              >
                                {relatedItem.title}
                                <ArrowRightIcon className='ml-1 w-3 h-3' />
                              </Button>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })()}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default memo(RadialOrbitalTimeline)

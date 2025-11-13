'use client'

import React from 'react'
import { Calendar, TrendingUp, Zap, Target, Rocket } from 'lucide-react'

const benefits = [
  {
    icon: TrendingUp,
    text: '85% increase in productivity',
    bgClass: 'from-gray-600/30 to-gray-700/30',
    borderClass: 'border-gray-600/50 group-hover:border-gray-500/70',
    iconClass: 'text-gray-300'
  },
  {
    icon: Zap,
    text: '60% reduction in process time',
    bgClass: 'from-slate-600/30 to-slate-700/30',
    borderClass: 'border-slate-600/50 group-hover:border-slate-500/70',
    iconClass: 'text-slate-300'
  },
  {
    icon: Target,
    text: 'Average ROI of 320% in 6 months',
    bgClass: 'from-zinc-600/30 to-zinc-700/30',
    borderClass: 'border-zinc-600/50 group-hover:border-zinc-500/70',
    iconClass: 'text-zinc-300'
  },
  {
    icon: Rocket,
    text: 'Complete implementation in 15 days',
    bgClass: 'from-neutral-600/30 to-neutral-700/30',
    borderClass: 'border-neutral-600/50 group-hover:border-neutral-500/70',
    iconClass: 'text-neutral-300'
  }
]

export function ContactBenefits() {
  return (
    <div className='space-y-8 order-2 lg:order-1'>
      <div className='space-y-6'>
        <div className='flex items-center gap-3 mb-6'>
          <div className='w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl flex items-center justify-center shadow-lg border border-gray-600'>
            <Calendar className='h-6 w-6 text-gray-300' />
          </div>
          <div className='h-px bg-gradient-to-r from-gray-500 to-gray-600 flex-1'></div>
        </div>

        <h3 className='text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white leading-tight'>
          Join the{' '}
          <span className='inline-block bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'>
            +10,000 companies
          </span>{' '}
          that have already transformed their results
        </h3>

        <p className='text-gray-400 text-base lg:text-lg leading-relaxed'>
          Companies of all sizes already experience
          <br className='hidden sm:block' />
          <span className='text-white font-medium'>proven results:</span>
        </p>

        <div className='space-y-4'>
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div key={index} className='flex items-center gap-4 group'>
                <div className={`w-10 h-10 bg-gradient-to-br ${benefit.bgClass} rounded-lg flex items-center justify-center border ${benefit.borderClass} transition-all duration-300 shadow-md`}>
                  <Icon className={`h-5 w-5 ${benefit.iconClass}`} />
                </div>
                <span className='text-white font-medium text-base lg:text-lg'>
                  {benefit.text}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

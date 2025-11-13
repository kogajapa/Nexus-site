'use client'

import React from 'react'
import Image from 'next/image'

export function LampSection() {
  return (
    <section className='lamp-section bg-black relative overflow-hidden py-24'>
      <div className='max-w-4xl mx-auto px-4 text-center'>
        {/* Badge superior */}
        <div className='flex items-center justify-center mb-8'>
          <div className='px-4 py-2 bg-white/5 border border-white/10 rounded-full'>
            <span className='text-xs text-white uppercase tracking-wider'>
              ANALISAMOS SEUS DADOS
            </span>
          </div>
        </div>

        {/* Citação principal */}
        <blockquote className='text-gray-300 text-lg md:text-xl lg:text-2xl leading-relaxed font-light mb-8'>
          &quot;Descobrimos o que <em className='italic text-white'>automatizar</em>, quem são seus usuários e como a IA pode otimizar seu <em className='italic text-white'>fluxo de trabalho</em>. A melhor parte é que também construímos e lançamos <em className='italic text-white'>soluções reais</em>.&quot;
        </blockquote>

        {/* Autor */}
        <div className='flex items-center justify-center gap-3'>
          <div className='w-10 h-10 rounded-full overflow-hidden bg-gray-600'>
            <Image
              src='/assets/CE.png'
              alt='Carlos Eduardo'
              className='w-full h-full object-cover'
              width={40}
              height={40}
            />
          </div>
          <div className='text-left'>
            <div className='text-white text-sm font-medium'>Carlos Eduardo</div>
            <div className='text-gray-400 text-xs'>
              Co-founder & AI Strategy Lead
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

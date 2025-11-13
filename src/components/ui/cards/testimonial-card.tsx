import { cn } from '@/lib/utils'
import { Avatar, AvatarImage } from '@/components/ui/forms/avatar'

export interface TestimonialAuthor {
  name: string
  handle: string
  avatar: string
}

export interface TestimonialCardProps {
  author: TestimonialAuthor
  text: string
  href?: string
  className?: string
}

export function TestimonialCard({
  author,
  text,
  className,
}: Omit<TestimonialCardProps, 'href'>) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-lg md:rounded-xl',
        'bg-blue-500/[0.02] border border-blue-300/10',
        'backdrop-blur-sm shadow-sm shadow-blue-500/5',
        'p-4 text-start sm:p-6',
        'max-w-[320px] sm:max-w-[320px]',
        'transition-all duration-300',
        className
      )}
    >
      <div className='flex items-center gap-3'>
        <Avatar className='h-12 w-12'>
          <AvatarImage src={author.avatar} alt={author.name} />
        </Avatar>
        <div className='flex flex-col items-start'>
          <h3 className='text-md font-semibold leading-none text-white'>
            {author.name}
          </h3>
          <p className='text-sm text-gray-400'>{author.handle}</p>
        </div>
      </div>
      <p className='sm:text-md mt-4 text-sm text-gray-300'>{text}</p>
    </div>
  )
}

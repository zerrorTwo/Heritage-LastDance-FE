import { MoveRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '~/components/common/ui/Button'
import { cn } from '~/lib/utils'

const FeatureItem = ({ item, showButton = true, className }) => {
  return (
    <div className={cn('group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-amber-50/40 dark:from-slate-900 dark:to-slate-800/60 border border-amber-100/50 dark:border-amber-900/30 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col p-8 sm:p-10 items-start min-h-[320px]', className)}>
      {/* Background accent */}
      <div className='absolute -right-12 -top-12 w-40 h-40 rounded-full bg-gradient-to-br from-gold/10 to-amber-300/5 group-hover:scale-150 transition-transform duration-700' />
      <div className='absolute -left-8 -bottom-8 w-32 h-32 rounded-full bg-gradient-to-tr from-amber-200/5 to-gold/5 group-hover:scale-125 transition-transform duration-700' />

      {/* Icon container */}
      <div className='relative z-10 h-16 w-16 rounded-2xl bg-gradient-to-br from-gold/20 to-amber-400/10 dark:from-gold/15 dark:to-amber-600/10 mb-8 flex items-center justify-center border border-gold/30 dark:border-gold/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500'>
        <item.icon className='h-8 w-8 text-gold dark:text-amber-300' />
      </div>

      {/* Content */}
      <div className='relative z-10 flex-grow'>
        <h3 className='text-xl sm:text-2xl font-bold mb-4 text-foreground dark:text-white group-hover:text-gold/90 dark:group-hover:text-amber-300 transition-colors duration-300'>{item.title}</h3>
        <p className='text-sm sm:text-base text-text3/80 dark:text-text3/70 leading-relaxed'>{item.description}</p>
      </div>

      {/* Button */}
      {showButton && (
        <Link to={item.to} className='relative z-10 w-full mt-6' aria-label={`Khám phá ${item.title}`}>
          <Button className='w-full bg-gradient-to-r from-gold to-amber-500 hover:from-gold hover:to-amber-600 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300 group/btn'>
            Khám phá ngay
            <ArrowRight className='ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300' />
          </Button>
        </Link>
      )}
    </div>
  )
}

export default FeatureItem

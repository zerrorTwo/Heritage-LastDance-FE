import { cn } from '~/lib/utils'

const HowItWorkStep = ({ item, stepNumber, totalSteps }) => {
  const isLastStep = stepNumber === totalSteps

  return (
    <div className='relative flex flex-col items-center group'>
      {/* Step circle with number */}
      <div className='relative z-20 mb-6 flex flex-col items-center'>
        <div className='relative'>
          {/* Outer glow ring */}
          <div className='absolute -inset-2 bg-gradient-to-br from-gold/30 to-amber-400/20 dark:from-gold/20 dark:to-amber-600/15 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg' />
          
          {/* Step number circle */}
          <div className='relative w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gradient-to-br from-gold/25 to-amber-400/15 dark:from-gold/20 dark:to-amber-600/10 border-2 border-gold/40 dark:border-gold/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-500'>
            <span className='text-2xl lg:text-3xl font-bold text-gold dark:text-amber-300'>
              {stepNumber}
            </span>
          </div>
        </div>

        {/* Connector to next step (desktop only) */}
        {!isLastStep && (
          <div className='hidden lg:block absolute top-full left-1/2 w-0.5 h-12 bg-gradient-to-b from-gold/40 to-gold/20 dark:from-gold/30 dark:to-gold/10 transform -translate-x-1/2 group-hover:from-gold/60 transition-colors duration-500' />
        )}
      </div>

      {/* Card content */}
      <div className='w-full bg-gradient-to-br from-white via-amber-50/30 to-white dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900 rounded-2xl border border-amber-100/40 dark:border-amber-900/30 p-6 sm:p-7 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:border-gold/40 dark:group-hover:border-gold/50'>
        <h3 className='text-lg sm:text-xl font-bold text-foreground dark:text-white mb-3 text-center group-hover:text-gold/90 dark:group-hover:text-amber-300 transition-colors duration-300'>
          {item.title}
        </h3>
        <p className='text-sm text-text3/75 dark:text-text3/70 leading-relaxed text-center'>
          {item.description}
        </p>

        {/* Icon display */}
        <div className='mt-5 flex justify-center'>
          <div className='h-12 w-12 rounded-xl bg-gradient-to-br from-gold/20 to-amber-400/10 dark:from-gold/15 dark:to-amber-600/10 flex items-center justify-center border border-gold/30 dark:border-gold/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500'>
            <item.icon className='h-6 w-6 text-gold dark:text-amber-300' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowItWorkStep

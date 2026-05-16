import { Workflow } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimatedTitle, StaggerReveal } from '~/components/common/anime'
import { howItWorksSteps } from './howItWorksSteps'
import HowItWorkStep from './HowItWorkStep'

const HowItWork = () => {
  const { t } = useTranslation()
  
  return (
    <section className='py-12 sm:py-16'>
      <div className='space-y-4 mb-12'>
        <AnimatedTitle icon={Workflow} title={t('home.howItWorks.title')} />
        <p className='text-lg text-text3/70 dark:text-text3/60 max-w-2xl'>
          Bắt đầu hành trình khám phá lịch sử chỉ với 4 bước đơn giản
        </p>
      </div>
      
      {/* Timeline container */}
      <div className='relative'>
        {/* Connecting line */}
        <div className='hidden lg:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-gold/20 via-gold/40 to-gold/20 dark:from-gold/15 dark:via-gold/30 dark:to-gold/15' />
        
        <StaggerReveal staggerDelay={120} direction='up' distance={25} threshold={0.05}>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8'>
            {howItWorksSteps.map((item, index) => (
              <HowItWorkStep 
                key={item._id} 
                item={{
                  ...item,
                  title: t(`home.howItWorks.step${item._id}.title`),
                  description: t(`home.howItWorks.step${item._id}.description`)
                }} 
                stepNumber={index + 1}
                totalSteps={howItWorksSteps.length}
              />
            ))}
          </div>
        </StaggerReveal>
      </div>
    </section>
  )
}

export default HowItWork

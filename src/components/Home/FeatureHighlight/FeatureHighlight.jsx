import { lazy, Suspense } from 'react'
import { Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimatedTitle, StaggerReveal, ScrollReveal } from '~/components/common/anime'
import { featuredData } from './featuredData'

const FeatureItem = lazy(() => import('./FeatureItem'))

const FeatureHighlight = () => {
  const { t } = useTranslation()
  
  const translatedFeatures = [
    {
      ...featuredData[0],
      title: t('home.features.knowledgeQuiz.title'),
      description: t('home.features.knowledgeQuiz.description')
    },
    {
      ...featuredData[1],
      title: t('home.features.rolePlay.title'),
      description: t('home.features.rolePlay.description')
    },
    {
      ...featuredData[2],
      title: t('home.features.mapExplore.title'),
      description: t('home.features.mapExplore.description')
    }
  ]
  
  return (
    <section className='py-12 sm:py-16'>
      <ScrollReveal direction='up' distance={20} duration={500}>
        <div className='space-y-4 mb-12'>
          <AnimatedTitle icon={Sparkles} title={t('home.features.title')} />
          <p className='text-lg text-text3/70 dark:text-text3/60 max-w-2xl'>
            Khám phá các tính năng độc đáo giúp bạn học tập lịch sử Việt Nam một cách thú vị và hiệu quả
          </p>
        </div>
      </ScrollReveal>
      <StaggerReveal staggerDelay={100} direction='up' distance={30} threshold={0.05}>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'>
          {translatedFeatures?.map((item) => (
            <div key={item._id} className='h-full'>
              <Suspense fallback={<div className='animate-pulse bg-gradient-to-br from-gray-200 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-2xl h-[320px] w-full' />}>
                <FeatureItem item={item} className='h-full'/>
              </Suspense>
            </div>   
          ))}
        </div>
      </StaggerReveal>
    </section>
  )
}

export default FeatureHighlight

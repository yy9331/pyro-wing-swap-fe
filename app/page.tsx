'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/hooks/useLanguage'

const Home = () => {
  const router = useRouter()
  const { t } = useLanguage()

  useEffect(() => {
    router.push('/swap')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500 mx-auto"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">{t('init.loading')}</p>
      </div>
    </div>
  )
}

export default Home
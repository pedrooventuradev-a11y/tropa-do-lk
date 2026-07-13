import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/about-section'
import { AchievementsSection } from '@/components/achievements-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { ContentSection } from '@/components/content-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <AchievementsSection />
      <TestimonialsSection />
      <ContentSection />
      <SiteFooter />
    </main>
  )
}

import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Changelog } from '../components/home/Changelog'
import { Community } from '../components/home/Community'
import { Downloads } from '../components/home/Downloads'
import { EcosystemMarquee } from '../components/home/EcosystemMarquee'
import { Faq } from '../components/home/Faq'
import { FeaturesBento } from '../components/home/FeaturesBento'
import { Hero } from '../components/home/Hero'
import { Modes } from '../components/home/Modes'
import { Surfaces } from '../components/home/Surfaces'

export function HomePage() {
  useDocumentTitle(
    'Zangetsu — Anime, movies, manga & light novels in one place',
    'Zangetsu brings anime, movies, TV, manga and light novels into one calm, open-source app. Free forever, zero ads, with tracker sync, offline downloads and 4K HDR playback across Android, Android TV, iOS, Apple TV and Windows.',
  )

  return (
    <>
      <Hero />
      <EcosystemMarquee />
      <Surfaces />
      <Modes />
      <FeaturesBento />
      <Downloads />
      <Changelog />
      <Community />
      <Faq />
    </>
  )
}

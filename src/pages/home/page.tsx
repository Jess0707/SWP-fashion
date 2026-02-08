import HomeHero from '../../components/home/home-hero'
import HomeAbout from '../../components/home/home-about.tsx'
import HomeCommunity from '../../components/home/home-community.tsx'
import HomeTrending from '../../components/home/home-trending.tsx'

const HomePage = () => {
  return (
    <div className="relative w-full h-full">
      <HomeHero />
      <HomeAbout />
      <HomeTrending/>
      <HomeCommunity />
    </div>
  )
}

export default HomePage

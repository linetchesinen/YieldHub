
import Footer from '@/components/common/Footer'
import HeroSection from '../components/HeroSection'
import TrustedBySection from '../components/TrustedBySection'
import NavigationBar from '@/components/common/NavigationBar'
import ProductShowcaseSection from '../components/ProductShowCase'
import HeroSectionShadow from '../components/HeroShadow'

function HomePage() {
  return (
    <div>
        <HeroSectionShadow/>
        <ProductShowcaseSection/>
        <TrustedBySection/>
    </div>
  )
}

export default HomePage  
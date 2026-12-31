import facebookLogo from '@thesvg/icons/facebook'
import googleLogo from '@thesvg/icons/google'
import googleAdsLogo from '@thesvg/icons/google-ads'
import instagramLogo from '@thesvg/icons/instagram'
import messengerLogo from '@thesvg/icons/messenger'
import metaLogo from '@thesvg/icons/meta'
import threadsLogo from '@thesvg/icons/threads'
import tiktokLogo from '@thesvg/icons/tiktok'
import whatsappLogo from '@thesvg/icons/whatsapp'

const logoSource = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

const brandLogo = (onLight: string, onDark = onLight) => ({
  onDark: logoSource(onDark),
  onLight: logoSource(onLight),
})

export type BrandLogo = ReturnType<typeof brandLogo>

export const providerLogos = {
  google: brandLogo(googleLogo.svg),
  google_ads: brandLogo(googleAdsLogo.svg),
  meta: brandLogo(metaLogo.svg),
  tiktok: brandLogo(tiktokLogo.variants.light, tiktokLogo.variants['dark']),
}

export const platformLogos = {
  'audience-network': brandLogo(metaLogo.svg),
  facebook: brandLogo(facebookLogo.svg),
  instagram: brandLogo(instagramLogo.svg),
  messenger: brandLogo(messengerLogo.svg),
  threads: brandLogo(threadsLogo.variants.light, threadsLogo.variants['dark']),
  whatsapp: brandLogo(whatsappLogo.svg),
}

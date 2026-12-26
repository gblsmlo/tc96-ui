const logoSource = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

export interface BrandLogo {
  readonly onDark: string
  readonly onLight: string
}

/** The logo of a brand from its SVG, one drawing for each theme when they differ. */
export const brandLogo = (onLight: string, onDark = onLight): BrandLogo => ({
  onDark: logoSource(onDark),
  onLight: logoSource(onLight),
})

/** The logo at 16px. It is decorative: the text beside it names the brand. */
export function BrandLogoImage({ logo }: Readonly<{ logo: BrandLogo }>) {
  return (
    <>
      <img
        alt=""
        className="size-4 object-contain dark:hidden"
        src={logo.onLight}
      />
      <img
        alt=""
        className="hidden size-4 object-contain dark:block"
        src={logo.onDark}
      />
    </>
  )
}

export const signup3Heading = (
  <>
    O CRM que faz seu time <span className="text-primary">vender mais</span>
  </>
)

export const signup3Brands = (
  <>
    {['Nimbus', 'Orbita', 'Vértice', 'Lumen', 'Quanta'].map((brand) => (
      <span className="font-semibold text-lg" key={brand}>
        {brand}
      </span>
    ))}
  </>
)

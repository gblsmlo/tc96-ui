import type { Login9Testimonial } from '@tc96/blocks/application/auth/login/login-9'

export const login9Testimonial: Login9Testimonial = {
  author: {
    avatarFallback: 'AS',
    name: 'Ana Souza',
    role: 'Diretora de operações na Acme',
  },
  quote: 'Em uma semana, o time passou a resolver tudo em um só lugar.',
  rating: 5,
}

export const login9BrandsLabel = 'Usado por times de mais de 2.000 empresas'

export const login9Brands = ['Globex', 'Initech', 'Umbrella', 'Hooli'].map(
  (brand) => (
    <span className="font-semibold text-muted-foreground" key={brand}>
      {brand}
    </span>
  ),
)

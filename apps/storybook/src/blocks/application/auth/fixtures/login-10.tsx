import { StarIcon } from '@phosphor-icons/react'
import type {
  Login10FooterLink,
  Login10Testimonial,
} from '@tc96/blocks/application/auth/login/login-10'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'

export const login10Testimonials: Login10Testimonial[] = [
  {
    avatar: (
      <Avatar>
        <AvatarFallback>AS</AvatarFallback>
      </Avatar>
    ),
    name: 'Ana Souza',
    quote: 'Em uma semana, o time passou a resolver tudo em um só lugar.',
    role: 'Diretora de operações na Acme',
  },
  {
    avatar: (
      <Avatar>
        <AvatarFallback>BL</AvatarFallback>
      </Avatar>
    ),
    name: 'Bruno Lima',
    quote: 'Cortamos pela metade o tempo de resposta aos clientes.',
    role: 'Gerente de suporte na Nimbus',
  },
  {
    avatar: (
      <Avatar>
        <AvatarFallback>CR</AvatarFallback>
      </Avatar>
    ),
    name: 'Carla Rocha',
    quote: 'Agora cada vendedor sabe exatamente qual é o próximo passo.',
    role: 'Head de vendas na Orbita',
  },
]

export const login10FooterLinks: Login10FooterLink[] = [
  { href: '/terms', label: 'Termos' },
  { href: '/privacy', label: 'Privacidade' },
  { href: '/help', label: 'Ajuda' },
]

export const login10Rating = (
  <div className="flex gap-0.5 text-warning">
    {[1, 2, 3, 4, 5].map((star) => (
      <StarIcon aria-hidden key={star} weight="fill" />
    ))}
    <span className="sr-only">Nota 5 de 5</span>
  </div>
)

import anthropic from '@thesvg/icons/anthropic'
import clickup from '@thesvg/icons/clickup'
import gmail from '@thesvg/icons/gmail'
import googleCalendar from '@thesvg/icons/google-calendar'
import mongodb from '@thesvg/icons/mongodb'
import mysql from '@thesvg/icons/mysql'
import neon from '@thesvg/icons/neon'
import postgresql from '@thesvg/icons/postgresql'
import resend from '@thesvg/icons/resend'
import slack from '@thesvg/icons/slack'
import stripe from '@thesvg/icons/stripe'
import supabase from '@thesvg/icons/supabase'
import whatsapp from '@thesvg/icons/whatsapp'

const logoUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

export const anthropicLogo = logoUrl(anthropic.svg)
export const clickupLogo = logoUrl(clickup.svg)
export const gmailLogo = logoUrl(gmail.svg)
export const googleCalendarLogo = logoUrl(googleCalendar.svg)
export const mongodbLogo = logoUrl(mongodb.svg)
export const mysqlLogo = logoUrl(mysql.svg)
export const neonLogo = logoUrl(neon.svg)
export const postgresqlLogo = logoUrl(postgresql.svg)
export const resendLogo = logoUrl(resend.svg)
export const slackLogo = logoUrl(slack.svg)
export const stripeLogo = logoUrl(stripe.svg)
export const supabaseLogo = logoUrl(supabase.svg)
export const whatsappLogo = logoUrl(whatsapp.svg)

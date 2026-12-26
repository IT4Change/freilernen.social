// freilernen.social brand on the runtime branding mechanism (replaces branding/constants/*.js).
//
// Authored in TypeScript against @ocelot-social/branding: `defineBranding` type-checks these
// overrides against the branding schema; a wrong key or type FAILS the build. Only values that
// differ from the framework defaults are set (sparse override).
//
// Content layout (one served assets folder, dynamically bound at runtime): assets/ = images,
// html/ = static page HTML per locale. Paths are ROOT-relative; the multi-brand build namespaces
// them to /branding/freilernen/… (collision-free).
//
// assets/css/branding.css holds a tiny mobile-logo tweak (.ds-logo-mobile). It is listed in
// `assets.css` and injected at RUNTIME; it used to be a build-time SCSS overlay, which stopped
// applying when the nuxt bundle became brand-agnostic.
//
// NOT here: e-mails (SUPPORT_EMAIL / *_LINK) are ENV → set in the deployment env.
import { defineBranding, type LinkPageKey } from '@ocelot-social/branding'

const HTML_FILE: Partial<Record<LinkPageKey, string>> = {
  organization: 'organization',
  donate: 'donate',
  imprint: 'imprint',
  termsAndConditions: 'terms-and-conditions',
  codeOfConduct: 'code-of-conduct',
  dataPrivacy: 'data-privacy',
  faq: 'faq',
  support: 'support',
}
const html = Object.fromEntries(
  Object.entries(HTML_FILE).map(([page, file]) => [
    page,
    { de: `html/de/${file}.html`, en: `html/en/${file}.html` },
  ]),
)

export default defineBranding({
  about: {
    description: 'freilernen.social — a community network by ASP – Aktive Schule Petershausen.',
    license: {
      logosReusable: false,
      colorsReusable: false,
      note: 'freilernen.social logos and name belong to ASP – Aktive Schule Petershausen — ask before reuse.',
    },
  },
  metadata: {
    applicationName: 'freilernen.social',
    applicationShortName: 'freilernen.social',
    applicationDescription: 'Ocelot Social Community',
    organizationName: 'ASP – Aktive Schule Petershausen',
    organizationJurisdiction: 'Deutschland',
    // Link previews (Discord, WhatsApp, …) render no SVG, so the squared logo cannot stand in: without
    // a raster image of its own the preview shows the framework's ocelot. Rendered from
    // assets/logo-squared.svg at 1200x1140 on white (transparency turns black in some previews).
    ogImage: 'assets/og-image.png',
    ogImageAlt: 'freilernen.social Logo',
  },
  group: {
    descriptionMinLength: 10,
  },
  theme: {
    colorScheme: 'light dark',
    // The e-mails stay light. Needs an Ocelot release with `theme.emailColorScheme`.
    emailColorScheme: 'light',
  },
  logos: {
    headerPath: 'assets/logo-horizontal.svg',
    headerMobilePath: 'assets/logo-horizontal.svg',
    headerWidth: '47px',
    signupPath: 'assets/logo-squared.svg',
    welcomePath: 'assets/logo-squared.svg',
    logoutPath: 'assets/logo-squared.svg',
    passwordResetPath: 'assets/logo-squared.svg',
  },
  headerMenu: {
    menu: [
      {
        nameIdent: 'freilernensocialRebranding.header.asp',
        url: 'https://freilernen.com',
        target: '_blank',
      },
    ],
  },
  links: {
    // All static pages are internal (the framework defaults point several at ocelot.social) — force
    // them back to the brand's own HTML. FAQ carries a custom "Hilfe / Help" headline.
    pages: {
      organization: { externalLink: null },
      donate: { externalLink: null },
      imprint: { externalLink: null },
      support: { externalLink: null },
      faq: {
        internalPage: {
          footerIdent: 'freilernensocialRebranding.footer.faq.headline',
          headTitleIdent: 'freilernensocialRebranding.footer.faq.headline',
          headlineIdent: 'freilernensocialRebranding.footer.faq.headline',
        },
      },
    },
    // freilernen drops Support from the footer.
    footerOrder: [
      'organization',
      'termsAndConditions',
      'codeOfConduct',
      'dataPrivacy',
      'faq',
      'donate',
      'imprint',
    ],
  },
  assets: {
    // The tokens of the brand: none are set on purpose, the framework colours apply.
    tokens: 'assets/css/tokens.css',
    css: ['assets/css/branding.css'],
    html,
    favicon: 'assets/favicon.ico',
    // The square raster icon: apple-touch-icon (iOS home screen) + PWA install icon. Unset, both fall
    // back to the framework's own file — the vanilla ocelot — on this fully branded instance.
    icon: 'assets/icon.png',
  },
  locales: {
    de: {
      freilernensocialRebranding: {
        footer: { faq: { headline: 'Hilfe' } },
        header: { asp: 'ASP' },
      },
    },
    en: {
      freilernensocialRebranding: {
        footer: { faq: { headline: 'Help' } },
        header: { asp: 'ASP' },
      },
    },
  },
})

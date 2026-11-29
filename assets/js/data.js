// Configuração do template. Os dados atuais são um exemplo de personalização.
// Flags: 1 = ativado, 0 = desativado. Preserve as chaves usadas pelos scripts.
window.portfolioConfig = {
  siteUrl: 'https://bmvbrun0.github.io/',
  profile: {
    name: 'Bruno Getten Triches',
    nickname: 'BMVBrun0'
  },
  analytics: {
    googleAnalyticsId: 'G-DR9CW1GKGN',
    goatCounterUrl: 'https://bmvbrun0.goatcounter.com/count'
  },
  // Troque os arquivos ou aponte estes caminhos para os assets da sua marca.
  branding: {
    logo: 'assets/img/brand/logo-light.svg',
    logoAlt: 'Bruno Getten Triches — Full Stack & Mobile Developer',
    favicon: 'favicon.svg',
    socialPreview: 'assets/img/brand/social-preview.jpg',
    aboutImage: 'assets/img/about/1.webp',
    aboutImagePosition: '50% 56%'
  },
  // A paleta da interface é independente das cores desenhadas na sua logo.
  theme: {
    colors: {
      background: '#0d1020',
      backgroundSoft: '#171c31',
      backgroundEnd: '#11192d',
      text: '#f5f7fb',
      muted: '#b6bfd1',
      accent: '#7560cf',
      accentSecondary: '#4d5abf',
      accentTertiary: '#b9b3ff'
    }
  },
  // Desativar uma seção na Home não remove as rotas das páginas internas.
  features: {
    languageSwitcher: 1,
    hero: 1,
    about: 1,
    profileExplorer: 0,
    impact: 1,
    recruiter: 1,
    workProfile: 1, // Legado: não controla nenhuma seção atual.
    experience: 1,
    services: 0,
    projects: 1,
    projectsCarousel: 1,
    projectLinks: 1,
    certificates: 1,
    education: 1,
    certificatesCarousel: 1,
    contact: 1,
    socialLinks: 1,
    footer: 1,
    experienceLab: 1,
    themePlayground: 1,
    interactiveCanvas: 0,
    physicsShowcase: 1,
    microInteractions: 1,
    ambientDepth: 1,
    spaceNetwork: 1,
    particleField: 0
  },
  carousel: {
    autoplay: 0,
    intervalMs: 5000
  },

  profileExplorer: {
    defaultTab: 'overview',
    rememberSelection: 1,
    mobileScrollActiveTab: 1,
    phoneTabLayout: 'grid',
    showImpactDetails: 1,
    openFirstImpact: 0,
    compactSkillsOnMobile: 1
  },
  experience: {
    dockPosition: 'left',
    persistPlayground: 1,
    cardRadius: 24,
    motionStrength: 0.75,
    canvas: {
      particlesDesktop: 46,
      particlesMobile: 26,
      connectionDistance: 145,
      pointerRadius: 180,
      speed: 0.22,
      maxDevicePixelRatio: 1.5
    },
    microInteractions: {
      spotlightOpacity: 0.18,
      magneticDistance: 7
    },
    particleField: {
      moduleUrl: 'https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.min.js',
      particlesDesktop: 260,
      particlesMobile: 120,
      spreadX: 13.5,
      spreadY: 8.5,
      spreadZ: 8.0,
      pointSizeDesktop: 0.052,
      pointSizeMobile: 0.064,
      opacity: 0.72,
      drift: 0.22,
      pointerRadius: 2.2,
      pointerForce: 0.12,
      maxDevicePixelRatio: 1.35
    },
    // Rede 2D compartilhada por todas as páginas. Distâncias em pixels CSS.
    spaceNetwork: {
      nodesDesktop: 54,
      nodesMobile: 28,
      connectionDistanceDesktop: 172,
      connectionDistanceMobile: 128,
      drift: 12,
      lineOpacity: 0.18,
      pointOpacity: 0.46,
      fpsDesktop: 30,
      fpsMobile: 20,
      maxDevicePixelRatio: 1.25
    },
    // Física da sua logo; logoTexture vazio reutiliza branding.logo.
    physicsShowcase: {
      moduleUrl: 'https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.min.js',
      displayMode: 'replace', // replace, blend ou static.
      placement: 'panel-logo',
      colorMode: 'source',
      logoTexture: '',
      cropTransparentPadding: 1,
      alphaThreshold: 40,
      sampleResolution: 560,
      particlesDesktop: 6000,
      particlesMobile: 3000,
      dustDesktop: 32,
      dustMobile: 12,
      logoWidth: 5.65,
      logoDepth: 0.08,
      maxDisplacement: 0.3,
      depthLayers: 3,
      particleShape: 'pixel',
      pointSizeDesktop: 0.019,
      pointSizeMobile: 0.022,
      particleOpacity: 0.86,
      colorBoost: 1.05,
      blendMode: 'normal',
      initialScatter: 0.008,
      idleWave: 0.035,
      baseTiltX: -0.004,
      baseTiltY: 0.006,
      baseTiltZ: 0,
      tiltAmountX: 0.025,
      tiltAmountY: 0.055,
      tiltAmountZ: 0.009,
      coreOpacityDesktop: 0.05, // 0 = sem base sólida; 1 = base totalmente opaca.
      coreOpacityMobile: 0.55,
      depthGlowOpacity: 0,
      ghostOpacityDesktop: 0,
      ghostOpacityMobile: 0,
      interactionRadius: 1.1,
      attraction: 0.075,
      pointerForce: 0.065,
      pulseForce: 0.2,
      damping: 0.87,
      maxDevicePixelRatio: 1.25
    },
    themePresets: [
      {
        id: 'original',
        colors: {
          background: '#0d1020',
          backgroundSoft: '#171c31',
          backgroundEnd: '#11192d',
          accent: '#7560cf',
          accentSecondary: '#4d5abf',
          accentTertiary: '#b9b3ff'
        }
      },
      {
        id: 'ocean',
        colors: {
          background: '#07131b',
          backgroundSoft: '#0b1d28',
          backgroundEnd: '#0a2230',
          accent: '#21d4fd',
          accentSecondary: '#2f80ff',
          accentTertiary: '#74f2ce'
        }
      },
      {
        id: 'ember',
        colors: {
          background: '#160d10',
          backgroundSoft: '#211217',
          backgroundEnd: '#271319',
          accent: '#ff5d73',
          accentSecondary: '#ff8a3d',
          accentTertiary: '#ffd166'
        }
      },
      {
        id: 'forest',
        colors: {
          background: '#08140f',
          backgroundSoft: '#0d1d16',
          backgroundEnd: '#10261c',
          accent: '#5ee28b',
          accentSecondary: '#20b486',
          accentTertiary: '#8de8d0'
        }
      }
    ]
  },
  locales: ['pt-BR', 'en', 'es'],
  defaultLocale: 'pt-BR',
  cvByLocale: {
    'pt-BR': 'assets/docs/curriculo-br-2026.pdf',
    'en': 'assets/docs/curriculo-en-2026.pdf',
    'es': 'assets/docs/curriculo-en-2026.pdf'
  },
  localeFiles: {
    'pt-BR': 'assets/languages/pt-BR.json?v=20261129-2',
    'en': 'assets/languages/en.json?v=20261129-2',
    'es': 'assets/languages/es.json?v=20261129-2'
  },
  languageOptions: {
    'pt-BR': { flag: '🇧🇷', label: 'Português (BR)', helper: 'Currículo em português' },
    'en': { flag: '🇺🇸', label: 'English', helper: 'Currículo em inglês' },
    'es': { flag: '🇪🇸', label: 'Español', helper: 'CV en inglés' }
  },
  contactLinks: {
    whatsapp: 'https://wa.me/5549988427624',
    email: 'mailto:trichesbruno@gmail.com',
    linkedin: 'https://www.linkedin.com/in/bruno-getten-triches/'
  },
  socialLinks: [
    { id: 'github', label: 'GitHub', icon: 'bi-github', url: 'https://github.com/BMVBrun0' },
    { id: 'linkedin', label: 'LinkedIn', icon: 'bi-linkedin', url: 'https://www.linkedin.com/in/bruno-getten-triches/' },
    { id: 'instagram', label: 'Instagram', icon: 'bi-instagram', url: 'https://www.instagram.com/bruno_getten' },
    { id: 'whatsapp', label: 'WhatsApp', icon: 'bi-whatsapp', url: 'https://wa.me/5549988427624' }
  ],
  projectLinks: {
    setta_synk: { enabled: 0, url: '' },
    aletheia: { enabled: 0, url: '' },
    whitelabel_booking: { enabled: 0, url: '' },
    xtreme_fut: { enabled: 0, url: '' },
    accessibility_plugin: { enabled: 1, url: 'https://accessibility-widget-xi.vercel.app/' },
    truco_game: { enabled: 0, url: '' },
    radar_publico: { enabled: 0, url: '' },
    support_circle: { enabled: 0, url: '' },
    media_forge: { enabled: 1, url: 'https://media-forge-pi.vercel.app/studio/image-optimize' },
    pocket_links: { enabled: 1, url: 'https://pocket-links-web.vercel.app/' },
    imobly: { enabled: 1, url: 'https://imobly-black.vercel.app/' },
    garimpei: { enabled: 1, url: 'https://garimpei-peach.vercel.app/' },
    realtime_messaging: { enabled: 0, url: '' }
  },
  projectGalleries: {
    'assets/img/portfolio/setta_synk.webp': [
      'assets/img/portfolio/setta_synk/setta_synk_01.webp',
      'assets/img/portfolio/setta_synk/setta_synk_02.webp',
      'assets/img/portfolio/setta_synk/setta_synk_03.webp',
      'assets/img/portfolio/setta_synk/setta_synk_04.webp',
      'assets/img/portfolio/setta_synk/setta_synk_05.webp',
      'assets/img/portfolio/setta_synk/setta_synk_06.webp',
      'assets/img/portfolio/setta_synk/setta_synk_07.webp',
      'assets/img/portfolio/setta_synk/setta_synk_08.webp',
      'assets/img/portfolio/setta_synk/setta_synk_09.webp',
      'assets/img/portfolio/setta_synk/setta_synk_10.webp',
      'assets/img/portfolio/setta_synk/setta_synk_11.webp',
      'assets/img/portfolio/setta_synk/setta_synk_12.webp',
      'assets/img/portfolio/setta_synk/setta_synk_13.webp'
    ],
    'assets/img/portfolio/aletheia.webp': [
      'assets/img/portfolio/aletheia/aletheia_01.webp',
      'assets/img/portfolio/aletheia/aletheia_02.webp',
      'assets/img/portfolio/aletheia/aletheia_03.webp',
      'assets/img/portfolio/aletheia/aletheia_04.webp',
      'assets/img/portfolio/aletheia/aletheia_05.webp',
      'assets/img/portfolio/aletheia/aletheia_06.webp',
      'assets/img/portfolio/aletheia/aletheia_07.webp',
      'assets/img/portfolio/aletheia/aletheia_08.webp',
      'assets/img/portfolio/aletheia/aletheia_09.webp'
    ],
    'assets/img/portfolio/whitelabel_booking.webp': [
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_01.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_02.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_03.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_04.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_05.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_06.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_07.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_08.webp',
      'assets/img/portfolio/whitelabel_booking/whitelabel_booking_09.webp'
    ],
    'assets/img/portfolio/xtreme_fut.webp': [
      'assets/img/portfolio/xtreme_fut/xtreme_fut_01.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_02.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_03.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_04.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_05.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_06.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_07.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_08.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_09.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_10.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_11.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_12.webp',
      'assets/img/portfolio/xtreme_fut/xtreme_fut_13.webp'
    ],
    'assets/img/portfolio/accessibility_plugin.webp': [
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_01.webp',
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_02.webp',
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_03.webp',
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_04.webp',
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_05.webp',
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_06.webp',
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_07.webp',
      'assets/img/portfolio/accessibility_plugin/accessibility_plugin_08.webp'
    ],
    'assets/img/portfolio/truco_game.webp': [],
    'assets/img/portfolio/pocket_links.webp': [
      'assets/img/portfolio/pocket_links/pocket_links_01.webp',
      'assets/img/portfolio/pocket_links/pocket_links_02.webp',
      'assets/img/portfolio/pocket_links/pocket_links_03.webp',
      'assets/img/portfolio/pocket_links/pocket_links_04.webp',
      'assets/img/portfolio/pocket_links/pocket_links_05.webp',
      'assets/img/portfolio/pocket_links/pocket_links_06.webp',
      'assets/img/portfolio/pocket_links/pocket_links_07.webp',
      'assets/img/portfolio/pocket_links/pocket_links_08.webp',
      'assets/img/portfolio/pocket_links/pocket_links_09.webp',
      'assets/img/portfolio/pocket_links/pocket_links_10.webp',
      'assets/img/portfolio/pocket_links/pocket_links_11.webp',
      'assets/img/portfolio/pocket_links/pocket_links_12.webp'
    ],
    'assets/img/portfolio/media_forge.webp': [
      'assets/img/portfolio/media_forge/media_forge_01.webp',
      'assets/img/portfolio/media_forge/media_forge_02.webp',
      'assets/img/portfolio/media_forge/media_forge_03.webp',
      'assets/img/portfolio/media_forge/media_forge_04.webp',
      'assets/img/portfolio/media_forge/media_forge_05.webp',
      'assets/img/portfolio/media_forge/media_forge_06.webp',
      'assets/img/portfolio/media_forge/media_forge_07.webp',
      'assets/img/portfolio/media_forge/media_forge_08.webp',
      'assets/img/portfolio/media_forge/media_forge_09.webp',
      'assets/img/portfolio/media_forge/media_forge_10.webp',
      'assets/img/portfolio/media_forge/media_forge_11.webp',
      'assets/img/portfolio/media_forge/media_forge_12.webp',
      'assets/img/portfolio/media_forge/media_forge_13.webp',
      'assets/img/portfolio/media_forge/media_forge_14.webp',
      'assets/img/portfolio/media_forge/media_forge_15.webp'
    ],
    'assets/img/portfolio/imobly.webp': [
      'assets/img/portfolio/imobly/imobly_01.webp',
      'assets/img/portfolio/imobly/imobly_02.webp',
      'assets/img/portfolio/imobly/imobly_03.webp',
      'assets/img/portfolio/imobly/imobly_04.webp',
      'assets/img/portfolio/imobly/imobly_05.webp',
      'assets/img/portfolio/imobly/imobly_06.webp',
      'assets/img/portfolio/imobly/imobly_07.webp',
      'assets/img/portfolio/imobly/imobly_08.webp',
      'assets/img/portfolio/imobly/imobly_09.webp',
      'assets/img/portfolio/imobly/imobly_10.webp',
      'assets/img/portfolio/imobly/imobly_11.webp'
    ],
    'assets/img/portfolio/garimpei.webp': [
      'assets/img/portfolio/garimpei/garimpei_01.webp',
      'assets/img/portfolio/garimpei/garimpei_02.webp',
      'assets/img/portfolio/garimpei/garimpei_03.webp',
      'assets/img/portfolio/garimpei/garimpei_04.webp',
      'assets/img/portfolio/garimpei/garimpei_05.webp',
      'assets/img/portfolio/garimpei/garimpei_06.webp',
      'assets/img/portfolio/garimpei/garimpei_07.webp',
      'assets/img/portfolio/garimpei/garimpei_08.webp',
      'assets/img/portfolio/garimpei/garimpei_09.webp'
    ],
    'assets/img/portfolio/realtime_messaging.webp': [
      'assets/img/portfolio/realtime_messaging/realtime_messaging_01.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_02.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_03.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_04.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_05.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_06.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_07.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_08.webp',
      'assets/img/portfolio/realtime_messaging/realtime_messaging_09.webp'
    ],
    'assets/img/portfolio/support_circle.webp': [
      'assets/img/portfolio/support_circle/support_circle_01.webp',
      'assets/img/portfolio/support_circle/support_circle_02.webp',
      'assets/img/portfolio/support_circle/support_circle_03.webp',
      'assets/img/portfolio/support_circle/support_circle_04.webp',
      'assets/img/portfolio/support_circle/support_circle_05.webp',
      'assets/img/portfolio/support_circle/support_circle_06.webp',
      'assets/img/portfolio/support_circle/support_circle_07.webp',
      'assets/img/portfolio/support_circle/support_circle_08.webp',
      'assets/img/portfolio/support_circle/support_circle_09.webp',
      'assets/img/portfolio/support_circle/support_circle_10.webp'
    ],
    'assets/img/portfolio/radar_publico.webp': [
      'assets/img/portfolio/radar_publico/radar_publico_01.webp',
      'assets/img/portfolio/radar_publico/radar_publico_02.webp',
      'assets/img/portfolio/radar_publico/radar_publico_03.webp',
      'assets/img/portfolio/radar_publico/radar_publico_04.webp',
      'assets/img/portfolio/radar_publico/radar_publico_05.webp',
      'assets/img/portfolio/radar_publico/radar_publico_06.webp',
      'assets/img/portfolio/radar_publico/radar_publico_07.webp',
      'assets/img/portfolio/radar_publico/radar_publico_08.webp',
      'assets/img/portfolio/radar_publico/radar_publico_09.webp',
      'assets/img/portfolio/radar_publico/radar_publico_10.webp'
    ],
    'assets/img/portfolio/coming_soon.webp': []
  }
};

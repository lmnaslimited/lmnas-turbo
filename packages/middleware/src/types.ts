import { z } from "zod"
import * as LucideIcons from "lucide-react"

export type Middleware = {
  name: string
  description: string
  version: string
}
export interface IBaseComponent {
  contentType: string
  locale: string
  // execute?(): Promise<DynamicDataType>
}
export interface IQuery<DynamicSourceType> extends IBaseComponent {
  query: string
  getQuery(): string
  executeQuery(): Promise<DynamicSourceType>
  variables?: Record<string, any>
  setVariables(variables?: Record<string, any>): void
}
export interface ITransformer<DynamicSourceType, DynamicTargetType = any>
  extends IBaseComponent {
  contentType: string
  transformationRule?: string
  // sourceData?: DynamicSourceType
  targetData?: DynamicTargetType
  query: IQuery<DynamicSourceType>
  execute(context?: Record<string, any>): Promise<DynamicTargetType>
  init?(context?: Record<string, any>): Promise<void>
  getData(): Promise<DynamicSourceType>
  performTransformation(
    idSourceData: DynamicSourceType,
  ): Promise<DynamicTargetType>
}
export interface ItransformationRule {}
export interface IsourceType {}
export interface ItargetType {}

export type TslugsSource = {
  [key: string]: {
    slug: string;
    sector?: "generic" | "transformers" | "food-processing";
  }[];
};

export type TslugsTarget = Tslug[]

export type Tslug = {
  slug: string;
  sector?: "generic" | "transformers" | "food-processing";
};
export type Tcontext = {
  blogsLocale2?: string
  blogsStatus2?: string
  locale: string
  filters?: {
    slug?: {
      eq: string
    }
    sourceId?: {
      eq: string | null
    }
    benefitType?: {
      eq: TbenefitType
    }
  } & Record<string, any>
  relatedFilters?: Record<string, any>
  status?: string
  caseStudiesLocale2?: string
  footerLocale2?: string
  pagination?: { limit: number }
  caseStudiesFilters2?: {
    heroSection?: {
      tag: {
        eq: string
      }
    }
    slug?: {
      ne: string
    }
  }
}
export type TglobalMetaSource = TglobalMeta

export type TglobalMetaTarget = TglobalMeta

export type TglobalMeta = {
  globalMeta: {
    metadataBase?: string
    robotsIndex?: boolean
    robotsFollow?: boolean
    robotsNocache?: boolean
    googleBotIndex?: boolean
    googleBotFollow?: boolean
    googleBotMaxSnippet?: number
    googleBotMaxImagePreview?: "none" | "standard" | "large"
    googleBotMaxVideoPreview?: number
    authorsName?: string
    authorsURL?: string
    creator?: string
    publisher?: string
    applicationName?: string
    icons?: TseoIcons[]
    apple?: TseoIcons[]
    shortcut?: string
    appleWebAppCapable?: boolean
    appleWebAppTitle?: string
    appleWebAppStatusBarStyle?: "default" | "black" | "black-translucent"
    manifest?: string
    schemaData?: Record<string, any>[]
  }
}

export type TpageMetadata = {
  title: string
  description: string
  keywords: { description: string }[]
  canonical: string
  ogTitle: string
  ogDescription: string
  ogUrl: string
  ogType:
    | "website"
    | "article"
    | "book"
    | "profile"
    | "music.song"
    | "music.album"
    | "music.playlist"
    | "music.radio_station"
    | "video.movie"
    | "video.episode"
    | "video.tv_show"
    | "video.other"
  ogSiteName: string
  ogLocale: string
  ogImages: TseoIcons[]
  twitterCard: "summary" | "summary_large_image" | "player" | "app"
  twitterTitle: string
  twitterDescription: string
  twitterImage: string
  twitterCreator: string
  category: string
  schemaData?: Record<string, any>[]
}

export type TseoIcons = {
  url: string
  alt?: string
  type?: string
  sizes?: string
  width?: number
  height?: number
}

export type Titems = {
  icon?: React.ReactNode | keyof typeof LucideIcons | string
  className?: string
  label?: string
  description?: string
  title?: string
  subtitle?: string
  type?: string
}

export type Theader = {
  badge?: string
  subtitle?: string
  className?: string
  headingClass?: string
  descripClass?: string
  title?: string
  highlight?: string
}

export type TcalloutProps = {
  header: Theader
  buttons: Tbutton[]
  list: Titems[]
  variant?: string
  layout?: "classic" | "simple" | string
  title?: string
  subtitle?: string
}

export type Tbutton = {
  label?: string
  href?: string
  variant?:
    | "default"
    | "outline"
    | "ghost"
    | "secondary"
    | "destructive"
    | "link"
  size?: "default" | "sm" | "lg" | "icon"
  icon?: React.ReactNode | keyof typeof LucideIcons | string
  iconPosition?: "before" | "after"
  className?: string
  formMode?: "booking" | "contact" | "download"
  benefitMode?: TbenefitType
  description?: string
}

export type TsectorOption = {
  label: string
  href: string
  sector: string
}

export type Tsubtitle = {
  startTime: string
  endTime: string
  text: string
}

export type Timage = {
  source?: string
  alternate: string
  aspectRatio?: "square" | "video" | "wide" | "auto"
  width?: string
  height?: string
  svg?: React.ReactNode | keyof typeof LucideIcons | string
  className?: string
  position?: string
  sourceId?: string
}

export type TvideoPlayerProps = {
  src: string
  sourceId?: string
}

export type TheroSection = {
  heading: Theader
  highlight?: Titems[]
  description?: string
  buttons: Tbutton[]
  image?: Timage
  sectorDropdown?: TsectorOption[]
  sectorLabel?: string;
}

type TtechStack = {
  heading: Theader
  point: Titems[]
}

export type TcardProps = {
  image?: Timage
  header?: Theader
  buttons?: Tbutton[]
  link?: Tbutton[]
  list?: Titems[]
  avatar?: Timage
  avatarDetails?: {
    label: string
    description?: string
    type?: string;
  }
  nameAndPlace?: {
    label: string
    description?: string
  }
  namePosition?: "top" | "bottom" | "left" | "right"
  footerClassName?: string
  tag?: string
  layout?: "vertical" | "horizontal"
  width?: "full" | "compact"
  onClick?: () => void
  className?: string
  buttonPosition?: string
  cardPosition?: string
  category?: string
  onButtonClick?: (mode: TformMode, formTitle?: string) => void
}

export type TcontactData = {
  address: string
  phoneLabel: string
  phoneHref: string
  emailLabel: string
  emailHref: string
  description: string
  websiteLabel: string
  websiteHref: string
  label: string
}

export type TPlanFeature = {
  tableHead: string
  pricingPlans: {
    name: string
    users: string
    warranty: string
    support: string
    db: string
    maintenance: string
    consulting: string
  }[]
  features: Titems[]
}

//component
export type TfeatureProps = {
  buttonPosition?: "header" | "bottom-left" | "bottom-center" | "bottom-right"
  layout?: "classic" | "centered"
  iShowButton?: boolean
  heading: Theader
  buttons?: Tbutton[]
  highlight?: Titems[]
}

//component
export type TlogoShowcaseProps = {
  logos: Timage[]
  variant: "marquee" | "grid"
  className?: string
  logoSize?: "small" | "medium" | "large"
  speed?: "slow" | "medium" | "fast" | number
  spacing?: "tight" | "normal" | "loose" | string
  logosPerRow?: number
  pauseOnHover?: boolean
  dimensions?: { width: number; height: number }
}

//component
export type TtrendCardProps = {
  id: string
  title: string
  description: string
  source: string
  media?: {
    url: string
    alt: string
  }
  author: string
  publishedAt: string
  formMode?: string
  btnLabel?: string
}

// solution Section
export type TsolutionSection = {
  title: string
  // header: Theader
  products: Titems[]
  details: Titems[]
  results: Theader[]
  testimonial: {
    title: string
    quote: string
    author: string
    verify: string
  }
  successCard: TcardProps
  footer: TheroSection
}

export type TlocationCard = {
  index: number
  type: string
  badge: string
  title: string
  description: string
  contacts: Titems[]
  svg: Timage
  navigation: Tbutton
  isReversed: boolean
}

// Form Type
export type TformMode =
  | "booking"
  | "contact"
  | "download"
  | "webinar"
  | undefined
  | null

export type TfieldType =
  | "text"
  | "email"
  | "phone"
  | "textarea"
  | "select"
  | "date"
  | "timezone"
  | "timeslot"
  | "checkbox"

export type TformFieldConfig = {
  name: string
  label?: string
  placeholder?: string
  type: TfieldType
  required?: boolean
  options?: { value: string; label: string }[]
  className?: string
  fieldDisplay: string
  inputClassName?: string
  validationMessage?: string
  defaultValue?: string
  loading: Titems
}

export type TformConfig = {
  formId: string
  title: string
  description?: string
  fields: TformFieldConfig[]
  submitText: string
  schema: z.ZodObject<any>
  successTitle: string
  navNext: String
  navPrevious: String
  successMessage: string
  verifiedMessage?: Titems
  unVerifiedMessage?: Titems
  showTerms?: boolean
  terms?: Tbutton
  privacy?: Tbutton
  policyDescription?: string
  // Optional Strapi-driven, locale-safe progress captions for the multi-step
  // contact form. Chosen by steps remaining; falls back to English if absent.
  stepCaptions?: {
    fewToComplete?: string
    oneMoreInput?: string
    almostDone?: string
  }
}

export type TdynamicFormProps = {
  config: TformConfig
  onSuccess: (message: string, title: string) => void
  onSuccessfulSubmit?: (payload: {
    formData: Record<string, unknown>
    formId: string
    formTitle?: string
    source?: string
    meta?: Record<string, unknown>
  }) => void | Promise<void>
  onCancel?: () => void
  className?: string
  defaultValues?: Record<string, any>
  hideCardHeader?: boolean
  pdfData?: any
  data?: any
}

export type TapiResponse = {
  message?: string
  error?: string
  data?: any
}

export type Tslot = {
  time: string
  availability: boolean
}

export type TslotResponse = {
  message?: string
  data?: Tslot[]
  error?: string
}
//types for appointment settings response
export type TappointmentSettings = {
  advance_booking_days: number
  appointment_duration: number
  success_redirect_url?: string
}
//types for appointment availability 
export type TappointmentAvailability = {
  settings: TappointmentSettings
  rangeStart: string
  rangeEnd: string
  availableDates: string[]
  slotsByDate: Record<string, Tslot[]>
}

export type TappointmentAvailabilityResponse = {
  data?: TappointmentAvailability
  error?: string
}

//API
export type TcontactApi = {
  formData: {
    name: string
    job: string
    company: string
    email: string
    phone: string
  }
  recaptchaToken: string
}

export type TleadApi = {
  name: string
  email: string
  recaptchaToken: string
}

// Navbar
export type TnavbarSource = {
  navbar: Tnavbar
  loginAndSignUp?:{
    OnlyInTestingPhase?: boolean
    TestUserAllowed?: {
      label?: string
      value?: string
    }[]
  }
}
export type TnavbarTarget = {
  navbar: Tnavbar
  loginAndSignUp?:{
    OnlyInTestingPhase?: boolean
    TestUserAllowed?: {
      label?: string
      value?: string
    }[]
  }
}
export type Tnavbar = {
  logo: Tbutton
  menu: Tbutton[]
  product: Tbutton[]
  accelerator?: Tbutton[]
  industry: Tbutton[]
  more: Tbutton[]
  language: Tbutton[]
  profileSettings?: Tbutton[]
}

// Footer
export type TfooterSource = {
  footer: Tfooter
}
export type TfooterTarget = {
  footer: Tfooter
}
export type Tfooter = {
  companyName: string
  companyInfo: string
  menu: Titems[]
  social: Tbutton[]
  product: Tbutton[]
  more: Tbutton[]
  contact: TcontactData
  policies: Tbutton[]
  language: Tbutton[]
}

// home
export type ThomePageSource = {
  home: Thome
}
export type ThomePageTarget = {
  home: Thome
}
export type Thome = {
  heroSection: TheroSection
  problemSection: TfeatureProps[]
  calloutSection: TcalloutProps[]
  faqSection: TcalloutProps
  socialSection: TheroSection
  trendingNowSection: TcalloutProps
  testimonials: TcardProps[]
  successClients: Timage[]
  // Home page Problem & Solution Section
  problemSolutionHeader: Theader
  problemSolutionSection: TproblemSolutionSection;
  productArchitectureHeader: Theader;
  productArchitectureSection: TproductArchitectureSection[];
  metaData: TpageMetadata
}
// Home page Product Architecture Section

export type TproductArchitectureSection = {
  category: string;
  title: string;
  subtitle: string;
  products: TproductArchitectureProduct[];
};


export type TproductArchitectureProduct = {
  title: string;
  subtitle: string;
  highlight?: string;
  badge?: string;
  href?: string;
  buttons: Tbutton[];
};

// Home page Problem & Solution Section
export type TproblemSolutionSection = {
  mainProblems: TmainProblem[];
};

export type TmainProblem = {
  title: string;
  subtitle?: string;
  highlight?: string;
  badge?: string;
  subProblems: TsubProblem[];
};

export type TsubProblem = {
  title: string;
  description: string;
  solutionTitle: string;
  solutionDescription: string;
  button: TproblemSolutionButton;
};

export type TproblemSolutionButton = Tbutton;

// trending now
export type TtrendsPageSource = {
  trend: Ttrend
}
export type TtrendsPageTarget = {
  trend: Ttrend
}
type TnoiseSection = {
  heading: Theader
  point: Titems[]
}
type Ttrend = {
  heroSection: TheroSection
  frustrationSection: [Theader, TcalloutProps]
  noiseSection: TnoiseSection[]
  trendingSection: Theader
  showAll: Tbutton
  calloutSection: TcalloutProps
  metaData: TpageMetadata
}

// career
export type TcareerPageSource = {
  career: Tcareer
}
export type TcareerPageTarget = {
  career: Tcareer
}
type GuideSection = [
  {
    heading: Theader
    point: Titems[]
  },
  Tbutton,
]
type Tcareer = {
  heroSection: TheroSection
  challengeSection: TheroSection
  guideSection: GuideSection
  jobsSection: TcalloutProps
  planSection: TheroSection
  trendingSection: Theader
  trendingFooter: Tbutton[]
  metaData: TpageMetadata
}
// about us
export type TaboutUsPageSource = {
  aboutUs: TaboutUs
}
export type TaboutUsPageTarget = {
  aboutUs: TaboutUs
}
type TaboutUs = {
  heroSection: TheroSection
  valuesSectionHeaderFooter: TcalloutProps
  valuesSection: Theader[]
  timeLineHeader: Theader
  previousYears: Titems[]
  currentAndBeyondYears: TheroSection
  testimonialHeader: Theader
  testimonalCard: TcardProps[]
  ctaSection: TcalloutProps
  metaData: TpageMetadata
}

export type TformsPageSource = {
  forms: TformConfig[]
}
export type TformsPageTarget = {
  forms: TformConfig[]
}

// terms and conditions
export type TtermsAndConditionsPageSource = {
  termsAndCondition: TtermsAndCondition
}
export type TtermsAndConditionsPageTarget = {
  termsAndCondition: TtermsAndCondition
}
type TtermsAndCondition = {
  header: Theader
  acknowledgment: string
  faq: TtechStack
  contact: TcontactData
  metaData: TpageMetadata
}

// privacy policy
export type TprivacyPolicyPageSource = {
  privacyPolicy: TprivacyPolicy
}
export type TprivacyPolicyPageTarget = {
  privacyPolicy: TprivacyPolicy
}
type TprivacyPolicy = {
  header: Theader
  acknowledgment: string
  faq: TtechStack
  contact: TcontactData
  metaData: TpageMetadata
}

// pricing
export type TpricingPageSource = {
  pricing: Tpricing
}
export type TpricingPageTarget = {
  pricing: Tpricing
}
export type Tpricing = {
  heroSection: TheroSection
  problemSection: TcalloutProps
  planHeader: Theader
  planSection: TPlanFeature
  planFooter: TcalloutProps
  testimonialHeader: TcalloutProps
  testimonialSection: TcardProps[]
  faqSection: TtechStack
  guideHeader: Theader
  guideCategories: Titems[]
  guideTableHeader: Titems[]
  guideSection: Theader[]
  guideFooter: TcalloutProps
  guideCallout: Theader
  ctaSection: TheroSection
  metaData: TpageMetadata
  json?: Record<string, unknown>
}

// industries
export type TindustriesPageSource = Tindustries
export type TindustriesPageTarget = Tindustries
export type Tindustry = {
  slug: string
  heroSection: TheroSection
  problemSection: TcalloutProps
  featuresSectionHeader: Theader
  feature: {
    header?: Theader
    image?: Timage
    card?: TcardProps
  }[]
  allFeatureHeader: Theader
  allFeatureCard: TcardProps[]
  cta: TcalloutProps
  faqSection: TcalloutProps
  successStoryHeaderFooter: TcalloutProps
  successStoryCard: TcardProps[]
  metaData: TpageMetadata
}
export type Tindustries = {
  industries: Tindustry[]
  caseStudies: TcaseStudy[]
}

//solutions
export type TsolutionPageSource = {
  solution: Tsolution
  caseStudies: TcaseStudy[]
  home: {
    successClients: Timage[]
  }
}
export type TsolutionPageTarget = {
  solution: Tsolution
  caseStudies: TcaseStudy[]
  home: {
    successClients: Timage[]
  }
}
export type Tsolution = {
  heroSection: TheroSection
  problemSection: TcalloutProps
  guideHeader: Theader
  guideSection: TcardProps[]
  guideFooter: TcalloutProps
  planHeader: Theader
  planCard: TcardProps[]
  planFooter: TcalloutProps
  solutionHeader: Theader
  solutionSection: TcardProps[]
  solutionFooter: TcalloutProps
  successHeader: Theader
  successSection: TcardProps[]
  successFooter: TcalloutProps
  storyHeader: Theader
  storySection: TcardProps[]
  storyFooter: Tbutton
  calloutHeader: Theader
  calloutCard: TcardProps[]
  calloutSection: TcalloutProps
  calloutFooter: TcalloutProps
  metaData: TpageMetadata
}

// casestudies
export type TrichTextNode = {
  type: string;
  children?: TrichTextNode[];
  text?: string;
  bold?: boolean;
  italic?: boolean;
  format?: string;
}

export type TpdfSection = {
  sectionName: string;
  paragraph: TrichTextNode[];
}
export type TcaseStudiesPageSource = TcaseStudies
export type TcaseStudiesPageTarget = TcaseStudies
export type TcaseStudy = {
  slug: string
  name: string
  pdfName: string
  heroSection: TcardProps
  problemSection: TcalloutProps
  solutionSection: TsolutionSection
  sidebarData: TcardProps[]
  relatedCaseStudies: TcardProps[]
  ctaSection?: TcalloutProps[]
  conclusion?: Theader
  moreCaseStudies?: Theader
  pdfDownloadContent?: TpdfSection[]
}
export type TcaseStudies = {
  caseStudies: TcaseStudy[]
  footer: Tfooter
  allCaseStudies: TcaseStudy[]
}

//products
export type TproductsPageSource = {
  products: Tproducts[]
}
export type TproductsPageTarget = {
  products: Tproducts[]
}
export type Tproducts = {
  slug: string
  sector: "generic" | "transformers" | "food-processing"
  heroSection: TheroSection
  problemsHeader: Theader
  problemsSection: TcalloutProps
  solutionsHeaderFooter: TcalloutProps
  solutionsCard: TcalloutProps[]
  guideSectionHeaderFooter: TcalloutProps
  guideFeature: TheroSection[]
  youtubeVideoHeader?: Theader | null;
  youtubeVideoSection?: Timage | null;
  successStoryHeaderFooter: TcalloutProps
  successStoryCard: TcardProps[]
  successStoryHighlight: Titems[]
  pricingSectionHeaderFooter: TcalloutProps
  pricingHighlight: TcalloutProps
  faqSection: TcalloutProps
  ctaSectionHeader: Theader
  ctaSection: TcalloutProps
  metaData: TpageMetadata
}

// Contact
export type TcontactSource = {
  contact: Tcontact
  forms: TformConfig[]
}
export type TcontactTarget = {
  contact: Tcontact
  forms: TformConfig[]
}
export type Tcontact = {
  header: Theader[]
  contactForm: TformFieldConfig[]
  bookingForm: TformFieldConfig[]
  metaData: TpageMetadata
  locationHeadline: string
  locationHeader: Theader
  locationCard: TlocationCard[]
}

// Event
export type TeventPageSource = {
  event: Tevent
}
export type TeventPageTarget = {
  event: Tevent
}
export type Tevent = {
  heroSection: TheroSection
  metaData: TpageMetadata
}

//job api
export type JobOpening = {
  name: string
  job_title: string
  status: string
  designation: string
  custom_excerpt_description: string
  custom_job_location?: string
  _user_tags: string[]
  creation: string
  route: string
}

export type JobFilters = {
  role: string[]
  location: string[]
}

export type JobData = {
  id: string
  title: string
  location: string
  role: string
  description: string
  applyUrl: string
}

export type MappedResult = {
  filters: JobFilters
  data: JobData[]
}

//tweeter
export type TwitterUser = {
  id: string
  name: string
  username: string
}

export type TwitterMedia = {
  media_key: string
  url?: string
  alt_text?: string
  preview_image_url?: string
}

export type TwitterTweet = {
  id: string
  created_at: string
  text: string
  author_id: string
  attachments?: {
    media_keys: string[]
  }
}

export type TwitterApiResponse = {
  data: TwitterTweet[]
  includes?: {
    users?: TwitterUser[]
    media?: TwitterMedia[]
  }
}

// subtitle
export type TsubtitleSource = {
  subtitles: TsubtitleItem[]
}

export type TsubtitleTarget = {
  subtitles: TsubtitleItem[]
}

export type TsubtitleItem = {
  sourceId: string
  subtitle: Tsubtitle[]
}

export type TbenefitQuestionItemTarget = {
  questionid: string
  question: string
  options?: string[]
  inputType: "text" | "number" | "options"
  key: string
}

export type TbenefitQuestionTarget = {
  benefitType: TbenefitType
  questions: TbenefitQuestionItemTarget[]
}

export type TbenefitQuestionsPageTarget = {
  benefitQuestions: TbenefitQuestionTarget[]
}

export type TbenefitQuestionItemSource = {
  questionId: string
  key: string
  inputType: string
  question: string
  options: {
    value: string
  }[]
}

export type TbenefitQuestionSource = {
  benefitType: TbenefitType
  questions: TbenefitQuestionItemSource[]
}

export type TbenefitQuestionsPageSource = {
  benefitQuestions: TbenefitQuestionSource[]
}

export type TbenefitType =
  | "roi_calculator"
  | "pipeline_audit"
  | "cpq_maturity_scan"
  | "sales_cycle_analyzer"
  | "tender_complexity_score"

export type TbenefitContext = {
  benefitType: TbenefitType
  industry: string
  entryPage: string
  leadSource: string
  userIntent: string
}

export interface TuserSession {
  sessionId: string
  anonymousId: string
  identity?: {
    name: string
    email: string
    lensLeadId?: string
  }
  enrichment?: {
    ip?: string
    city?: string
    region?: string
    country?: string
    org?: string
    enrichedAt?: string
  }
  benefitHistory?: {
    benefitType: string
    lastCalculatedAt: string
    lastScore?: number
  }[]
}

// export type TbenefitPdfData = {
//   type: "benefit"
//   benefitType: TbenefitType
//   result?: {
//       summary: string
//       score?: number
//       recommendation?: string
//   }
//   answers: Record<string, string>
//   session?: TuserSession | null
//   content: TbenefitPdfContent
// }

export type TbenefitRoiStage = {
  activity: string;
  allocationWeight: number;
  manualTimeMinutes: number;
  manualTimeHours: number;
  lensCpqTimeMinutes: {
    min: number;
    max: number;
  };
  timeSavedMinutes: {
    min: number;
    max: number;
  };
  improvementPercentage: {
    min: number;
    max: number;
  };
};

export type TbenefitRoiMetrics = {
  customerInputs: {
    totalQuotePreparationTime: number;
    monthlyQuoteVolume: number;
    employeesInvolved: number;
  };

  assumptions: {
    workingMinutesPerDay: number;
    totalAllocationWeight: number;
    allocationMethod: string;
    cpqTimeMethod: string;
  };

  overall: {
    manualQuotationTimeMinutes: number;
    lensCpqQuotationTimeMinutes: {
      min: number;
      max: number;
    };
    timeSavedPerQuotationMinutes: {
      min: number;
      max: number;
    };
    overallImprovementPercentage: {
      min: number;
      max: number;
    };
    monthlyTimeSavedHours: {
      min: number;
      max: number;
    };
    annualTimeSavedHours: {
      min: number;
      max: number;
    };
    monthlyTimeSavedWorkingDays: {
      min: number;
      max: number;
    };
    annualTimeSavedWorkingDays: {
      min: number;
      max: number;
    };
    potentialQuotationCapacityIncreasePercentage?: {
      min: number;
      max: number;
    };
  };

  stageComparison: TbenefitRoiStage[];
};

export type TbenefitPdfData = {
  type: "benefit";
  benefitType: TbenefitType;

  result?: {
    summary: string;
    score?: number;
    recommendation?: string;
    metrics?: TbenefitRoiMetrics;
  };

  answers: Record<string, string>;
  session?: TuserSession | null;
  content: TbenefitPdfContent;
};

export type TbenefitPdfContent = {
  benefit_type: string
  header: Theader
  sections: TcalloutProps[]
  performanceAndUserAnswer: TcalloutProps
  analysis: TcalloutProps
  recommendations: {
    min: number
    max: number
    message: string
  }[]
  scoreOverview: Theader
  ctaSection: TcalloutProps
  nextSteps: TcalloutProps
  footer: Theader
}

export type TbenefitChat = {
  welcomeBackText: string
  welcomeNewText: string
  aiThinking: string
  working: string
  sendButton: string
  followUpTitle: string
  result: string
  scroreText: string
  recommendationText: string
  chatbuttons: Tbutton[]
  startFlowText: string
  streamFlow: { value: string; label: string }
}

export type TbenefitChatSource = {
  benefitCreatorChatSetup: TbenefitChat
}
export type TbenefitChatTarget = {
  benefitCreatorChatSetup: TbenefitChat
}

export type TbenefitPdfContentSource = {
  benefitPdfContents: TbenefitPdfContent[]
}
export type TbenefitPdfContentTarget = {
  benefitPdfContents: TbenefitPdfContent[]}
//blog page

export type TblogPageSource = {
  blogs: Tblog[]
  blogHome: TblogHome
}

export type TblogPageTarget = {
  blogs: Tblog[]
  blogHome: TblogHome
}

export type TblogHome = {
  blogHeader: Theader
  metaData: TpageMetadata
  ctaSection: TcalloutProps
}

export type Tblog = {
  slug: string
  featuredBlog: boolean
  blogHeader: {
    author?: string | null
    blogExert: string | null
    blogTitle: string
    category: string
    publishingDate: string | null
    image: string
  }
}
//Individual Article Page
export type TblogArticleSource = {
  blogs: TblogArticle[]
  relatedBlogs: TblogRelatedArticle[]
}

export type TblogArticleTarget = {
  blogs: TblogArticle[]
  relatedBlogs: TblogRelatedArticle[]
}

export type TblogArticle = {
  advertisement: {
    buttons: Tbutton[]
    header: Theader
    category?: string
    image?: Timage
  }[]
  blogContent: string
  blogHeader: {
    author?: string
    blogExert: string
    blogTitle: string
    category: string
    publishingDate: string
    image: string
  }
  ctasection: {
    title?: string
    subtitle?: string
    buttons: Tbutton[]
  }
  metaData: TpageMetadata
}

export type TblogRelatedArticle = {
  slug: string
  blogHeader: {
    blogTitle: string
    blogExert: string
    category: string
    image: string
    publishingDate: string
  }
}

export type TchartSeries = {
  label: string;
  values: number[];
}

export type TchartData = {
  type: string;

  title?: string;

  categories: string[];

  series: TchartSeries[];

  options?: {
    showLegend?: boolean;
    showLabels?: boolean;
    stacked?: boolean;
    [key: string]: any;
  };
}

export type TNewsletterSubscriptionProps = {
  placeholder: string;
  buttonLabel: string;
  buttonPendingLabel?: string;
  variant?: "sm" | "lg";
  source:string
};
// This file defines TypeScript types and interfaces used throughout the multi-step contact form implementation.

export interface ContactFormData {
    fullName: string;
    email: string;
    companyName: string;
    phone: string;
    message: string;
    newsletter: boolean;
}

export interface StepProps {
    formData: ContactFormData;
    setFormData: React.Dispatch<React.SetStateAction<ContactFormData>>;
    nextStep: () => void;
    prevStep: () => void;
}

export interface MultiStepFormProps {
    onSubmit: (data: ContactFormData) => Promise<void>;
    initialData?: ContactFormData;
}

export interface Step {
    id: string;
    component: React.FC<StepProps>;
}

export type TContactFormValues = {
    fullName: string;
    email: string;
    companyName: string;
    phone: string;
    message: string;
    newsletter: boolean;
};

/**
 * A step in the multi-step contact form. Steps are derived at runtime from the
 * Strapi field configuration (chunked into groups), so nothing here is hardcoded.
 */
export type TresolvedContactStep = {
  id: string
  fields: TformFieldConfig[]
}

export type TbannerProps = {
  forAllPages: boolean;
  gobalBannerContent: TcalloutProps;
  specificPageControl: TcalloutProps[];
};

export type TbannerSource = {
  bannerSetting : TbannerProps
}

export type TbannerTarget = {
  bannerSetting : TbannerProps
}


export type TUserProfile = {
  name: string;
  email: string;
  picture: string;
}

export type TAuthContextProps = {
  user: TUserProfile | null;
  loading: boolean;
  logout: () => void;
}

// Main single type configuration dictionary matching your Strapi structure
export type TLoginForm = {
  loginTitle: string;
  loginSubtitle: string;
  signupTitle: string;
  signupSubtitle: string;
  
  usernameLabel: string;
  usernamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  
  loginSubmitButton: string;
  loginSubmittingButton: string;
  signupSubmitButton: string;
  signupSubmittingButton: string;
  
  googleButtonText: string;
  dividerText: string;
  
  loginFooterText: string;
  loginFooterAction: string;
  signupFooterText: string;
  signupFooterAction: string;
  
  signupSuccessMessage: string;

  errDefaultFallback?: string;

  resetTitle: string;
  resetSubtitle: string;
  resetSubmitButton: string;
  resestSubmittingButton: string;
  resetFooterText: string;
  resetFooterAction: string;
  resetPwdSuccessMessage: string
  resetLabel:string

  signupSuccessTitle: string
  resetSuccessTitle: string
  redirectButton: Tbutton
  // the content of login access form
  accessVerifyContent?: Record<string, unknown>
  doctypeDetails: Record<string, any> //details of the doctype used for access verigication
}

export type TLoginSource = {
  loginAndSignUp: TLoginForm
}
export type TLoginTarget = {
  loginAndSignUp: TLoginForm
}

export type TEnvSource = {
  env: {
    url: string
    token: string
    platformUrl: string
    platformToken: string
  }
}
export type TEnvTarget = {
  env:  {
    url: string
    token: string
    platformUrl: string
    platformToken: string
  }
}

// ======================

export type TchatRole = "assistant" | "user" | "system"

export type TchatMessage = {
  id: string
  role: TchatRole
  content: string
  timestamp: number
}

export const LBenefitAnswerSchema = z.object({
  questionId: z.string().min(1),
  value: z.union([z.string(), z.number()]),
})

export const LBenefitRunRequestSchema = z.object({
  benefitType: z.string().min(1),
  sessionId: z.string().min(1),
  answers: z.array(LBenefitAnswerSchema).min(1),
  stage: z.enum(["standard_completed", "followup"]),
})

export const LN8NResultSchema = z.object({
  followup_required: z.boolean(),

  followupQuestions: z
    .array(
      z.object({
        id: z.string(),
        prompt: z.string(),
      })
    )
    .optional(),

  result: z
    .object({
      score: z.number().optional(),
      summary: z.string(),
      recommendation: z.string().optional(),

      metrics: z
        .object({
          customerInputs: z.object({
            totalQuotePreparationTime: z.number(),
            monthlyQuoteVolume: z.number(),
            employeesInvolved: z.number(),
          }),

          assumptions: z.object({
            workingMinutesPerDay: z.number(),
            totalAllocationWeight: z.number(),
            allocationMethod: z.string(),
            cpqTimeMethod: z.string(),
          }),

          overall: z.object({
            manualQuotationTimeMinutes: z.number(),

            lensCpqQuotationTimeMinutes: z.object({
              min: z.number(),
              max: z.number(),
            }),

            timeSavedPerQuotationMinutes: z.object({
              min: z.number(),
              max: z.number(),
            }),

            overallImprovementPercentage: z.object({
              min: z.number(),
              max: z.number(),
            }),

            monthlyTimeSavedHours: z.object({
              min: z.number(),
              max: z.number(),
            }),

            annualTimeSavedHours: z.object({
              min: z.number(),
              max: z.number(),
            }),

            monthlyTimeSavedWorkingDays: z.object({
              min: z.number(),
              max: z.number(),
            }),

            annualTimeSavedWorkingDays: z.object({
              min: z.number(),
              max: z.number(),
            }),

            potentialQuotationCapacityIncreasePercentage: z
              .object({
                min: z.number(),
                max: z.number(),
              })
              .optional(),
          }),

          stageComparison: z.array(
            z.object({
              activity: z.string(),
              allocationWeight: z.number(),
              manualTimeMinutes: z.number(),
              manualTimeHours: z.number(),

              lensCpqTimeMinutes: z.object({
                min: z.number(),
                max: z.number(),
              }),

              timeSavedMinutes: z.object({
                min: z.number(),
                max: z.number(),
              }),

              improvementPercentage: z.object({
                min: z.number(),
                max: z.number(),
              }),
            })
          ),
        })
        .optional(),
    })
    .optional(),
});

export type TbenefitRunRequest = z.infer<typeof LBenefitRunRequestSchema>
export type Tn8NResult = z.infer<typeof LN8NResultSchema>

// export const LBenefitAnswerSchema = z.object({
//   questionId: z.string().min(1),
//   value: z.union([z.string(), z.number()]),
// })

// export const LBenefitRunRequestSchema = z.object({
//   benefitType: z.string().min(1),
//   sessionId: z.string().min(1),
//   answers: z.array(LBenefitAnswerSchema).min(1),
//   stage: z.enum(["standard_completed", "followup"]),
// })


export type TworkflowStatus = "idle" | "discovering" | "running" | "completed"



export type TdiscoveryQuestion = {
  questionid: string
  question: string
  options?: string[]
  inputType: "text" | "number" | "options"
  key: string
}

export type TbenefitResult = {
  analysis: string
  score: number
  recommendation: string
  northStarAction: string
}

export interface TuserSession {
  sessionId: string
  anonymousId: string
  identity?: {
    name: string
    email: string
    lensLeadId?: string
  }
  enrichment?: {
    ip?: string
    city?: string
    region?: string
    country?: string
    org?: string
    enrichedAt?: string
  }
  benefitHistory?: {
    benefitType: string
    lastCalculatedAt: string
    lastScore?: number
  }[]
}

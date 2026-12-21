import {
  IQuery,
  TpricingPageSource,
  TproductsPageSource,
  TcareerPageSource,
  TtrendsPageSource,
  TindustriesPageSource,
  TtermsAndConditionsPageSource,
  TprivacyPolicyPageSource,
  TslugsSource,
  ThomePageSource,
  TnavbarSource,
  TfooterSource,
  TcontactSource,
  TsolutionPageSource,
  TcaseStudiesPageSource,
  TaboutUsPageSource,
  TeventPageSource,
  TformsPageSource,
  TsubtitleSource,

  // HEAD additions
  TbenefitQuestionsPageSource,
  TbenefitChat,
  TbenefitPdfContent,

  // main additions
  TblogPageSource,
  TblogArticleSource,
  TbannerSource,
  TLoginSource,
  TEnvSource,
} from "../types";

import { client } from "../lib/apollo-client";
import { gql } from "@apollo/client";
import { PostHog } from "posthog-node";

const posthog = new PostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
  host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
});
// The clQuery class implements the Iquery interface and provides a base implementation for executing GraphQL queries.
export abstract class clQuery<DynamicSourceType> implements IQuery<DynamicSourceType> {
  query: string;
  versionQuery: string;
  contentType: string;
  locale: string;
  variables?: Record<string, any>;
  // The getQuery method is abstract and must be implemented by subclasses to return the actual GraphQL query string.
  abstract getQuery(): string;

  // ADD to include authorization for
  // certain content type, when required
  protected authRequired = false;

  // By default, the version query is the changable query.
  // if version query fails, the standard query will be executed.
  getVersionQuery(): string {
    return this.getQuery();
  }

  async executeQuery(): Promise<DynamicSourceType> {
    try {
      // first try the version query
      return await this.fetchQuery(this.versionQuery);
    } catch (versionError) {
      try {
        console.dir(versionError, { depth: null });
        posthog.captureException(versionError, undefined, {
          location: "clQuery.executeQuery",
          contentType: this.contentType,
          queryType: "versionQuery",
          operation: "executeQuery",
        });
  
        await posthog.flush();
      } catch {}
  
      if (this.versionQuery !== this.query) {
        try {
          // Try the stable standard query if the version query is different
          return await this.fetchQuery(this.query);
        } catch (fallbackError) {
          console.log("fallback query exception")
          console.dir(fallbackError, { depth: null });
          throw fallbackError;
        }
      }
  
      throw versionError;
    }
  }

  private async fetchQuery(query: string): Promise<DynamicSourceType> {
    const { data } = await client.query({
      query: gql`
        ${query}
      `,
      variables: this.variables || {},
      fetchPolicy: "no-cache",
      // include authoriztaion only for
      // sensitive content type
      // using authRequired attr
      context: this.authRequired
      ? {
          headers: {
            Authorization: `Bearer ${process.env.STRAPI_TOKEN}`,
          },
        }
      : undefined,
    });
    return data as DynamicSourceType;
  }

  setVariables(variables: Record<string, any>): void {
    this.variables = variables;
  }
  constructor(iContentType: string) {
    this.contentType = iContentType;
    this.locale = "en";
    this.query = this.getQuery();
    this.versionQuery = this.getVersionQuery();
  }
}

// The clQueryTrends class extends the clQuery class and provides a specific implementation for the "Trends" query.
export class clQuerySlug extends clQuery<TslugsSource> {
  includeSector: boolean;
  constructor(iContentType: string, includeSector = false) {
    super(iContentType);
    this.includeSector = includeSector;
    // Regenerate queries after includeSector is initialized
    this.query = this.getQuery();
    this.versionQuery = this.getVersionQuery();
  }

  getQuery(): string {
    return `
      query Slugs {
        ${this.contentType} {
          slug
          ${this.includeSector ? "sector" : ""}
        }
      }`;
  }
}

export class clQueryGlobalMeta extends clQuery<TnavbarSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query GlobalMeta {
  globalMeta {
      metadataBase
      robotsIndex
      robotsFollow
      robotsNocache
      googleBotIndex
      googleBotFollow
      googleBotMaxSnippet
      googleBotMaxImagePreview
      googleBotMaxVideoPreview
      authorsName
      authorsURL
      creator
      publisher
      applicationName
      icons {
        url
        type
        sizes
      }
      apple {
        url
        type
        sizes
      }
      shortcut
      appleWebAppCapable
      appleWebAppTitle
      appleWebAppStatusBarStyle
      manifest
      schemaData
  }
}`;
  }
}

export class clQueryNavbar extends clQuery<TnavbarSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Navbar($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    locale
    logo {
      label
      href
    }
    menu {
      label
      href
      icon
    }
    product {
      label
      href
      description
      icon
    }
    accelerator {
      label
      href
      description
      icon
    }
    industry {
      label
      href
      description
      icon
    }
    more {
      label
      href
    }
    language {
      label
      description
      icon
    }
  }
}`;
  }

  // version query for navbar, included profileSettings
  getVersionQuery(): string {
    return `
  query Navbar($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    locale
    logo {
      label
      href
    }
    menu {
      label
      href
      icon
    }
    product {
      label
      href
      description
      icon
    }
    accelerator {
      label
      href
      description
      icon
    }
    industry {
      label
      href
      description
      icon
    }
    more {
      label
      href
    }
    language {
      label
      description
      icon
    }
    profileSettings {
      label
      href
      description
      icon
    }
  }
  loginAndSignUp(status: $status, locale: $locale) {
    TestUserAllowed {
      label
      value
    }
    OnlyInTestingPhase
  }
}`;
  }
}

export class clQueryFooter extends clQuery<TfooterSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Footer($locale: I18NLocaleCode, $status: PublicationStatus) {
    ${this.contentType}(locale: $locale, status: $status) {
      companyName
      companyInfo
      social {
        label
        href
        icon
      }
      menu {
        label
        description
        icon
      }
      product {
        label
        href
      }
      more {
        label
        href
      }
      contact {
        address
        phoneLabel
        phoneHref
        emailLabel
        emailHref
      }
      policies {
        label
        href
      }
      language {
        label
        description
        icon
      }
    }
  }`;
  }
}

export class clQueryHome extends clQuery<ThomePageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Home($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
   heroSection {
      heading {
        title
        subtitle
        highlight
        badge
      }
      description
      buttons {
        label
        href
        icon
        formMode
        variant
        benefitMode
      }
      image {
      source
        alternate
      }
    }
    problemSection {
      highlight {
        label
        description
        icon
      }
      buttons {
        label
        href
        icon  
      }
      heading {
        title
        subtitle
        highlight
        badge
      }
    }
    faqSection {
      title
      list {
        label
        description
      }
    }
    calloutSection {
      header {
        title
        subtitle
      }
      buttons {
        label
        formMode
        variant
        icon
      }
      title
      subtitle
      list {
        label
        icon
        description
      }
    }
    socialSection {
      heading {
        title
        subtitle
      }
      description
      highlight {
        label
        description
      }
      buttons {
        label
        href
        icon
      }
    }
    problemSolutionHeader {
      title
      subtitle
      highlight
      badge
    }

    problemSolutionSection {
      mainProblems {
        title
        subtitle
        highlight
        badge
        subProblems {
          title
          description
          solutionTitle
          solutionDescription
          button {
            label
            href
            icon
            formMode
            benefitMode
            description
            variant
          }
        }
      }
    }
    productArchitectureHeader {
      title
      subtitle
      highlight
      badge
    }
    productArchitectureSection {
      category
      title
      subtitle
      products {
        title
        subtitle
        highlight
        badge
        href
          buttons {
            icon
            formMode
            description
            label
            href
            variant
          }
        }
      }
    trendingNowSection {
      header {
        title
        subtitle
      }
      title
      subtitle
      buttons {
        label
        href
        description
        icon
        variant
      }
    }
      testimonials {
        header {
          title
          subtitle
          }
        avatar {
          svg
          alternate
          source
        }
        avatarDetails {
          icon
          label
          description
          type
        }
        image {
          svg
          alternate
          source
        }
        tag
        category
      }
    successClients {
      svg
      source
      alternate
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
}

export class clQueryTrends extends clQuery<TtrendsPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Trend($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
   heroSection {
      heading {
        title
        subtitle
        highlight
      }
      description
      buttons {
        label
        href
        icon
        formMode
        variant
      }
    }
    frustrationSection {
      ... on ComponentCoreHeader {
        title
      }
      ... on ComponentSharedCallout {
        header {
          title
        }
        buttons {
          label
          formMode
          variant
          icon
        }
        title
        subtitle
      }
    }
    noiseSection {
      heading {
        title
        subtitle
      }
      point {
        label
        description
      }
    }
    trendingSection {
      title
      highlight
      subtitle
    }
    showAll {
      label
      description
    }
    calloutSection {
      header {
        title
      }
      title
      buttons {
        icon
        label
        variant
        formMode
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
}

export class clQueryCareer extends clQuery<TcareerPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Career($locale: I18NLocaleCode, $status: PublicationStatus) {
   ${this.contentType}(locale: $locale, status: $status) {
  heroSection {
      heading {
        title
        subtitle
        highlight
        badge
      }
      description
      buttons {
        label
        href
        icon
        formMode
        variant
      }
    image {
      source
        alternate
    }
  }
  challengeSection {
      heading {
        title
        subtitle
        badge
      }
      highlight {
        label
        description
      }
      image {
        source
        alternate
      }
      buttons {
        label
        href
        icon
      }
    }
    guideSection {
      ... on ComponentSharedTeckStack {
        heading {
          title
          subtitle
          badge
        }
        point {
          icon
          title:label
          subtitle:description
        }
      }
      ... on ComponentCoreButton {
        label
        href
      }
    }
    jobsSection {
      header {
        title
        subtitle
        highlight
      }
      list {
        title:label
        subtitle:description
      }
      buttons {
        label
        href
        formMode
        description
        icon
        variant
      }
    }
    planSection {
      heading {
        title
        subtitle
        badge
        highlight
      }
      highlight {
        title:label
        subtitle:description
      }
      image {
        source
        alternate
      }
      buttons {
        label
        href
        variant
        icon
      }
    }
    trendingSection {
      title
      highlight
      subtitle
    }
    trendingFooter {
      label
      description
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
}

export class clQueryAboutUs extends clQuery<TaboutUsPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query AboutUs($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    heroSection {
      heading {
        title
        subtitle
      }
      highlight {
        label
      }
    }
    valuesSectionHeaderFooter {
      header {
        title
        subtitle
        badge
      }
      title
    }
    valuesSection {
      title
      subtitle
      highlight
      badge
    }
    previousYears {
      label
      icon
      description
    }
    currentAndBeyondYears {
      heading {
        title
        subtitle
        highlight
      }
      highlight {
        label
      }
    }
    timeLineHeader {
      title
      subtitle
    }
    testimonialHeader {
      title
      subtitle
    }
    testimonalCard {
      header {
        subtitle
      }
      image {
        svg
        alternate
      }
      avatar {
        source
        alternate
      }
      avatarDetails {
        label
        description
      }
    }
    ctaSection {
      header {
        title
        subtitle
      }
      title
      buttons {
        icon
        label
        href
        formMode
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
  getVersionQuery(): string {
  return `
  query AboutUs($locale: I18NLocaleCode, $status: PublicationStatus, $pagination: PaginationArg) {
  ${this.contentType}(locale: $locale, status: $status) {
    heroSection {
      heading {
        title
        subtitle
      }
      description
      highlight {
        label
      }
    }
    valuesSectionHeaderFooter {
      header {
        title
        subtitle
        badge
      }
      title
    }
    valuesSection {
      title
      subtitle
      highlight
      badge
    }
    previousYears(pagination: $pagination) {
      label
      icon
      description
    }
    currentAndBeyondYears {
      heading {
        title
        subtitle
        highlight
      }
      highlight {
        label
      }
    }
    timeLineHeader {
      title
      subtitle
    }
    testimonialHeader {
      title
      subtitle
    }
    testimonalCard {
      header {
        subtitle
      }
      image {
        svg
        alternate
      }
      avatar {
        source
        alternate
      }
      avatarDetails {
        label
        description
      }
    }
    ctaSection {
      header {
        title
        subtitle
      }
      title
      buttons {
        icon
        label
        href
        formMode
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
  }
}`;
}}

export class clQueryPricing extends clQuery<TpricingPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
query Pricing($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    heroSection {
      heading {
        title
        subtitle
      }
      description
      buttons {
        label
        href
        variant
        icon
        formMode
      }
    }
    problemSection {
      header {
        title
        subtitle
      }
      list {
        icon
        label
        description
      }
      title
      buttons {
        label
        href
        formMode
        variant
        icon
      }
    }
    planHeader {
      title
      badge
      subtitle
    }
    planSection {
      tableHead
      pricingPlans {
        name
        users
        warranty
        support
        maintenance
        db
        consulting
      }
      features {
        label
      }
    }
    planFooter {
      title
      header {
        title
        subtitle
      }
      buttons {
        label
        href
        variant
        formMode
        icon
      }
      list {
        label
      }
    }
    testimonialHeader {
      header {
        title
      }
      buttons {
        label
        href
        icon
      }
    }
    testimonialSection {
      header {
        title
        subtitle
      }
      avatar {
        source
        alternate
      }
      avatarDetails {
        label
        description
      }
    }
    faqSection {
      heading {
        title
        subtitle
        badge
      }
      point {
        label
        description
      }
    }
    guideHeader {
      title
      subtitle
      badge
    }
    guideCategories {
      label
    }
    guideTableHeader {
      label
    }
    guideSection {
      badge
      title
      highlight
      subtitle
    }
    guideFooter {
      header {
        title
        subtitle
      }
      buttons {
        label
        href
        icon
        formMode
        variant
      }
    }
    guideCallout {
      highlight
      subtitle
      badge
  }
  ctaSection {
    heading {
        title
        subtitle
        badge
      }
      description
      buttons {
        description
        label
        href
        formMode
        variant
        icon
    }
  }
  metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }

  getVersionQuery(): string {
    return `
query Pricing($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    heroSection {
      heading {
        title
        subtitle
      }
      description
      buttons {
        label
        href
        variant
        icon
        formMode
      }
    }
    problemSection {
      header {
        title
        subtitle
      }
      list {
        icon
        label
        description
      }
      title
      buttons {
        label
        href
        formMode
        variant
        icon
      }
    }
    planHeader {
      title
      badge
      subtitle
    }
    planSection {
      tableHead
      pricingPlans {
        name
        users
        warranty
        support
        maintenance
        db
        consulting
      }
      features {
        label
      }
    }
    planFooter {
      title
      header {
        title
        subtitle
      }
      buttons {
        label
        href
        variant
        formMode
        icon
      }
      list {
        label
      }
    }
    testimonialHeader {
      header {
        title
      }
      buttons {
        label
        href
        icon
      }
    }
    testimonialSection {
      header {
        title
        subtitle
      }
      avatar {
        source
        alternate
      }
      avatarDetails {
        label
        description
      }
    }
    faqSection {
      heading {
        title
        subtitle
        badge
      }
      point {
        label
        description
      }
    }
    guideHeader {
      title
      subtitle
      badge
    }
    guideCategories {
      label
    }
    guideTableHeader {
      label
    }
    guideSection {
      badge
      title
      highlight
      subtitle
    }
    guideFooter {
      header {
        title
        subtitle
      }
      buttons {
        label
        href
        icon
        formMode
        variant
      }
    }
    guideCallout {
      highlight
      subtitle
      badge
  }
  ctaSection {
    heading {
        title
        subtitle
        badge
      }
      description
      buttons {
        description
        label
        href
        formMode
        variant
        icon
    }
  }
    json
  metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
}

export class clQueryContact extends clQuery<TcontactSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Contact($locale: I18NLocaleCode, $filters: FormFiltersInput, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status)  {
    header {
      title
      subtitle
      highlight
    }
    contactForm {
      fieldDisplay
      defaultValue
      loading {
        label
        description
      }
      name
      options {
        label
        value
      }
      placeholder
      required
      type
      validationMessage
    }
    bookingForm {
      fieldDisplay
      defaultValue
      loading {
        label
        description
      }
      name
      options {
        label
        value
      }
      placeholder
      required
      type
      validationMessage
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
    locationHeadline
    locationHeader {
      title
      highlight
      subtitle
    }
      locationCard {
      index
      type
      badge
      title
      description
      contacts {
      icon
      label
      description
      type
      }
      svg {
        svg
        alternate
    }
    navigation {
      href
      label
      icon
    }
    isReversed
    }
  }
  forms(filters: $filters) {
    title
    navNext
    navPrevious
    terms {
      label
      href
    }
    successTitle
    successMessage
    submitText
    showTerms
    privacy {
      label
      href
    }
    description
    formId
    verifiedMessage {
      label
      description
    }
    unVerifiedMessage {
      label
      description
    }
    policyDescription
  }
}`;
  }
}

export class clQueryEvent extends clQuery<TeventPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Event($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    heroSection {
      heading {
        highlight
        title
      }
      buttons {
        label
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
}

export class clQuerySolution extends clQuery<TsolutionPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Solution($locale: I18NLocaleCode,$caseStudiesLocale2: I18NLocaleCode, $caseStudiesFilters2: CaseStudyFiltersInput, $status: PublicationStatus, $pagination: PaginationArg) {
  solution(locale: $locale, status: $status) {
  heroSection {
      heading {
        title
        subtitle
        highlight
      }
      image {
        source
        alternate
      }
      buttons {
        label
        href
        icon
        formMode
        variant
      }
    }
    guideHeader {
      title
      subtitle
    }
    guideSection {
      header {
        title
        subtitle
      }
      buttons {
        label
        variant
        href
        icon
      }
    }
    guideFooter {
      header {
        title
        subtitle
      }
      buttons {
        label
        formMode
        icon
        href
        variant
      }
    }
    planHeader {
      title
      subtitle
    }
    planCard {
      header {
        title
        subtitle
        badge
      }
      image {
        svg
      }
    }
    planFooter {
      header {
        title
        subtitle
      }
      buttons {
        formMode
        variant
        icon
        label
        href
      }
    }
    solutionHeader {
      title
      subtitle
    }
    solutionSection {
      header {
        title
        subtitle
      }
      buttons {
        label
        variant
        href
        icon
        formMode
      }
    }
    solutionFooter {
      title
      buttons {
        label
        formMode
        icon
      }
    }
    successHeader {
      title
      subtitle
    }
    successSection {
      header {
        subtitle
        title
      }
      category
      image {
        source
        alternate
      }
      buttons {
        label
        href
        variant
        formMode
        icon
      }
    }
    successFooter {
      label
      variant
      formMode
      icon
    }
    storyHeader {
      title
      subtitle
    }
    storySection {
      header {
        title
        subtitle
      }
    }
    storyFooter {
      label
      formMode
      variant
      icon
      description
    }
    calloutHeader {
      title
      subtitle
    }
    calloutCard {
      header {
        subtitle
      }
      image {
        svg
        alternate
      }
      avatar {
        alternate
        source
      }
      avatarDetails {
        label
        description
      }
    }
    calloutFooter {
      header {
        title
        subtitle
      }
      title
      buttons {
        label
        href
        icon
      }
    }
    calloutSection {
      header {
        title
      }
      title
      subtitle
      list {
        label
      }
      buttons {
        variant
        formMode
        label
        icon
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
  }
  caseStudies(locale: $caseStudiesLocale2, filters: $caseStudiesFilters2, status: $status, pagination: $pagination) {
    solutionSection {
      successCard {
        header {
        title
        subtitle
      }
      buttons {
        label
        href
        icon
      }
      }
    }
    heroSection {
      tag
      image {
        source
        alternate
      }
    }
  }
  home {
    successClients {
      svg
      source
      alternate
    }
  }
}`;
  }
}

export class clQueryProducts extends clQuery<TproductsPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Products($locale: I18NLocaleCode, $filters: ProductFiltersInput, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, filters: $filters, status: $status) {
    slug
    heroSection {
      heading {
        title
        subtitle
        badge
      }
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
      image {
        source
        alternate
      }
    }
    problemsHeader {
      title
      subtitle
    }
    problemsSection {
      title
      list {
        icon
        label
        description
      }
      header {
        title
        subtitle
      }
      buttons {
        variant
        label
        href
        formMode
        benefitMode
        icon
      }
    }
    solutionsHeaderFooter {
      header {
        title
        subtitle
      }
      buttons {
        label
        href
        variant
        formMode
        benefitMode
      }
    }
    solutionsCard {
      header {
        title
        subtitle
      }
      buttons {
        label
        href
      }
    }
    guideSectionHeaderFooter {
      header {
        title
      }
      title
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
    }
    guideFeature {
      highlight {
        icon
        label
      }
      heading {
        title
        subtitle
      }
      buttons {
        label
        href
      }
      image {
        svg
        source
        alternate
        sourceId
      }
    }
    successStoryHeaderFooter {
      header {
        title
      }
      title
      subtitle
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
    }
    successStoryCard {
      header {
        subtitle
      }
      avatar {
        source
        alternate
      }
      link {
        label
      }
    }
    successStoryHighlight {
      label
      description
    }
    pricingSectionHeaderFooter {
      header {
        title
        subtitle
        badge
      }
      title
      subtitle
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
    }
    pricingHighlight {
      header {
        title
        subtitle
        badge
      }
      list {
        label
        description
      }
    }
    ctaSectionHeader {
      title
      subtitle
      badge
    }
    ctaSection {
      header {
        title
        subtitle
      }
      title
      subtitle
      buttons {
        label
        href
        variant
        formMode
        icon
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
  // ========================================================== VERSION QUERY FOR PRODUCTS ==============================================================
  getVersionQuery(): string {
    return `  query Products($locale: I18NLocaleCode, $filters: ProductFiltersInput, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, filters: $filters, status: $status) {
    slug  
    sector
    heroSection {
      heading {
        title
        subtitle
        badge
      }
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
      image {
        source
        alternate
      }
      sectorDropdown {
        label
        href
        sector
      }
      sectorLabel
    }
    problemsHeader {
      title
      subtitle
    }
    problemsSection {
      title
      list {
        icon
        label
        description
      }
      header {
        title
        subtitle
      }
      buttons {
        variant
        label
        href
        formMode
        benefitMode
        icon
      }
    }
    solutionsHeaderFooter {
      header {
        title
        subtitle
      }
      buttons {
        label
        href
        variant
        formMode
      }
    }
    solutionsCard {
      header {
        title
        subtitle
      }
      buttons {
        label
        href
      }
    }
    guideSectionHeaderFooter {
      header {
        title
      }
      title
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
    }
    guideFeature {
      highlight {
        icon
        label
      }
      heading {
        title
        subtitle
      }
      buttons {
        label
        href
      }
      image {
        svg
        source
        alternate
        sourceId
      }
    }
    youtubeVideoHeader {
        title
        subtitle
        highlight
        badge
    }

    youtubeVideoSection {
        source
        alternate
        svg
        sourceId
    }
    successStoryHeaderFooter {
      header {
        title
      }
      title
      subtitle
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
    }
    successStoryCard {
      header {
        subtitle
      }
      avatar {
        source
        alternate
      }
      link {
        label
      }
    }
    successStoryHighlight {
      label
      description
    }
    pricingSectionHeaderFooter {
      header {
        title
        subtitle
        badge
      }
      title
      subtitle
      buttons {
        label
        href
        formMode
        benefitMode
        variant
        icon
      }
    }
    pricingHighlight {
      header {
        title
        subtitle
        badge
      }
      list {
        label
        description
      }
    }
    faqSection {
      title
      list {
        label
        description
      }
    }
    ctaSectionHeader {
      title
      subtitle
      badge
    }
    ctaSection {
      header {
        title
        subtitle
      }
      title
      subtitle
      buttons {
        label
        href
        variant
        formMode
        icon
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
}`
  }
}

export class clQueryForms extends clQuery<TformsPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
 query Forms($locale: I18NLocaleCode, $status: PublicationStatus) {
   ${this.contentType}(locale: $locale, status: $status) {
     formId
    title
    description
    submitText
    showTerms
    successMessage
    successTitle
    navNext
    navPrevious
    verifiedMessage {
      label
      description
    }
    unVerifiedMessage {
      label
      description
    }
    privacy {
      href
      label
    }
    terms {
      href
      label
    }
    policyDescription
    fields {
      fieldDisplay
      defaultValue
      loading {
        label
        description
      }
      name
      options {
        label
        value
      }
      placeholder
      required
      type
      validationMessage
    }
  }
}`;
  }
}

export class clQueryIndustries extends clQuery<TindustriesPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
 query Industries($locale: I18NLocaleCode, $filters: IndustryFiltersInput, $caseStudiesLocale2: I18NLocaleCode, $caseStudiesFilters2: CaseStudyFiltersInput, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, filters: $filters, status: $status) {
    name
    slug
    heroSection {
      heading {
        title
        subtitle
        highlight
        badge
      }
      highlight {
        label
        icon
      }
      image {
       source
        alternate
      }
      buttons {
        formMode
        href
        icon
        label
        variant
      }
    }
    problemSection {
      header {
        highlight
        title
        subtitle
      }
      list {
        icon
        label
        description
      }
      title
      subtitle
      buttons {
        label
        href
        variant
        formMode
        icon
      }
    }
    featuresSectionHeader {
      title
      subtitle
    }
    feature {
      header {
        title
        subtitle
      }
      image {
        source
        alternate
      }
      card {
        header {
          title
          subtitle
        }
        buttons {
          label
          href
          icon
        }
      }
    }
    allFeatureHeader {
      title
      highlight
      badge
    }
    allFeatureCard {
      header {
        title
        subtitle
      }
      image {
        svg
        alternate
      }
      category
      link {
        label
        href
      }
    }
    cta {
      header {
        title
        subtitle
      }
      list {
        icon
        label
        description
      }
      title
      buttons {
        label
        formMode
        icon
      }
    }
    successStoryHeaderFooter {
      header {
        title
        subtitle
      }
      title
      buttons {
        label
        formMode
      }
      list {
        label
        description
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
  caseStudies(locale: $caseStudiesLocale2, filters: $caseStudiesFilters2, status: $status) {
    solutionSection {
      successCard {
        header {
        title
        subtitle
      }
      category
      image {
        source
        alternate
      }
      buttons {
        label
        href
        icon
      }
      }
    }
  }
}`;
  }
  getVersionQuery(): string {
    return `query Industries($locale: I18NLocaleCode, $filters: IndustryFiltersInput, $caseStudiesLocale2: I18NLocaleCode, $caseStudiesFilters2: CaseStudyFiltersInput, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, filters: $filters, status: $status) {
    name
    slug
    heroSection {
      heading {
        title
        subtitle
        highlight
        badge
      }
      highlight {
        label
        icon
      }
      image {
       source
        alternate
      }
      buttons {
        formMode
        href
        icon
        label
        variant
      }
    }
    problemSection {
      header {
        highlight
        title
        subtitle
      }
      list {
        icon
        label
        description
      }
      title
      subtitle
      buttons {
        label
        href
        variant
        formMode
        icon
      }
    }
    featuresSectionHeader {
      title
      subtitle
    }
    feature {
      header {
        title
        subtitle
      }
      image {
        source
        alternate
      }
      card {
        header {
          title
          subtitle
        }
        buttons {
          label
          href
          icon
        }
      }
    }
    allFeatureHeader {
      title
      highlight
      badge
    }
    allFeatureCard {
      header {
        title
        subtitle
      }
      image {
        svg
        alternate
      }
      category
      link {
        label
        href
      }
    }
    cta {
      header {
        title
        subtitle
      }
      list {
        icon
        label
        description
      }
      title
      buttons {
        label
        formMode
        icon
      }
    }
    faqSection {
      title
      list {
        label
        description
      }
    }
    successStoryHeaderFooter {
      header {
        title
        subtitle
      }
      title
      buttons {
        label
        formMode
      }
      list {
        label
        description
      }
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage
      twitterCreator
      category
      schemaData
    }
  }
  caseStudies(locale: $caseStudiesLocale2, filters: $caseStudiesFilters2, status: $status) {
    solutionSection {
      successCard {
        header {
        title
        subtitle
      }
      category
      image {
        source
        alternate
      }
      buttons {
        label
        href
        icon
      }
      }
    }
  }
}`;}
}

export class clQueryCaseStudies extends clQuery<TcaseStudiesPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
    query CaseStudies($locale: I18NLocaleCode,  $filters: CaseStudyFiltersInput, $footerLocale2: I18NLocaleCode,$caseStudiesFilters2: CaseStudyFiltersInput, $status: PublicationStatus) {
    ${this.contentType}(locale: $locale, filters: $filters, status: $status) {
    slug
    name
    pdfName
    heroSection {
      tag
      header {
        title
        subtitle
      }
      image{
        source
        }
      buttons {
        label
        href
        formMode
      }
      link {
        label
        href
      }
      list {
        label
        icon
      }
    }
    problemSection {
      ... on ComponentSharedCallout {
        header {
          subtitle
          title
          badge
        }
        buttons {
          label
          formMode
        }
        list {
          label
        }
        title
        subtitle
      }
    }
    solutionSection {
      successCard {
        header {
          title
          subtitle
        }
      }
      products {
        label
      }
      details {
        label
      }
      title
      results {
        title
        subtitle
      }
      testimonial {
        author
        quote
        verify
        title
      }
      footer {
        description
        highlight {
          label
          icon
        }
        buttons {
          label
          formMode
        }
      }
    }
    sidebarData {
      header {
        title
        subtitle
      }
      buttons {
        label
        href
        icon
        formMode
      }
      list {
        label
        description
      }
      link {
        label
        href
      }
    }
    ctaSection {
      header {
        title
        subtitle
        badge
      }
        title
      buttons {
        label
        href
      }
    }
    conclusion {
      subtitle
    }
     pdfDownloadContent {
      ... on ComponentCorePdfCasestudy {
        sectionName
        paragraph
        image
      }
      ... on ComponentCoreCasestudyCta {
        cta
        Button {
          label
          href
          description
        }
      }
      ... on ComponentCoreCasestudyTable {
        type
        sectionName
        content
      }
    }
  }
  allCaseStudies: caseStudies(locale: $locale,filters: $caseStudiesFilters2, status: $status) {
    solutionSection {
      successCard {
        header {
        title
        subtitle
      }
      buttons {
        label
        href
        icon
      }
      }
    }
    heroSection {
      tag
      image {
        source
        alternate
      }
    }
  }
  footer(locale: $footerLocale2) {
      contact {
        address
        phoneLabel
        phoneHref
        emailLabel
        emailHref
        websiteLabel
        websiteHref
      }
      social {
        label
        href
        icon
      }
  }
}
`;
  }
}

export class clQueryTermsAndConditions extends clQuery<TtermsAndConditionsPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Query($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    header {
      title
      subtitle
      highlight
    }
    acknowledgment
    faq {
      heading {
        title
      }
      point {
        label
        description
      }
    }
    contact {
      label
      description
      websiteLabel
      websiteHref
      emailLabel
      emailHref
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
}

export class clQueryPrivacyPolicy extends clQuery<TprivacyPolicyPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Query($locale: I18NLocaleCode, $status: PublicationStatus) {
  ${this.contentType}(locale: $locale, status: $status) {
    header {
      title
      subtitle
      highlight
    }
    acknowledgment
    faq {
      heading {
        title
      }
      point {
        label
        description
      }
    }
    contact {
      label
      description
      websiteLabel
      websiteHref
      emailLabel
      emailHref
    }
    metaData {
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogType
      ogSiteName
      ogLocale
      ogImages {
        url
        width
        height
        alt
      }
      twitterCard
      twitterTitle
      twitterDescription
      twitterImage 
      twitterCreator
      category
      schemaData
    }
  }
}`;
  }
}

export class clQueryBenefitQuestions extends clQuery<TbenefitQuestionsPageSource> {
  constructor(iContentType: string) {
    super(iContentType)
  }

  getQuery(): string {
    return `
  query Query(
    $locale: I18NLocaleCode, 
    $filters: BenefitQuestionFiltersInput
  ) {
    ${this.contentType}(locale: $locale, filters: $filters) {
      benefitType
      questions {
        questionId
        key
        inputType
        question
        options {
          value
        }
      }
    }
  }`
  }
}

export class clQuerySubtitles extends clQuery<TsubtitleSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
  query Query($locale: I18NLocaleCode, $filters: SubtitleFiltersInput) {
  ${this.contentType}(locale: $locale, filters: $filters) {
    sourceId
    subtitle {
      startTime
      endTime
      text
    }
  }
}`;
  }
}

export class clQueryBlogHome extends clQuery<TblogPageSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
 query Query($locale: I18NLocaleCode, $status: PublicationStatus, $blogsLocale2: I18NLocaleCode, $blogsStatus2: PublicationStatus, $pagination: PaginationArg) {
   ${this.contentType}(locale: $locale, status: $status) {
    blogHeader {
      title
      subtitle
      badge
      highlight
    }
    ctaSection {
      title
      subtitle
      buttons {
        label
        variant
        href
        icon
        description
        formMode
      }
    }
    metaData {
      id
      title
      description
      keywords {
        description
      }
      canonical
      ogTitle
      ogDescription
      ogUrl
      ogSiteName
      ogLocale
      ogImages {
        url
        height
        alt
        width
      }
      twitterTitle
      twitterDescription
      twitterCreator
      twitterCard
      ogType
      category
      twitterImage
      schemaData
    }
  }
  blogs(locale: $blogsLocale2, status: $blogsStatus2, sort: ["blogHeader.publishingDate:desc"], pagination: $pagination) {
  featuredBlog
  slug
    blogHeader {
      author
      blogExert
      blogTitle
      category
      image
      publishingDate
    }
  }
    authorDetails {
    authorName
    imgUrl
  }
}
    `;
  }
}

export class clQueryBlogArticle extends clQuery<TblogArticleSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }
  getQuery(): string {
    return `
query Query(
  $status: PublicationStatus
  $locale: I18NLocaleCode
  $filters: BlogFiltersInput
) {

    ${this.contentType}(
    status: $status
    locale: $locale
    filters: $filters
  ) {
    advertisement {
      buttons {
        formMode
        href
        label
        variant
        icon
      }

      header {
        title
        subtitle
        badge
      }

      category

      image {
        source
        sourceId
        svg
        alternate
      }
    }

    blogContent
    blogHeader {
      author
      blogExert
      blogTitle
      category
      image
      publishingDate
    }

    ctasection {
      buttons {
        formMode
        href
        icon
        label
        variant
      }

      subtitle
      title
    }

    metaData {
      title
      description

      keywords {
        description
      }

      canonical
      ogTitle
      ogDescription
      ogUrl
      ogSiteName
      ogLocale

      ogImages {
        url
        width
        height
        alt
      }

      twitterTitle
      twitterDescription
      twitterCreator
      twitterCard
      ogType
      category
      twitterImage
      schemaData
    }
  }

  relatedBlogs: blogs(
    status: $status
    locale: $locale
  ) {
    blogHeader {
      blogTitle
      blogExert
      category
      image
      publishingDate
    }
    slug
  }
}
    `;
  }
}

export class clQueryBanner extends clQuery<TbannerSource>{
  constructor(iContentType: string) {
    super(iContentType);
  }
  getQuery(): string {
    return `
    query BannerSetting($status: PublicationStatus, $locale: I18NLocaleCode) {
  ${this.contentType}(status: $status, locale: $locale) {
    gobalBannerContent {
      title
      subtitle
      buttons {
        id
        description
        label
        href
        variant
      }
    }
    forAllPages
    specificPageControl {
      title
      subtitle
      buttons {
        icon
        description
        label
        href
        variant
      }
    }
  }
}
    `}
}

// graphql query for Login and Sign Up data
export class clQueryLogin extends clQuery<TLoginSource> {
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
 query LoginAndSignUp($status: PublicationStatus, $locale: I18NLocaleCode) {
   ${this.contentType}(status: $status, locale: $locale) {
    usernamePlaceholder
    usernameLabel
    signupTitle
    signupSuccessMessage
    signupSubtitle
    signupSubmitButton
    signupFooterText
    signupFooterAction
    signupSubmittingButton
    passwordPlaceholder
    passwordLabel
    loginTitle
    loginSubtitle
    loginSubmittingButton
    loginSubmitButton
    loginFooterText
    loginFooterAction
    emailPlaceholder
    emailLabel
    dividerText
    errDefaultFallback
    googleButtonText
    resetTitle
    resetSubtitle
    resetSubmitButton
    resestSubmittingButton
    resetFooterText
    resetFooterAction
    resetPwdSuccessMessage
    resetLabel
    signupSuccessTitle
    resetSuccessTitle
    redirectButton{
      label
      href
      icon
    }
    accessVerifyContent
    doctypeDetails
  }
}`;
  }
}

export class clQueryEnv extends clQuery<TEnvSource> {
  protected authRequired = true;
  constructor(iContentType: string) {
    super(iContentType);
  }

  getQuery(): string {
    return `
    query Env($status: PublicationStatus) {
      ${this.contentType}(status: $status) {
        url
        token
        platformUrl
        platformToken
      }
    }`;
  }
}

export class clQueryBenefitCreatorChatSetUp extends clQuery<TbenefitChat>{
  constructor(iContentType: string) {
    super(iContentType)
  }
  getQuery(): string {
    return`
    query BenefitCreatorChatSetup($status: PublicationStatus, $locale: I18NLocaleCode) {
      ${this.contentType}(status: $status, locale: $locale) {
        aiThinking
        followUpTitle
        recomdationTitle
        scroreText
        sendButton
        startFlowText
        welcomeBackText
        welcomeNewText
        working
        chatbuttons {
          label
          variant
          href
          icon
          formMode
        }
        streamFlow {
          label
          value
        }
      }
    }
    `
  }
}

export class clQueryBenefitCreatorPdf extends clQuery<TbenefitPdfContent>{
  constructor(iContentType: string) {
    super(iContentType)
  }
  getQuery(): string {
    return`
    query BenefitPdfContents($locale: I18NLocaleCode, $status: PublicationStatus, $filters: BenefitPdfContentFiltersInput) {
      ${this.contentType}(locale: $locale, status: $status, filters: $filters) {
        benefit_type
        header {
          title
          subtitle
          highlight
        }
        sections {
          header {
            title
          }
          list {
            description
          }
        }
        performanceAndUserAnswer {
          title
          subtitle
          list {
            label
            description
          }
        }
        analysis {
          title
          list {
            description
          }
        }
        scoreOverview {
          title
          subtitle
        }
        ctaSection {
          header {
            title
          }
          list {
            description
          }
          buttons {
            label
            href
            variant
            formMode
          }
        }
        nextSteps {
          header {
            title
          }
          title
          list {
            description
          }
        }
        footer {
          title
          subtitle
        }
        recommendations {
          max
          message
          min
        }
      }
    }
    `
  }
}

export class clQueryFactory {
  private static queryMap: {
    [key: string]: new (icontentType: string) => IQuery<any>;
  } = {
    navbar: clQueryNavbar,
    footer: clQueryFooter,
    home: clQueryHome,
    trend: clQueryTrends,
    career: clQueryCareer,
    contact: clQueryContact,
    pricing: clQueryPricing,
    solution: clQuerySolution,
    products: clQueryProducts,
    industries: clQueryIndustries,
    caseStudies: clQueryCaseStudies,
    termsAndCondition: clQueryTermsAndConditions,
    privacyPolicy: clQueryPrivacyPolicy,
    aboutUs: clQueryAboutUs,
    event: clQueryEvent,
    forms: clQueryForms,
    globalMeta: clQueryGlobalMeta,
    
    // HEAD additions
    benefitQuestions: clQueryBenefitQuestions,
    benefitCreatorChatSetup: clQueryBenefitCreatorChatSetUp,
    benefitPdfContents: clQueryBenefitCreatorPdf,

    // main additions
    subtitles: clQuerySubtitles,
    blogHome: clQueryBlogHome,
    blogs: clQueryBlogArticle,
    bannerSetting: clQueryBanner,
    loginAndSignUp: clQueryLogin,
    env: clQueryEnv,

    // Add more mappings here
  };

  static createQuery<T extends object>(iContentType: string): IQuery<T> {
    const QueryClass = this.queryMap[iContentType];
    if (!QueryClass) throw new Error(`Invalid query type: ${iContentType}`);
    return new QueryClass(iContentType);
  }
}

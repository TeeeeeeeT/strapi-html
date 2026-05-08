import type { Schema, Struct } from '@strapi/strapi';

export interface AboutUsPageAdvantages extends Struct.ComponentSchema {
  collectionName: 'components_about_us_page_advantages';
  info: {
    displayName: 'advantages';
  };
  attributes: {
    cards: Schema.Attribute.JSON;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutUsPageBanner extends Struct.ComponentSchema {
  collectionName: 'components_about_us_page_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    badge_text: Schema.Attribute.String;
    btn1_text: Schema.Attribute.String;
    btn2_text: Schema.Attribute.String;
    fallback_image: Schema.Attribute.Media<'images'>;
    subtitle_1: Schema.Attribute.String;
    subtitle_2: Schema.Attribute.String;
    title: Schema.Attribute.String;
    video_url: Schema.Attribute.Media<'videos'>;
  };
}

export interface AboutUsPageBusiness extends Struct.ComponentSchema {
  collectionName: 'components_about_us_page_businesses';
  info: {
    displayName: 'business';
  };
  attributes: {
    card1_services: Schema.Attribute.JSON;
    card1_subtitle: Schema.Attribute.String;
    card1_target: Schema.Attribute.String;
    card1_title: Schema.Attribute.String;
    card1_value_content: Schema.Attribute.String;
    card1_value_title: Schema.Attribute.String;
    card2_diff_content: Schema.Attribute.String;
    card2_diff_title: Schema.Attribute.String;
    card2_services: Schema.Attribute.JSON;
    card2_subtitle: Schema.Attribute.String;
    card2_targets: Schema.Attribute.JSON;
    card2_title: Schema.Attribute.String;
    section_desc: Schema.Attribute.String;
    section_subtitle: Schema.Attribute.String;
    section_title: Schema.Attribute.String;
    synergy_content: Schema.Attribute.String;
    synergy_title: Schema.Attribute.String;
  };
}

export interface AboutUsPageCtaConfig extends Struct.ComponentSchema {
  collectionName: 'components_about_us_page_cta_configs';
  info: {
    displayName: 'ctaConfig';
  };
  attributes: {
    btnText: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutUsPageFounderConifig extends Struct.ComponentSchema {
  collectionName: 'components_about_us_page_founder_conifigs';
  info: {
    displayName: 'founderConifig';
  };
  attributes: {
    founder_quote: Schema.Attribute.String;
    founder_signature: Schema.Attribute.String;
    founder_tags: Schema.Attribute.JSON;
  };
}

export interface AboutUsPageOverView extends Struct.ComponentSchema {
  collectionName: 'components_about_us_page_over_views';
  info: {
    displayName: 'overView';
  };
  attributes: {
    badge_label: Schema.Attribute.String;
    badge_number: Schema.Attribute.String;
    brand_cn: Schema.Attribute.String;
    brand_en: Schema.Attribute.String;
    caption: Schema.Attribute.String;
    main_image: Schema.Attribute.Media<'images'>;
    overview_info_items: Schema.Attribute.JSON;
    overview_stats: Schema.Attribute.JSON;
    overview_subtitle: Schema.Attribute.String;
    overview_title: Schema.Attribute.String;
  };
}

export interface AboutUsPageTeam extends Struct.ComponentSchema {
  collectionName: 'components_about_us_page_teams';
  info: {
    displayName: 'team';
  };
  attributes: {
    desc: Schema.Attribute.String;
    role_tags: Schema.Attribute.JSON;
    subtitle: Schema.Attribute.String;
    team_members: Schema.Attribute.JSON;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageApplicable extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_applicables';
  info: {
    displayName: 'applicable';
    icon: 'cloud';
  };
  attributes: {
    list: Schema.Attribute.Component<'home-page.qa', true>;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageContractTable extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_contract_tables';
  info: {
    displayName: 'contractTable';
    icon: 'brush';
  };
  attributes: {
    leftColLabel: Schema.Attribute.String;
    rightColLabel: Schema.Attribute.String;
    tableList: Schema.Attribute.Component<'home-page.qa', true>;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageDefinition extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_definitions';
  info: {
    displayName: 'definition';
  };
  attributes: {
    definition: Schema.Attribute.String;
    desc: Schema.Attribute.String;
    keyPoint: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageHeader extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_headers';
  info: {
    displayName: 'header';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageProblemCardItem extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_problem_card_items';
  info: {
    displayName: 'problemCardItem';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    desc: Schema.Attribute.String;
    list: Schema.Attribute.Text;
    subTitle: Schema.Attribute.String;
    supplement: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageProblemCards extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_problem_cards';
  info: {
    displayName: 'problemCards';
  };
  attributes: {
    cardList: Schema.Attribute.Component<'ai-go-page.problem-card-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageSummary extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_summaries';
  info: {
    displayName: 'summary';
    icon: 'envelop';
  };
  attributes: {
    firstDesc: Schema.Attribute.String;
    secondDesc: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiGoPageValue extends Struct.ComponentSchema {
  collectionName: 'components_ai_go_page_values';
  info: {
    displayName: 'value';
    icon: 'bold';
  };
  attributes: {
    list: Schema.Attribute.JSON;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiPlusPageBanner extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    bg: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    mainBtn: Schema.Attribute.Component<'ui.link-button', false>;
    minorBtn: Schema.Attribute.Component<'ui.link-button', false>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiPlusPageContract extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_contracts';
  info: {
    displayName: 'contract';
  };
  attributes: {
    card: Schema.Attribute.Component<'ai-plus-page.contract-card', true>;
    summary: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiPlusPageContractCard extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_contract_cards';
  info: {
    displayName: 'contract-card';
  };
  attributes: {
    keyPoints: Schema.Attribute.JSON;
    title: Schema.Attribute.String;
  };
}

export interface AiPlusPageCustomerValue extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_customer_values';
  info: {
    displayName: 'customerValue';
  };
  attributes: {
    cardList: Schema.Attribute.Component<'home-page.qa', true>;
    title: Schema.Attribute.String;
  };
}

export interface AiPlusPageDuty extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_duties';
  info: {
    displayName: 'duty';
  };
  attributes: {
    additionNote: Schema.Attribute.String;
    btns: Schema.Attribute.Component<'ui.link-button', true>;
    emphaseTitle: Schema.Attribute.String;
    tailText: Schema.Attribute.String;
  };
}

export interface AiPlusPageLinkage extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_linkages';
  info: {
    displayName: 'linkage';
  };
  attributes: {
    modelDesc: Schema.Attribute.String;
    modelName: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiPlusPageMainTitle extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_main_titles';
  info: {
    displayName: 'mainTitle';
  };
  attributes: {
    definition: Schema.Attribute.Text;
    modelList: Schema.Attribute.Component<'home-page.qa', true>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    value: Schema.Attribute.Text;
  };
}

export interface AiPlusPageManualRoleDescription
  extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_manual_role_descriptions';
  info: {
    displayName: 'manualRoleDescription';
  };
  attributes: {
    actions: Schema.Attribute.JSON;
    difference: Schema.Attribute.String;
    emphase: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AiPlusPageRoleDesc extends Struct.ComponentSchema {
  collectionName: 'components_ai_plus_page_role_descs';
  info: {
    displayName: 'roleDesc';
  };
  attributes: {
    abilityList: Schema.Attribute.JSON;
    result: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    valueQuantification: Schema.Attribute.String;
  };
}

export interface CooperationModelPageAdvantage extends Struct.ComponentSchema {
  collectionName: 'components_cooperation_model_page_advantages';
  info: {
    displayName: 'advantage';
  };
  attributes: {
    advantages: Schema.Attribute.JSON;
    title: Schema.Attribute.String;
  };
}

export interface CooperationModelPageBanner extends Struct.ComponentSchema {
  collectionName: 'components_cooperation_model_page_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    bg_image: Schema.Attribute.Media<'images'>;
    btn_link: Schema.Attribute.String;
    btn_text: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CooperationModelPageProcess extends Struct.ComponentSchema {
  collectionName: 'components_cooperation_model_page_processes';
  info: {
    displayName: 'process';
  };
  attributes: {
    process_steps: Schema.Attribute.JSON;
    process_title: Schema.Attribute.String;
  };
}

export interface CooperationModelPageTypes extends Struct.ComponentSchema {
  collectionName: 'components_cooperation_model_page_types';
  info: {
    displayName: 'types';
  };
  attributes: {
    copAdvanced: Schema.Attribute.JSON;
    copBasic: Schema.Attribute.JSON;
    copPremium: Schema.Attribute.JSON;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomePageAdvantage extends Struct.ComponentSchema {
  collectionName: 'components_home_page_advantages';
  info: {
    displayName: 'advantage';
  };
  attributes: {
    color: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface HomePageBanner extends Struct.ComponentSchema {
  collectionName: 'components_home_page_banners';
  info: {
    displayName: 'Banner';
  };
  attributes: {
    ctaButton1Label: Schema.Attribute.String;
    ctaButton1Link: Schema.Attribute.String;
    ctaButton2Label: Schema.Attribute.String;
    ctaButton2Link: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    video: Schema.Attribute.Media<'videos'>;
    videoPoster: Schema.Attribute.Media<'images'>;
  };
}

export interface HomePageBusinessSecond extends Struct.ComponentSchema {
  collectionName: 'components_home_page_business_seconds';
  info: {
    displayName: 'businessSecond';
    icon: 'code';
  };
  attributes: {
    coreRelation: Schema.Attribute.String;
    coreServe: Schema.Attribute.JSON;
    subTitle: Schema.Attribute.String;
    target: Schema.Attribute.JSON;
    title: Schema.Attribute.String;
  };
}

export interface HomePageContact extends Struct.ComponentSchema {
  collectionName: 'components_home_page_contact';
  info: {
    displayName: 'contact\uFF08\u8054\u7CFB\u65B9\u5F0F\uFF09';
  };
  attributes: {
    email: Schema.Attribute.Email;
    location: Schema.Attribute.Text;
    phoneNumber: Schema.Attribute.String;
    redBookCode: Schema.Attribute.Media<'images'>;
    wxCode: Schema.Attribute.Media<'images'>;
  };
}

export interface HomePageHomeBusinessFirst extends Struct.ComponentSchema {
  collectionName: 'components_home_page_home_business_firsts';
  info: {
    displayName: 'homeBusinessFirst';
    icon: 'clock';
  };
  attributes: {
    coreValue: Schema.Attribute.String;
    serviceContent: Schema.Attribute.JSON;
    subTitle: Schema.Attribute.String;
    targetContent: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomePageQa extends Struct.ComponentSchema {
  collectionName: 'components_home_page_qas';
  info: {
    displayName: 'QA';
    icon: 'clock';
  };
  attributes: {
    answer: Schema.Attribute.String;
    request: Schema.Attribute.String;
  };
}

export interface HomePageStatistics extends Struct.ComponentSchema {
  collectionName: 'components_home_page_statistics';
  info: {
    displayName: 'Statistics(\u7EDF\u8BA1\uFF09';
  };
  attributes: {
    coveredCountries: Schema.Attribute.String;
    serviceCompanies: Schema.Attribute.String;
    successRate: Schema.Attribute.String;
    yearsOfService: Schema.Attribute.Integer;
  };
}

export interface InsightPageAuthorIntroduction extends Struct.ComponentSchema {
  collectionName: 'components_insight_page_author_introductions';
  info: {
    displayName: 'author_introduction';
  };
  attributes: {
    desc: Schema.Attribute.String;
    name: Schema.Attribute.String;
    publication_quantity: Schema.Attribute.Integer;
    title: Schema.Attribute.String;
  };
}

export interface InsightPageBanner extends Struct.ComponentSchema {
  collectionName: 'components_insight_page_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    breadcrumb_parent_label: Schema.Attribute.String;
    stats: Schema.Attribute.JSON;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface InsightPageCard extends Struct.ComponentSchema {
  collectionName: 'components_insight_page_cards';
  info: {
    displayName: 'card';
  };
  attributes: {
    insight_enabled: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    related_article_id: Schema.Attribute.String;
  };
}

export interface InsightPageCtnConfig extends Struct.ComponentSchema {
  collectionName: 'components_insight_page_ctn_configs';
  info: {
    displayName: 'ctn_config';
  };
  attributes: {
    primary_btn_text: Schema.Attribute.String;
    secondary_btn_text: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface InsightPageEmailZoneConfig extends Struct.ComponentSchema {
  collectionName: 'components_insight_page_email_zone_configs';
  info: {
    displayName: 'email_zone_config';
  };
  attributes: {
    btn_text: Schema.Attribute.String;
    disclaimer: Schema.Attribute.String;
    duplicate_msg: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    success_msg: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface NewsPageBanner extends Struct.ComponentSchema {
  collectionName: 'components_news_page_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    stat1_label: Schema.Attribute.String;
    stat1_value: Schema.Attribute.String;
    stat2_label: Schema.Attribute.String;
    stat2_value: Schema.Attribute.String;
    stat3_label: Schema.Attribute.String;
    stat3_value: Schema.Attribute.String;
    stat4_label: Schema.Attribute.String;
    stat4_value: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface NewsPageCallZoneConfig extends Struct.ComponentSchema {
  collectionName: 'components_news_page_call_zone_configs';
  info: {
    displayName: 'call_zone_config';
  };
  attributes: {
    desc: Schema.Attribute.String;
    primary_text: Schema.Attribute.String;
    primary_url: Schema.Attribute.String;
    secondary_text: Schema.Attribute.String;
    secondary_url: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface NewsPageEmailFormConfig extends Struct.ComponentSchema {
  collectionName: 'components_news_page_email_form_configs';
  info: {
    displayName: 'email_form_config';
  };
  attributes: {
    subscribe_button_text: Schema.Attribute.String;
    subscribe_description: Schema.Attribute.String;
    subscribe_title: Schema.Attribute.String;
  };
}

export interface RunAlongsidePageActionZone extends Struct.ComponentSchema {
  collectionName: 'components_run_alongside_page_action_zones';
  info: {
    displayName: 'actionZone';
  };
  attributes: {
    cta_title: Schema.Attribute.String;
    description: Schema.Attribute.String;
    privacy_text: Schema.Attribute.String;
    submit_text: Schema.Attribute.String;
  };
}

export interface RunAlongsidePageBanner extends Struct.ComponentSchema {
  collectionName: 'components_run_alongside_page_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    badge_text: Schema.Attribute.String;
    bg_image: Schema.Attribute.Media<'images'>;
    btn_primary: Schema.Attribute.Component<'ui.link-button', false>;
    btn_secondary: Schema.Attribute.Component<'ui.link-button', false>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface RunAlongsidePageContract extends Struct.ComponentSchema {
  collectionName: 'components_run_alongside_page_contracts';
  info: {
    displayName: 'contract';
    icon: 'doctor';
  };
  attributes: {
    compare_rows: Schema.Attribute.JSON;
    compare_subtitle: Schema.Attribute.String;
    compare_title: Schema.Attribute.String;
  };
}

export interface RunAlongsidePageCustomerProfile
  extends Struct.ComponentSchema {
  collectionName: 'components_run_alongside_page_customer_profiles';
  info: {
    displayName: 'customer_profile';
    icon: 'earth';
  };
  attributes: {
    persona_fit_items: Schema.Attribute.JSON;
    persona_fit_title: Schema.Attribute.String;
    persona_not_items: Schema.Attribute.JSON;
    persona_not_title: Schema.Attribute.String;
    persona_subtitle: Schema.Attribute.String;
    persona_title: Schema.Attribute.String;
  };
}

export interface RunAlongsidePageMethod extends Struct.ComponentSchema {
  collectionName: 'components_run_alongside_page_methods';
  info: {
    displayName: 'method';
  };
  attributes: {
    process_steps: Schema.Attribute.JSON;
    process_subtitle: Schema.Attribute.String;
    process_title: Schema.Attribute.String;
  };
}

export interface RunAlongsidePageTrust extends Struct.ComponentSchema {
  collectionName: 'components_run_alongside_page_trusts';
  info: {
    displayName: 'trust';
  };
  attributes: {
    trust_cards: Schema.Attribute.JSON;
    trust_subtitle: Schema.Attribute.String;
    trust_title: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SolutionAction extends Struct.ComponentSchema {
  collectionName: 'components_solution_actions';
  info: {
    displayName: 'action';
  };
  attributes: {
    aLink: Schema.Attribute.Component<'ui.link-button', false>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SolutionHeader extends Struct.ComponentSchema {
  collectionName: 'components_solution_headers';
  info: {
    displayName: 'header';
  };
  attributes: {
    linkBtn: Schema.Attribute.Component<'ui.link-button', false>;
    subTitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SolutionKeyPoint extends Struct.ComponentSchema {
  collectionName: 'components_solution_key_points';
  info: {
    displayName: 'keyPoint';
  };
  attributes: {
    firstDesc: Schema.Attribute.Text;
    secondDesc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SolutionStageCards extends Struct.ComponentSchema {
  collectionName: 'components_solution_stage_cards';
  info: {
    displayName: 'stageCards';
  };
  attributes: {
    firstContent: Schema.Attribute.Text;
    secondContent: Schema.Attribute.Text;
    thirdContent: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface UiLinkButton extends Struct.ComponentSchema {
  collectionName: 'components_ui_link_button';
  info: {
    displayName: 'LinkButton\uFF08\u5BFC\u822A\u6309\u94AE\uFF09';
  };
  attributes: {
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about-us-page.advantages': AboutUsPageAdvantages;
      'about-us-page.banner': AboutUsPageBanner;
      'about-us-page.business': AboutUsPageBusiness;
      'about-us-page.cta-config': AboutUsPageCtaConfig;
      'about-us-page.founder-conifig': AboutUsPageFounderConifig;
      'about-us-page.over-view': AboutUsPageOverView;
      'about-us-page.team': AboutUsPageTeam;
      'ai-go-page.applicable': AiGoPageApplicable;
      'ai-go-page.contract-table': AiGoPageContractTable;
      'ai-go-page.definition': AiGoPageDefinition;
      'ai-go-page.header': AiGoPageHeader;
      'ai-go-page.problem-card-item': AiGoPageProblemCardItem;
      'ai-go-page.problem-cards': AiGoPageProblemCards;
      'ai-go-page.summary': AiGoPageSummary;
      'ai-go-page.value': AiGoPageValue;
      'ai-plus-page.banner': AiPlusPageBanner;
      'ai-plus-page.contract': AiPlusPageContract;
      'ai-plus-page.contract-card': AiPlusPageContractCard;
      'ai-plus-page.customer-value': AiPlusPageCustomerValue;
      'ai-plus-page.duty': AiPlusPageDuty;
      'ai-plus-page.linkage': AiPlusPageLinkage;
      'ai-plus-page.main-title': AiPlusPageMainTitle;
      'ai-plus-page.manual-role-description': AiPlusPageManualRoleDescription;
      'ai-plus-page.role-desc': AiPlusPageRoleDesc;
      'cooperation-model-page.advantage': CooperationModelPageAdvantage;
      'cooperation-model-page.banner': CooperationModelPageBanner;
      'cooperation-model-page.process': CooperationModelPageProcess;
      'cooperation-model-page.types': CooperationModelPageTypes;
      'home-page.advantage': HomePageAdvantage;
      'home-page.banner': HomePageBanner;
      'home-page.business-second': HomePageBusinessSecond;
      'home-page.contact': HomePageContact;
      'home-page.home-business-first': HomePageHomeBusinessFirst;
      'home-page.qa': HomePageQa;
      'home-page.statistics': HomePageStatistics;
      'insight-page.author-introduction': InsightPageAuthorIntroduction;
      'insight-page.banner': InsightPageBanner;
      'insight-page.card': InsightPageCard;
      'insight-page.ctn-config': InsightPageCtnConfig;
      'insight-page.email-zone-config': InsightPageEmailZoneConfig;
      'news-page.banner': NewsPageBanner;
      'news-page.call-zone-config': NewsPageCallZoneConfig;
      'news-page.email-form-config': NewsPageEmailFormConfig;
      'run-alongside-page.action-zone': RunAlongsidePageActionZone;
      'run-alongside-page.banner': RunAlongsidePageBanner;
      'run-alongside-page.contract': RunAlongsidePageContract;
      'run-alongside-page.customer-profile': RunAlongsidePageCustomerProfile;
      'run-alongside-page.method': RunAlongsidePageMethod;
      'run-alongside-page.trust': RunAlongsidePageTrust;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'solution.action': SolutionAction;
      'solution.header': SolutionHeader;
      'solution.key-point': SolutionKeyPoint;
      'solution.stage-cards': SolutionStageCards;
      'ui.link-button': UiLinkButton;
    }
  }
}

/**
 * Configuration file for Filter Dropdown Property Categories
 * 
 * This file defines the categorization of fields for the Filter Dropdown component.
 * Modify this file to update the categories and their fields without changing the core component code.
 */

// Predefined categories and their fields for matching
export const propertyCategories = {
  "Firmographics": [
    "ic_acc_country", "country", "ic_acc_addr_city", "ic_acc_addr_state", 
    "ic_acc_industry", "ic_acc_subindustry", "ic_acc_size", "ic_acc_employees", 
    "ic_acc_revenue"
  ],
  "GTM & Customer Engagement": [
    "Status", "stage", "accountIntentScore6sense", "Engaged", "EngagedContactCount"
  ],
  "Technographics": [
    "ic_techcategory", "ic_techcategory_parent", "technographics"
  ],
  "Relevancy Signals": [
    "ic_signal_score", "ic_similarity_score", "overall_ranking_score"
  ],
  "Custom": [
    "SalesForceID", "ic_accid", "marketing_list", "tag", "lastupdatedate",
    "ic_accuid", "ic_acc_name", "ic_acc_addr_street", "ic_acc_addr_zip", 
    "ic_acc_country_code", "ic_acc_continent", "ic_acc_continent_code", 
    "ic_acc_url", "ic_acc_desc", "ic_naics_code", "ic_sic_code", 
    "ic_acc_gicscode", "ic_acc_type", "ic_business_model", "ic_competitors", 
    "ic_legal_news", "ic_regulatory_changes", "ic_expansion_news", "ic_ma_news", 
    "ic_economic_indicators", "ic_founding_year", "ic_blogs", "ic_communities", 
    "ic_events", "ic_integrations", "ic_linkedin_followers", "ic_multiple_markets", 
    "ic_multiple_products", "ic_newsletter", "ic_traffic_rank", "ic_website_attributes", 
    "ic_workplace", "ic_industry_news", "ic_consumer_trend", "ic_phone", "ic_tags", 
    "ic_press_release", "ic_techvendoproduct", "ic_headcount_growth", "ic_headcount_trend", 
    "ic_hiring", "ic_job_mentions", "ic_recruiting_velocity", "ic_years_in_business", 
    "OrganizationType", "AccountRegion", "AccountTerritory", "AccountMarketSegmentation", 
    "Tenant", "Site", "MarketSegmentation", "TargetAccount", "PoRequired", 
    "RenewalPricingMethod", "RenewalModel", "SupportLevel", "PairedBDR", "entityURI", 
    "OriginalContractDate", "Industry", "subIndustry", "accountBuyingStage6sense", 
    "accountProfileScore6sense", "IsDeleted", "accountProfileFit6sense", "TenantID", 
    "ReltioTargetAccount", "PartnerType", "PartnerTierLevel", "PartnerSubType", 
    "PartnerIntel", "ParentId", "OwnerId", "CreatedDate", "AllboundID", "CurrencyIsoCode", 
    "IsReference", "Contract", "AccountTeam", "ahaUrl", "AhaOrganizationStatusSummary", 
    "ScoreCard", "AverageNPS", "KeyFinancialFiguresOverview", "AnnualRecurringRevenue", 
    "Total_Subscription_ACV__gc_value", "project_edge"
  ]
};

// Icons for each category - can be customized here
export const categoryIcons = {
  "Firmographics": "BankOutlined",
  "GTM & Customer Engagement": "LineChartOutlined",
  "Technographics": "CodeOutlined",
  "Relevancy Signals": "BlockOutlined",
  "Custom": "BlockOutlined"
};

/**
 * Helper function to determine which category a field belongs to using fuzzy matching
 * This function can be modified to improve the categorization logic
 */
export const categorizeProperty = (field, propertyCategories) => {
  // Normalize field name for matching
  const normalizedField = field.toLowerCase().replace(/[_\s]/g, '');
  
  // First, check for exact matches in each category
  for (const [category, fields] of Object.entries(propertyCategories)) {
    if (fields.includes(field)) {
      return category;
    }
  }
  
  // Check each category for partial matches
  for (const [category, fields] of Object.entries(propertyCategories)) {
    for (const categoryField of fields) {
      const normalizedCategoryField = categoryField.toLowerCase().replace(/[_\s]/g, '');
      
      // Check for full matches
      if (normalizedField === normalizedCategoryField) {
        return category;
      }
      
      // Check if field contains category field or vice versa
      if (normalizedField.includes(normalizedCategoryField) || 
          normalizedCategoryField.includes(normalizedField)) {
        return category;
      }
    }
  }
  
  // Check for Firmographics patterns
  if (normalizedField.startsWith('account') || 
      normalizedField.includes('industry') || 
      normalizedField.includes('size') || 
      normalizedField.includes('revenue') || 
      normalizedField.includes('employees')) {
    return "Firmographics";
  }
  
  // Check for GTM & Customer Engagement patterns
  if (normalizedField.includes('gtm') || 
      normalizedField.includes('engagement') || 
      normalizedField.includes('market') || 
      normalizedField.includes('consumer') || 
      normalizedField.includes('compliance')) {
    return "GTM & Customer Engagement";
  }
  
  // Check for Technographics patterns
  if (normalizedField.includes('tech') || 
      normalizedField.includes('vendor') || 
      normalizedField.includes('workforce') || 
      normalizedField.includes('dynamics')) {
    return "Technographics";
  }
  
  // Check for Relevancy Signals patterns
  if (normalizedField.includes('signal') || 
      normalizedField.includes('similarity') || 
      normalizedField.includes('ranking') || 
      normalizedField.includes('score')) {
    return "Relevancy Signals";
  }
  
  // Default to Custom if no match found
  return "Custom";
};

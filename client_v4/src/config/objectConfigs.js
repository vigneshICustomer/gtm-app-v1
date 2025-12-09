// Map table names to object types
export const tableToObjectType = {
  'salesforce_account': 'account',
  'salesforce_contact': 'contact',
  'salesforce_lead': 'lead',
  'salesforce_opportunity': 'opportunity',
};

export const objectConfigs = {
  account: {
    nameField: 'ic_acc_name',
    previewFields: {
      primary: {
        field: 'ic_acc_name',
        label: 'Account Name',
        default: 'Unnamed Account'
      },
      secondary: {
        field: 'ic_acc_industry',
        label: 'Industry',
        default: 'Industry not specified'
      }
    },
    sections: {
      'Basic Information': {
        ic_acc_name: 'Account Name',
        ic_acc_url: 'Account URL',
        ic_acc_industry: 'Industry',
        ic_acc_subindustry: 'Sub Industry',
        ic_acc_type: 'Account Type',
        ic_business_model: 'Business Model',
        ic_acc_desc: 'Description',
        ic_founding_year: 'Founding Year',
        ic_years_in_business: 'Years in Business',
        OrganizationType: 'Organization Type',
      },
      'Location': {
        ic_acc_addr_street: 'Street',
        ic_acc_addr_city: 'City',
        ic_acc_addr_state: 'State',
        ic_acc_addr_zip: 'ZIP',
        ic_acc_country: 'Country',
        ic_acc_country_code: 'Country Code',
        ic_acc_continent: 'Continent',
        ic_acc_continent_code: 'Continent Code',
        country: 'Country (Alt)',
      },
      'Company Information': {
        ic_acc_size: 'Size',
        ic_acc_revenue: 'Revenue',
        ic_acc_employees: 'Employees',
        ic_phone: 'Phone',
        ic_naics_code: 'NAICS Code',
        ic_sic_code: 'SIC Code',
        ic_acc_gicscode: 'GICS Code',
        Industry: 'Industry (Alt)',
        subIndustry: 'Sub Industry (Alt)',
      },
      'Engagement & Signals': {
        Status: 'Status',
        stage: 'Stage',
        accountIntentScore6sense: 'Intent Score (6sense)',
        Engaged: 'Engaged',
        accountBuyingStage6sense: 'Buying Stage (6sense)',
        accountProfileScore6sense: 'Profile Score (6sense)',
        EngagedContactCount: 'Engaged Contact Count',
        accountProfileFit6sense: 'Profile Fit (6sense)',
        ic_signal_score: 'Signal Score',
        ic_similarity_score: 'Similarity Score',
        overall_ranking_score: 'Overall Ranking Score',
      },
    }
  },
  contact: {
    nameField: 'LastName',
    previewFields: {
      primary: {
        field: 'LastName',
        label: 'Contact Name',
        default: 'Unnamed Contact'
      },
      secondary: {
        field: 'Title',
        label: 'Title',
        default: 'Title not specified'
      }
    },
    sections: {
      'Basic Information': {
        LastName: 'Name',
        Email: 'Email',
        Phone: 'Phone',
        Title: 'Title',
      },
      'Company Details': {
        Account: 'Account',
        Department: 'Department',
        primaryRole: 'Role',
      },
      'Additional Information': {
        ContactStatus: 'Status',
        LeadSource: 'Lead Source',
        City: 'City',
        State: 'State',
        Country: 'Country',
      },
    }
  },
  lead: {
    nameField: 'lead_name',
    previewFields: {
      primary: {
        field: 'lead_name',
        label: 'Lead Name',
        default: 'Unnamed Lead'
      },
      secondary: {
        field: 'company',
        label: 'Company',
        default: 'Company not specified'
      }
    },
    sections: {
      'Basic Information': {
        lead_name: 'Name',
        email: 'Email',
        phone: 'Phone',
        company: 'Company',
      },
      'Lead Details': {
        status: 'Status',
        lead_source: 'Lead Source',
        rating: 'Rating',
        industry: 'Industry',
      },
      'Additional Information': {
        annual_revenue: 'Annual Revenue',
        no_of_employees: 'Number of Employees',
        website: 'Website',
      },
    }
  },
  opportunity: {
    nameField: 'opportunity_name',
    previewFields: {
      primary: {
        field: 'opportunity_name',
        label: 'Opportunity Name',
        default: 'Unnamed Opportunity'
      },
      secondary: {
        field: 'stage',
        label: 'Stage',
        default: 'Stage not specified'
      }
    },
    sections: {
      'Basic Information': {
        opportunity_name: 'Opportunity Name',
        account_name: 'Account Name',
        stage: 'Stage',
        type: 'Type',
      },
      'Financial Details': {
        amount: 'Amount',
        expected_revenue: 'Expected Revenue',
        probability: 'Probability',
      },
      'Timeline': {
        close_date: 'Close Date',
        next_step: 'Next Step',
        forecast_category: 'Forecast Category',
      },
    }
  },
  b2c: {
    nameField: 'customer_name',
    previewFields: {
      primary: {
        field: 'customer_name',
        label: 'Customer Name',
        default: 'Unnamed Contact'
      },
      secondary: {
        field: 'demographic_segment',
        label: 'Demographic Segment',
        default: 'Demographic Segment not specified'
      }
    },
    sections: {
      'Basic Information': {
        city_of_residence: 'City',
        store_type: 'Store Type',
        gender: 'Gender',
        household_income: 'Income',
      },
      'Company Details': {
        account_name: 'Account',
        department: 'Department',
        role: 'Role',
      },
      'Additional Information': {
        status: 'Status',
        lead_source: 'Lead Source',
        mailing_address: 'Mailing Address',
      },
    }
  },
};

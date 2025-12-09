// Default menu items that should always be visible regardless of tenant
export const DEFAULT_MENU_ITEMS = ['assistant'];

// Menu configuration mapping organization domains to their allowed menu items
export const TENANT_MENU_CONFIG = {
  // B2C tenant - limited menu access
  'b2c': [
    'home',
    'assistant',
    'audiences',
    'analytics',
    'recipes'
  ],
  
  // iCustomer tenant - full menu access except analytics
  'icustomer.ai': [
    'home',
    'assistant',
    'agents',
    'audiences',
    'recipes'
  ],

  'reltio': [
    'home',
    'assistant',
    'audiences'
  ],

  'whoozbuying': [
    'home',
    'assistant',
    'audiences'
  ],

  
  // Default tenant - full menu access
  'default': [
    'home',
    'assistant',
    'agents',
    'audiences',
    'analytics',
    'recipes'
  ]
};

// Menu items in the order they should appear with their configurations
export const MENU_ORDER = [
  'home',
  'assistant',
  'agents',
  'audiences',
  'analytics',
  'recipes'
];

// Menu item configurations
export const MENU_CONFIG = {
  home: {
    icon: 'HomeOutlined',
    label: 'Home',
    path: '/home'
  },
  assistant: {
    icon: 'MessageOutlined',
    label: 'Assistant',
    path: '/assistant',
    hasDropdown: true,
    dropdownItems: [
      {
        icon: 'FieldTimeOutlined',
        label: 'History',
        path: '/chat-history'
      },
      {
        icon: 'PlusOutlined',
        label: 'New Chat',
        action: 'newChat'
      }
    ]
  },
  agents: {
    icon: 'RobotOutlined',
    label: 'Agents',
    path: '/agents'
  },
  audiences: {
    icon: 'TeamOutlined',
    label: 'Audiences',
    path: '/audiences'
  },
  analytics: {
    icon: 'LineChartOutlined',
    label: 'Analytics',
    path: '/analytics'
  },
  recipes: {
    icon: 'ImgToComponent',
    label: 'Recipes',
    path: '/recipes'
  }
};

// Footer configurations per tenant
export const TENANT_FOOTER_CONFIG = {
  'b2c': {
    showInfo: true
  },
  'icustomer.ai': {
    showInfo: true
  },
  'reltio': {
    showInfo: false
  },
  'whoozbuying': {
    showInfo: false
  },
  'default': {
    showInfo: true
  }
};

// Footer section configurations
export const FOOTER_CONFIG = {
  info: {
    sections: [
      {
        type: 'connect',
        title: 'Connect Source',
        buttonText: 'Connect'
      },
      {
        type: 'trial',
        title: 'Trial Status',
        status: 'Active',
        showCredits: true
      }
    ]
  },
  settings: {
    icon: 'SettingOutlined',
    label: 'Settings',
    path: '/settings'
  }
};

/**
 * Get footer configuration for a given organization domain
 * @param {string} organizationDomain - The organization's domain (e.g., 'b2c', 'icustomer.ai')
 * @returns {Object} Footer configuration for the organization
 */
export const getFooterConfig = (organizationDomain) => {
  const domain = organizationDomain.includes('.') 
    ? organizationDomain.split('.')[0] 
    : organizationDomain;
  
  return TENANT_FOOTER_CONFIG[domain] || TENANT_FOOTER_CONFIG.default;
};

/**
 * Get the allowed menu items for a given organization domain
 * @param {string} organizationDomain - The organization's domain (e.g., 'b2c', 'icustomer.ai')
 * @returns {string[]} Array of allowed menu item names for the organization in the correct order
 */
export const getAllowedMenuItems = (organizationDomain) => {
  // Extract the subdomain if full domain is provided
  const domain = organizationDomain.includes('.') 
    ? organizationDomain.split('.')[0] 
    : organizationDomain;
  
  // Get menu items for the domain, falling back to default if not specifically configured
  const allowedItems = TENANT_MENU_CONFIG[domain] || TENANT_MENU_CONFIG.default;
  
  // Return unique items in the correct order
  return MENU_ORDER.filter(item => allowedItems.includes(item));
};

/**
 * Check if a specific menu item is allowed for a given organization domain
 * @param {string} organizationDomain - The organization's domain (e.g., 'b2c', 'icustomer.ai')
 * @param {string} menuItem - The menu item to check
 * @returns {boolean} Whether the menu item is allowed
 */
export const isMenuItemAllowed = (organizationDomain, menuItem) => {
  const allowedItems = getAllowedMenuItems(organizationDomain);
  return allowedItems.includes(menuItem);
};

# Filter Categories Configuration

This document provides information about the filter categories configuration for the Filter Dropdown component.

## Overview

The filter categories configuration has been extracted into a separate file (`filterCategories.js`) to make it easier to modify the categories and their fields without changing the core component code. This allows for more flexible and maintainable code.

## File Structure

- `filterCategories.js`: Contains the configuration for filter categories, including the list of fields for each category, category icons, and the categorization logic.
- `FilterDropdown.jsx`: The component that uses the configuration to display the filter dropdown.

## How to Modify Filter Categories

### Adding or Removing Fields

To add or remove fields from a category, simply edit the `propertyCategories` object in `filterCategories.js`:

```javascript
export const propertyCategories = {
  "Firmographics": [
    "ic_acc_country", "country", "ic_acc_addr_city", "ic_acc_addr_state", 
    // Add or remove fields here
  ],
  "GTM & Customer Engagement": [
    "Status", "stage", "accountIntentScore6sense", "Engaged", "EngagedContactCount",
    // Add or remove fields here
  ],
  // Other categories...
};
```

### Adding a New Category

To add a new category:

1. Add the category to the `propertyCategories` object in `filterCategories.js`:

```javascript
export const propertyCategories = {
  // Existing categories...
  "New Category": [
    "field1", "field2", "field3"
  ]
};
```

2. Add an icon for the new category in the `categoryIcons` object:

```javascript
export const categoryIcons = {
  // Existing icons...
  "New Category": "IconName" // Use an icon name from Ant Design
};
```

3. Update the `categorizeProperty` function if needed to include logic for the new category.

### Modifying the Categorization Logic

The `categorizeProperty` function in `filterCategories.js` determines which category a field belongs to. You can modify this function to change how fields are categorized:

```javascript
export const categorizeProperty = (field, propertyCategories) => {
  // Existing logic...
  
  // Add new logic for categorization
  if (normalizedField.includes('new_pattern')) {
    return "Your Category";
  }
  
  // Default to Custom if no match found
  return "Custom";
};
```

## Current Categories

The current categories are:

1. **Firmographics**: Fields related to company information such as country, city, industry, size, revenue, etc.
2. **GTM & Customer Engagement**: Fields related to customer engagement, status, stage, intent score, etc.
3. **Technographics**: Fields related to technology usage, tech categories, etc.
4. **Relevancy Signals**: Fields related to signals and scores.
5. **Custom**: All other fields that don't fit into the above categories.

## Example: Adding a New Field

To add a new field "ic_company_age" to the Firmographics category:

1. Open `filterCategories.js`
2. Find the Firmographics array in the `propertyCategories` object
3. Add "ic_company_age" to the array:

```javascript
"Firmographics": [
  "ic_acc_country", "country", "ic_acc_addr_city", "ic_acc_addr_state", 
  "ic_acc_industry", "ic_acc_subindustry", "ic_acc_size", "ic_acc_employees", 
  "ic_acc_revenue", "ic_company_age" // Added new field
],
```

## Example: Adding a New Category

To add a new category "Financial Data":

1. Open `filterCategories.js`
2. Add the new category to the `propertyCategories` object:

```javascript
"Financial Data": [
  "ic_revenue_growth", "ic_profit_margin", "ic_ebitda"
],
```

3. Add an icon for the new category in the `categoryIcons` object:

```javascript
"Financial Data": "DollarOutlined",
```

4. Update the `categorizeProperty` function to include logic for the new category:

```javascript
// Check for Financial Data patterns
if (normalizedField.includes('revenue') || 
    normalizedField.includes('profit') || 
    normalizedField.includes('financial') || 
    normalizedField.includes('ebitda')) {
  return "Financial Data";
}
```

## Troubleshooting

If fields are not appearing in the expected categories:

1. Check that the field name is included in the correct category array in `propertyCategories`.
2. Check the `categorizeProperty` function to ensure the categorization logic is correct.
3. Check the console logs in the browser developer tools for any errors.

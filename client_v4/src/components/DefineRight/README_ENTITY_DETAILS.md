# Entity Details Modal Documentation

This document provides information about the Entity Details Modal component in the DefineRight component.

## Overview

The Entity Details Modal has been updated to support both account-related and people-related models. Previously, it was hardcoded to work primarily with account data, but now it's more flexible and can adapt to different entity types.

## Key Changes

1. **Renamed Component**: `AccountDetailsModal` has been renamed to `EntityDetailsModal` to reflect its more generic nature.

2. **Dynamic Object Type Detection**: The component now automatically detects the appropriate object type based on the selected model's name and key.

3. **Improved Display Logic**: The modal title and content now adapt based on the entity type, providing a more appropriate display for each type of entity.

4. **Better Handling of Missing Data**: The component now gracefully handles missing or undefined values.

## How It Works

### Object Type Detection

The `determineObjectType` function in the DefineRight component analyzes the selected object to determine the appropriate object type:

```javascript
const determineObjectType = () => {
  // Special case for b2c model
  if (selectedObject.key === "5e500a2d-f5b4-40ed-b516-80231ad76557") {
    return 'b2c';
  }
  
  // Check if the model name or key contains indicators of specific object types
  const modelName = (selectedObject.name || '').toLowerCase();
  const modelKey = (selectedObject.key || '').toLowerCase();
  
  if (modelName.includes('contact') || modelKey.includes('contact')) {
    return 'contact';
  }
  if (modelName.includes('lead') || modelKey.includes('lead')) {
    return 'lead';
  }
  if (modelName.includes('opportunity') || modelKey.includes('opportunity')) {
    return 'opportunity';
  }
  
  // Default to the provided objectType or 'account'
  return objectType || 'account';
};
```

### Dynamic Title Generation

The modal title is generated based on the entity type:

```javascript
const getDisplayName = () => {
  const name = entity[config.nameField];
  if (!name) {
    // Fallback to a generic title based on object type
    const typeLabels = {
      'account': 'Account',
      'contact': 'Contact',
      'lead': 'Lead',
      'opportunity': 'Opportunity',
      'b2c': 'Customer'
    };
    return typeLabels[objectType] || 'Details';
  }
  return name;
};
```

## Object Configurations

The component uses configurations from `objectConfigs.js` to determine how to display different entity types. Each entity type has its own configuration with:

- `nameField`: The field used for the entity's name
- `previewFields`: Fields used in the list preview
- `sections`: Sections and fields to display in the details modal

## Adding a New Entity Type

To add support for a new entity type:

1. Add a new configuration to `objectConfigs.js`:

```javascript
export const objectConfigs = {
  // Existing configurations...
  
  newEntityType: {
    nameField: 'entity_name',
    previewFields: {
      primary: {
        field: 'entity_name',
        label: 'Entity Name',
        default: 'Unnamed Entity'
      },
      secondary: {
        field: 'entity_type',
        label: 'Type',
        default: 'Type not specified'
      }
    },
    sections: {
      'Basic Information': {
        entity_name: 'Name',
        entity_id: 'ID',
        // Other fields...
      },
      // Other sections...
    }
  },
};
```

2. Update the `determineObjectType` function in DefineRight.jsx to detect the new entity type:

```javascript
const determineObjectType = () => {
  // Existing logic...
  
  if (modelName.includes('newentity') || modelKey.includes('newentity')) {
    return 'newEntityType';
  }
  
  // Default logic...
};
```

3. Add a label for the new entity type in the `getDisplayName` function in EntityDetailsModal:

```javascript
const typeLabels = {
  // Existing labels...
  'newEntityType': 'New Entity',
};
```

## Customizing the Display

### Changing Section Titles

To change the section titles for an entity type, update the `sections` object in the entity's configuration in `objectConfigs.js`:

```javascript
sections: {
  'New Section Title': {
    // Fields...
  },
}
```

### Adding or Removing Fields

To add or remove fields from a section, update the fields object in the entity's configuration:

```javascript
'Basic Information': {
  entity_name: 'Name',
  entity_id: 'ID',
  new_field: 'New Field Label', // Add a new field
  // Remove a field by deleting its line
},
```

## Troubleshooting

If fields are not appearing in the modal:

1. Check that the field names in the configuration match the actual field names in the data.
2. Verify that the data contains the expected fields.
3. Check the console for any errors.
4. Ensure that the correct object type is being detected.

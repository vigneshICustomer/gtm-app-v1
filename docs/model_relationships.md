# Model Relationships

This document describes the model relationships feature, which allows users to define and manage relationships between different models for join operations.

## Database Schema

The relationships are stored in the `dev.model_relationships` table with the following structure:

```sql
CREATE TABLE dev.model_relationships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_model_id UUID NOT NULL,
    target_model_id UUID NOT NULL,
    source_column VARCHAR(255) NOT NULL,
    target_column VARCHAR(255) NOT NULL,
    relationship_type VARCHAR(50) NOT NULL,
    alias VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active'
);
```

## API Endpoints

### Get Model Relationships
```
GET /models/relationships?model_id={model_id}
```
Returns all active relationships for a specific model.

### Create Relationship
```
POST /models/relationships
```
Creates a new relationship between two models.

Request body:
```json
{
    "source_model_id": "uuid",
    "target_model_id": "uuid",
    "source_column": "string",
    "target_column": "string",
    "relationship_type": "one_to_one|one_to_many|many_to_one",
    "alias": "string",
    "description": "string (optional)"
}
```

### Delete Relationship
```
DELETE /models/relationships/{id}
```
Soft deletes a relationship by setting its status to 'deleted'.

## Relationship Types

- `one_to_one`: One-to-one relationship between models
- `one_to_many`: One-to-many relationship from source to target
- `many_to_one`: Many-to-one relationship from source to target

## Frontend Components

### RelationshipsTab
Located at `src/components/Tabs/DataManager/models/RelationshipsTab.jsx`

Features:
- View existing relationships
- Add new relationships with validation
- Delete relationships
- Dynamic loading of available columns
- Search functionality for models and columns

### Model Relationship Service
Located at `src/services/modelRelationships.js`

Provides API client functions for:
- Getting model relationships
- Creating relationships
- Deleting relationships
- Getting available models
- Getting model columns

## Usage Example

```javascript
// Get relationships for a model
const relationships = await getModelRelationships({ model_id: 'model-uuid' });

// Create a new relationship
const newRelationship = await createModelRelationship({
    source_model_id: 'source-model-uuid',
    target_model_id: 'target-model-uuid',
    source_column: 'id',
    target_column: 'account_id',
    relationship_type: 'one_to_many',
    alias: 'acc',
    description: 'Account relationship'
});

// Delete a relationship
await deleteModelRelationship('relationship-uuid');
```

## Validation Rules

1. Alias Format:
   - Must start with a letter
   - Can contain only letters, numbers, and underscores
   - Must be unique per source model

2. Relationship Type:
   - Must be one of: 'one_to_one', 'one_to_many', 'many_to_one'

3. Columns:
   - Both source and target columns must exist in their respective models
   - Duplicate relationships between the same columns are not allowed

## Error Handling

The API returns standardized error responses:

```json
{
    "success": false,
    "error": "Error message describing the issue"
}
```

Common error cases:
- Missing required fields
- Invalid relationship type
- Invalid alias format
- Duplicate relationship
- Model not found or inactive
- Duplicate alias for same source model

## Future Improvements

1. Support for composite keys in relationships
2. Bidirectional relationship creation
3. Relationship visualization
4. Impact analysis for relationship deletion
5. Relationship migration tools
6. Performance optimization for large number of relationships

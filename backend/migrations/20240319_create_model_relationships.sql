-- Create model_relationships table
CREATE TABLE IF NOT EXISTS dev.model_relationships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_model_id UUID NOT NULL,
    target_model_id UUID NOT NULL,
    source_column VARCHAR(255) NOT NULL,
    target_column VARCHAR(255) NOT NULL,
    relationship_type VARCHAR(50) NOT NULL CHECK (relationship_type IN ('one_to_one', 'one_to_many', 'many_to_one')),
    alias VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active',
    CONSTRAINT fk_source_model FOREIGN KEY (source_model_id) REFERENCES dev.models(id) ON DELETE CASCADE,
    CONSTRAINT fk_target_model FOREIGN KEY (target_model_id) REFERENCES dev.models(id) ON DELETE CASCADE,
    CONSTRAINT unique_relationship UNIQUE (source_model_id, target_model_id, source_column, target_column),
    CONSTRAINT valid_alias CHECK (alias ~ '^[a-zA-Z][a-zA-Z0-9_]*$')
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_model_relationships_source ON dev.model_relationships(source_model_id);
CREATE INDEX IF NOT EXISTS idx_model_relationships_target ON dev.model_relationships(target_model_id);

-- Create function to update timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updating timestamp
DROP TRIGGER IF EXISTS update_model_relationships_updated_at ON dev.model_relationships;
CREATE TRIGGER update_model_relationships_updated_at
    BEFORE UPDATE ON dev.model_relationships
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments for documentation
COMMENT ON TABLE dev.model_relationships IS 'Stores relationships between models for join operations';
COMMENT ON COLUMN dev.model_relationships.source_model_id IS 'ID of the source model';
COMMENT ON COLUMN dev.model_relationships.target_model_id IS 'ID of the target model';
COMMENT ON COLUMN dev.model_relationships.source_column IS 'Column name in the source model';
COMMENT ON COLUMN dev.model_relationships.target_column IS 'Column name in the target model';
COMMENT ON COLUMN dev.model_relationships.relationship_type IS 'Type of relationship (one_to_one, one_to_many, many_to_one)';
COMMENT ON COLUMN dev.model_relationships.alias IS 'SQL alias for the join operation';
COMMENT ON COLUMN dev.model_relationships.description IS 'Optional description of the relationship';
COMMENT ON COLUMN dev.model_relationships.status IS 'Status of the relationship (active, deleted)';

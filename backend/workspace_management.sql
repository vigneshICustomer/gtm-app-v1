CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
 
 CREATE TABLE dev.plans (
   	plan_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_name VARCHAR(255),
    price DECIMAL(10, 2),
    is_recurring BOOLEAN,
    benefits JSONB,
    credits INT,
	is_freemium BOOLEAN,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE dev.organisation (
    organisation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organisation_name VARCHAR(255) UNIQUE NOT NULL,
    plan_id UUID NOT NULL,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (plan_id) REFERENCES dev.plans(plan_id)
);

CREATE TABLE dev.subscriptions (
    subscription_id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_id UUID NOT NULL,
    organisation_id UUID NOT NULL,
    credit_balance INT,
    total_credits INT,
    next_billing_date DATE,
    subscription_status VARCHAR(50),
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (plan_id) REFERENCES dev.plans(plan_id),
    FOREIGN KEY (organisation_id) REFERENCES dev.organisation(organisation_id)
);


CREATE TABLE dev.resources (
    resource_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resource_name VARCHAR(255) UNIQUE NOT NULL,
    resource_description TEXT,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE dev.permissions (
    permission_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resource_id UUID NOT NULL,
    permission_name VARCHAR(255),
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (resource_id) REFERENCES dev.resources(resource_id)
);

CREATE TABLE dev.plan_resources (
	plan_id UUID NOT NULL,
	resource_id UUID NOT NULL,
    FOREIGN KEY (plan_id) REFERENCES dev.plans(plan_id),
    FOREIGN KEY (resource_id) REFERENCES dev.resources(resource_id)
);

CREATE TABLE dev.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	name VARCHAR(255),
    username VARCHAR(50),
    password VARCHAR(50),
	email VARCHAR(50),
	google_id VARCHAR(255),
	organisation_id UUID,
	verify INT,
	verification_code VARCHAR(50),
	password_reset_token VARCHAR(255),
	is_super_admin BOOLEAN,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (organisation_id) REFERENCES dev.organisation(organisation_id)
);

CREATE TABLE dev.workspaces (
    workspace_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_name VARCHAR(255) NOT NULL,
	organisation_id UUID NOT NULL,
	created_by UUID NOT NULL,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (organisation_id) REFERENCES dev.organisation(organisation_id),
	FOREIGN KEY (created_by) REFERENCES dev.users(id)
);

ALTER TABLE dev.workspaces 
ADD CONSTRAINT unique_workpsace_per_organisation UNIQUE (organisation_id, workspace_name);

CREATE TABLE dev.roles (
    role_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_name VARCHAR(255) NOT NULL,
    role_description VARCHAR(255),
    role_type VARCHAR(50) CHECK (role_type IN ('default', 'custom')),
    workspace_id UUID NOT NULL,
	default_admin BOOLEAN,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (workspace_id) REFERENCES dev.workspaces(workspace_id)
);

CREATE UNIQUE INDEX unqiue_default_admin_role_per_workspace ON dev.roles (workspace_id, default_admin)
WHERE default_admin = true;

CREATE TABLE dev.workspace_users (
    user_id UUID NOT NULL,
    workspace_id UUID NOT NULL,
	role_id UUID NOT NULL,
	is_admin BOOLEAN,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (workspace_id) REFERENCES dev.workspaces(workspace_id),
	FOREIGN KEY (user_id) REFERENCES dev.users(id),
	FOREIGN KEY (role_id) REFERENCES dev.roles(role_id),
    PRIMARY KEY (user_id, workspace_id, role_id)
);


CREATE TABLE dev.role_permissions (
    role_id UUID NOT NULL,
    permission_id UUID NOT NULL,
    FOREIGN KEY (role_id) REFERENCES dev.roles(role_id),
    FOREIGN KEY (permission_id) REFERENCES dev.permissions(permission_id),
	PRIMARY KEY (role_id, permission_id)
);


CREATE TABLE dev.invitations (
	invitation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	workspace_id UUID NOT NULL, 
	role_id UUID NOT NULL,
	email_address VARCHAR(255),
	expiration_date TIMESTAMPTZ,
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
 	FOREIGN KEY (workspace_id) REFERENCES dev.workspaces(workspace_id),
    FOREIGN KEY (role_id) REFERENCES dev.roles(role_id)
);

CREATE TABLE dev.platform_api_keys (
	api_key_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	workspace_id UUID NOT NULL,
	api_key_name VARCHAR(255),
	api_key_value VARCHAR(255),
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (workspace_id) REFERENCES dev.workspaces(workspace_id)
);

CREATE TABLE dev.third_party_api_keys (
	api_key_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	workspace_id UUID NOT NULL,
	api_key_name VARCHAR(255),
	api_key_value VARCHAR(255),
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (workspace_id) REFERENCES dev.workspaces(workspace_id)
);

CREATE TABLE dev.app_request (
	request_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	user_id UUID NOT NULL,
	request_status VARCHAR(50) CHECK (request_status IN ('accepted', 'pending', 'rejected')),
	created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (user_id) REFERENCES dev.users(id)
);



-- User table changes to merge in existing system

-- ALTER TABLE dev.users
-- ADD COLUMN organisation_id UUID,
-- ADD COLUMN is_super_admin BOOLEAN;

-- ALTER TABLE dev.users
-- ADD CONSTRAINT fk_organisation
-- FOREIGN KEY (organisation_id) REFERENCES dev.organisation(organisation_id);
import Joi from "joi";

export const createWorkspace = {
  body: Joi.object().keys({
    workspace_name: Joi.string().required(),
  }),
};

export const addWorkspaceUser = {
  params: Joi.object().keys({
    workspace_id: Joi.string().required(),
  }),
  body: Joi.object().keys({
    role_id: Joi.string().required(),
    member_id: Joi.string().required(),
  }),
};

export const getWorkspaceUsers = {
  params: Joi.object().keys({
    workspace_id: Joi.string().required(),
  }),
  query: Joi.object().keys({
    limit: Joi.number().default(20),
    page: Joi.number().default(1),
    email: Joi.string(),
  }),
};

export const createCustomRole = {
  params: Joi.object().keys({
    workspace_id: Joi.string().required(),
  }),
  body: Joi.object().keys({
    role_name: Joi.string().required(),
    role_description: Joi.string().required(),
    permissions: Joi.array().items(Joi.string()).min(1),
  }),
};

export const updateCustomeRole = {
  params: Joi.object().keys({
    workspace_id: Joi.string().required(),
    role_id: Joi.string().required(),
  }),
  body: Joi.object().keys({
    role_name: Joi.string().required(),
    permissions: Joi.array().optional().items(Joi.string()).min(1),
  }),
};

export const updateUserRole = {
  params: Joi.object().keys({
    workspace_id: Joi.string().required(),
  }),
  body: Joi.object().keys({
    role_id: Joi.string().required(),
    member_id: Joi.string().required(),
  }),
};

import Joi from "joi";

export const approveAppRequest = {
  body: Joi.object().keys({
    request_id: Joi.string().required(),
    organisation_name: Joi.string().required(),
    plan_id: Joi.string().required(),
  }),
};

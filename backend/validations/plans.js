import Joi from "joi";

export const createFreemiumPlan = {
  body: Joi.object().keys({
    plan_name: Joi.string().required(),
    resources: Joi.array().items(Joi.string()).min(1),
    credits: Joi.number().required(),
  }),
};

import Joi from "joi"

export const validationSchema = Joi.object({
  name:Joi.string().min(3).max(20).required(),
  email:Joi.string().email().required(),
  password:Joi.string().min(6).required(),
  phone: Joi.string().pattern(/^01[0125][0-9]{8}$/)
},
{isDelete:Joi.boolean()})

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
})
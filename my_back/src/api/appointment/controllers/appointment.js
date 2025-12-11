"use strict";

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController(
  "api::appointment.appointment",
  ({ strapi }) => ({
  
    async find(ctx) {
      const { user } = ctx.state;
      const isDoctor = user && user.role && user.role.name === "Doctor";

      if (isDoctor) {
     
        const doctorEntity = await strapi.db
          .query("api::doctor.doctor")
          .findOne({
            where: { user: user.id }, 
            select: ["id"], 
          });

        if (doctorEntity) {
          const doctorId = doctorEntity.id;

          ctx.query.filters = {
            ...ctx.query.filters, 
            doctor: {
              id: {
                $eq: doctorId, 
              },
            },
          };
        } else {
          ctx.query.filters = { id: { $eq: null } };
        }
      }

     const { data, meta } = await super.find(ctx);
      return { data, meta };
    },
  })
);

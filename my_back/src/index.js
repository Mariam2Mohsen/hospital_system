"use strict";

module.exports = {
  /**
   * The bootstrap function runs when Strapi starts.
   */
  async bootstrap({ strapi }) {
    await createInitialData(strapi);

    // --- Grant Permissions for Registration ---
    try {
      const authenticatedRole = await strapi
        .query("plugin::users-permissions.role")
        .findOne({ where: { type: "authenticated" } });

      if (authenticatedRole) {
        // --- Grant Create Doctor ---
        const createPermission = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: {
              role: authenticatedRole.id,
              action: "api::doctor.doctor.create",
            },
          });

        if (!createPermission) {
          await strapi.query("plugin::users-permissions.permission").create({
            data: {
              action: "api::doctor.doctor.create",
              role: authenticatedRole.id,
            },
          });
          console.log("Granted create permission for Doctor to Authenticated role.");
        }

        // --- Grant Update Doctor ---
        const updateDocPermission = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: {
              role: authenticatedRole.id,
              action: "api::doctor.doctor.update",
            },
          });

        if (!updateDocPermission) {
          await strapi.query("plugin::users-permissions.permission").create({
            data: {
              action: "api::doctor.doctor.update",
              role: authenticatedRole.id,
            },
          });
          console.log("Granted update permission for Doctor to Authenticated role.");
        }

        // --- Grant Find/FindOne Doctor to Authenticated (Crucial for logged in users) ---
        const findDocAuth = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: {
              role: authenticatedRole.id,
              action: "api::doctor.doctor.find",
            },
          });

        if (!findDocAuth) {
          await strapi.query("plugin::users-permissions.permission").create({
            data: {
              action: "api::doctor.doctor.find",
              role: authenticatedRole.id,
            },
          });
          console.log("Granted find permission for Doctor to Authenticated role.");
        }

        const findOneDocAuth = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: {
              role: authenticatedRole.id,
              action: "api::doctor.doctor.findOne",
            },
          });

        if (!findOneDocAuth) {
          await strapi.query("plugin::users-permissions.permission").create({
            data: {
              action: "api::doctor.doctor.findOne",
              role: authenticatedRole.id,
            },
          });
          console.log("Granted findOne permission for Doctor to Authenticated role.");
        }

        // --- Grant Update User (to link doctor) ---
        const updateUserPermission = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: {
              role: authenticatedRole.id,
              action: "plugin::users-permissions.user.update",
            },
          });

        if (!updateUserPermission) {
          await strapi.query("plugin::users-permissions.permission").create({
            data: {
              action: "plugin::users-permissions.user.update",
              role: authenticatedRole.id,
            },
          });
          console.log("Granted update permission for User to Authenticated role.");
        }

        // --- Grant Public Permissions ---
        const publicRole = await strapi
          .query("plugin::users-permissions.role")
          .findOne({ where: { type: "public" } });

        if (publicRole) {
          const findDoc = await strapi.query("plugin::users-permissions.permission").findOne({
            where: { role: publicRole.id, action: "api::doctor.doctor.find" }
          });
          if (!findDoc) {
            await strapi.query("plugin::users-permissions.permission").create({
              data: { action: "api::doctor.doctor.find", role: publicRole.id }
            });
            console.log("Granted public find doctor");
          }
          const findDocOne = await strapi.query("plugin::users-permissions.permission").findOne({
            where: { role: publicRole.id, action: "api::doctor.doctor.findOne" }
          });
          if (!findDocOne) {
            await strapi.query("plugin::users-permissions.permission").create({
              data: { action: "api::doctor.doctor.findOne", role: publicRole.id }
            });
            console.log("Granted public findOne doctor");
          }
        }

        // --- Grant Create/Find Department (for seeding/lookup) ---
        const createDeptPermission = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: {
              role: authenticatedRole.id,
              action: "api::department.department.create",
            }
          });

        if (!createDeptPermission) {
          await strapi.query("plugin::users-permissions.permission").create({
            data: {
              action: "api::department.department.create",
              role: authenticatedRole.id,
            },
          });
          console.log("Granted create permission for Department to Authenticated role.");
        }

        const findDeptPermission = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: {
              role: authenticatedRole.id,
              action: "api::department.department.find",
            }
          });

        if (!findDeptPermission) {
          await strapi.query("plugin::users-permissions.permission").create({
            data: {
              action: "api::department.department.find",
              role: authenticatedRole.id,
            },
          });
          console.log("Granted find permission for Department to Authenticated role.");
        }
      }
    } catch (err) {
      console.error("Failed to grant permissions:", err);
    }
  },
};

/**
 * Function to create initial data entities (Departments, Doctors, Patients, Appointments)
 */
async function createInitialData(strapi) {
  // --- 1. Check if data already exists to prevent duplication ---
  const departmentCount = await strapi.db
    .query("api::department.department")
    .count();

  if (departmentCount > 0) {
    console.log("Initial data already exists. Skipping creation.");
    return;
  }

  console.log("Starting initial data creation...");

  // --- 2. Create Departments ---
  const departmentData = [
    {
      name: "Dermatology",
      description: "Diagnosis and treatment of skin, hair, and nail disorders.",
    },
    {
      name: "Cardiology",
      description:
        "Diagnosis and treatment of heart and blood vessel conditions.",
    },
  ];

  const createdDepartments = {};
  for (const dep of departmentData) {
    const createdDep = await strapi
      .service("api::department.department")
      .create({ data: dep });
    createdDepartments[dep.name] = createdDep.id;
  }

  // --- 3. Create Doctors (Note: User accounts must be linked manually or in a separate script) ---
  const doctorData = [
    {
      name: "Dr. Ahmed Sami",
      specialty: "Dermatologist",
      mail: "d.ahmed@clinic.com",
      department: createdDepartments["Dermatology"],
      credential: "MD",
      password: "Password123!",
      image: 12
    },
    {
      name: "Dr. Sara Mahmoud",
      specialty: "Cardiologist",
      mail: "d.sara@clinic.com",
      department: createdDepartments["Cardiology"],
      credential: "MD",
      password: "Password123!",
      image: 12
    },
  ];

  const createdDoctors = {};
  for (const doc of doctorData) {
    const createdDoc = await strapi
      .service("api::doctor.doctor")
      .create({ data: doc });
    createdDoctors[doc.name] = createdDoc.id;
  }

  // --- 4. Create Patients ---
  const patientData = [
    { name: "Mariam Ali", mail: "mariam@mail.com", phone: "01001234567" },
    { name: "Khaled Fahd", mail: "khaled@mail.com", phone: "01119876543" },
  ];

  const createdPatients = {};
  for (const pat of patientData) {
    const createdPat = await strapi
      .service("api::patient.patient")
      .create({ data: pat });
    createdPatients[pat.name] = createdPat.id;
  }

  // --- 5. Create Appointments ---
  const appointmentData = [
    {
      AppointmentDate: new Date(Date.now() + 86400000), // Appointment tomorrow
      ReasonForVisit: "Routine Checkup",
      statusStatement: "Confirmed", // Assumes 'Confirmed' is a valid enum value
      doctor: createdDoctors["Dr. Ahmed Sami"],
      patient: createdPatients["Mariam Ali"],
    },
    {
      AppointmentDate: new Date(Date.now() + 172800000), // Appointment day after tomorrow
      ReasonForVisit: "Chest Pain Consultation",
      statusStatement: "Pending", // Assumes 'Pending' is a valid enum value
      doctor: createdDoctors["Dr. Sara Mahmoud"],
      patient: createdPatients["Khaled Fahd"],
    },
  ];

  for (const app of appointmentData) {
    await strapi.service("api::appointment.appointment").create({ data: app });
  }

  console.log("All initial data created successfully.");
}

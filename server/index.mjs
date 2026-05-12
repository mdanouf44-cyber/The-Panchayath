import cors from "cors";
import express from "express";
import {
  createComplaint,
  deleteComplaint,
  getBootstrap,
  updateComplaintDetails,
  updateComplaintStatus,
} from "./store.mjs";

const app = express();
const port = Number.parseInt(process.env.PORT ?? "4000", 10);
const defaultTenantId = process.env.DEFAULT_TENANT_ID ?? "demo-panchayat";

app.use(cors());
app.use(express.json());

function ensureAdmin(request, response) {
  const role = request.header("x-user-role");

  if (!role || role === "citizen") {
    response.status(403).json({
      error: "Only Panchayat admin logins can perform this action.",
    });
    return null;
  }

  return {
    role,
    actor: request.header("x-user-name") ?? "Panchayat Admin",
  };
}

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "the-panchayath-api" });
});

app.get("/api/bootstrap", (request, response) => {
  const tenantId = request.query.tenantId?.toString() ?? defaultTenantId;
  response.json(getBootstrap(tenantId));
});

app.post("/api/complaints", (request, response) => {
  const tenantId = request.body.tenantId ?? defaultTenantId;
  const requiredFields = [
    "title",
    "category",
    "subcategory",
    "citizenName",
    "ward",
    "description",
    "location",
  ];

  const missing = requiredFields.filter((field) => !request.body[field]);

  if (missing.length > 0) {
    response.status(400).json({
      error: "Missing required fields",
      fields: missing,
    });
    return;
  }

  const complaint = createComplaint(tenantId, request.body);
  response.status(201).json(complaint);
});

app.patch("/api/complaints/:complaintId/status", (request, response) => {
  const tenantId = request.body.tenantId ?? defaultTenantId;
  const admin = ensureAdmin(request, response);

  if (!admin) {
    return;
  }

  if (!request.body.status || !request.body.note) {
    response.status(400).json({
      error: "Status and note are required.",
    });
    return;
  }

  const complaint = updateComplaintStatus(tenantId, request.params.complaintId, {
    status: request.body.status,
    note: request.body.note,
    actor: admin.actor,
  });

  if (!complaint) {
    response.status(404).json({
      error: "Complaint not found.",
    });
    return;
  }

  response.json(complaint);
});

app.patch("/api/complaints/:complaintId", (request, response) => {
  const tenantId = request.body.tenantId ?? defaultTenantId;
  const admin = ensureAdmin(request, response);

  if (!admin) {
    return;
  }

  const requiredFields = [
    "title",
    "category",
    "subcategory",
    "ward",
    "description",
    "location",
    "note",
  ];

  const missing = requiredFields.filter((field) => !request.body[field]);

  if (missing.length > 0) {
    response.status(400).json({
      error: "Missing required fields",
      fields: missing,
    });
    return;
  }

  const complaint = updateComplaintDetails(tenantId, request.params.complaintId, {
    ...request.body,
    actor: admin.actor,
  });

  if (!complaint) {
    response.status(404).json({
      error: "Complaint not found.",
    });
    return;
  }

  response.json(complaint);
});

app.delete("/api/complaints/:complaintId", (request, response) => {
  const tenantId = request.query.tenantId?.toString() ?? defaultTenantId;
  const admin = ensureAdmin(request, response);

  if (!admin) {
    return;
  }

  const deleted = deleteComplaint(tenantId, request.params.complaintId);

  if (!deleted) {
    response.status(404).json({
      error: "Complaint not found.",
    });
    return;
  }

  response.status(204).send();
});

app.listen(port, () => {
  console.log(`The Panchayath API listening on http://localhost:${port}`);
});

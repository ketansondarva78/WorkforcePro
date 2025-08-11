# WorkforcePro — Full GitHub-Ready Repo

- **backend/** — Node.js + Express + MongoDB API (Auth, Employees, Shifts, Attendance, Leaves, Payroll v2, Reports v2)
- **frontend/** — Vite React app (set `VITE_API_BASE_URL`)
- **infra/** — Terraform: ECS Fargate (API), Secrets Manager, S3 + CloudFront (frontend)
- **.github/workflows/** — CI for API (Docker→ECR→Terraform) & Frontend (Vite→S3→CloudFront)

## Local dev
```bash
# API
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
# Swagger: http://localhost:8080/api/v1/docs

# Frontend
cd ../frontend
cp .env.example .env    # set VITE_API_BASE_URL=http://localhost:8080/api
npm install
npm run dev             # http://localhost:5173
```

## Docker (API + Mongo)
```bash
cd backend
docker-compose up --build
```

## CI/CD (GitHub)
Add repository secrets:
- `AWS_REGION`, `AWS_ROLE_TO_ASSUME`, `ECR_REPOSITORY`
- optional `TF_VAR_secrets` (JSON from Secrets stack output)

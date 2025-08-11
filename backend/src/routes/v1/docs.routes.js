import { Router } from 'express';import swaggerUi from 'swagger-ui-express';
const r=Router();
const spec={openapi:'3.0.0',info:{title:'WorkforcePro API',version:'1.0.0'},servers:[{url:'/api'}],paths:{
  '/v1/auth/register':{post:{summary:'Register'}},
  '/v1/auth/login':{post:{summary:'Login'}},
  '/v1/auth/refresh':{post:{summary:'Refresh token'}},
  '/v1/employees':{get:{summary:'List employees'},post:{summary:'Create employee'}},
  '/v1/employees/{id}':{get:{summary:'Get employee'},put:{summary:'Update employee'},delete:{summary:'Delete employee'}},
  '/v1/shifts':{get:{summary:'List shifts'},post:{summary:'Create shift'}},
  '/v1/shifts/{id}':{put:{summary:'Update shift'},delete:{summary:'Delete shift'}},
  '/v1/shifts/assign':{post:{summary:'Assign shift'}},
  '/v1/shifts/assignments':{get:{summary:'List assignments'}},
  '/v1/attendance':{get:{summary:'List attendance'}},
  '/v1/attendance/punch-in':{post:{summary:'Punch in'}},
  '/v1/attendance/punch-out':{post:{summary:'Punch out'}},
  '/v1/leaves':{get:{summary:'List leaves'},post:{summary:'Request leave'}},
  '/v1/leaves/{id}/decision':{patch:{summary:'Approve/Reject leave'}},
  '/v1/payroll':{get:{summary:'List payroll runs'},post:{summary:'Create payroll run'}},
  '/v1/payroll/{id}':{get:{summary:'Get payroll run'}},
  '/v1/payroll/{id}/recalculate':{post:{summary:'Recalculate payroll run'}},
  '/v1/payroll/{id}/finalize':{post:{summary:'Finalize payroll run'}},
  '/v1/payroll/{id}/payslip/{employeeId}.pdf':{get:{summary:'Download payslip PDF'}},
  '/v1/reports/attendance':{get:{summary:'Attendance summary (JSON/CSV via ?format=csv)'}},
  '/v1/reports/leaves':{get:{summary:'Leave summary (JSON/CSV via ?format=csv)'}},
  '/v1/reports/payroll':{get:{summary:'Payroll summary (JSON/CSV via ?format=csv)'}},
  '/v1/reports/department-productivity':{get:{summary:'Dept productivity (JSON/CSV)'}}
}};
r.use('/', swaggerUi.serve, swaggerUi.setup(spec));export default r;

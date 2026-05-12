# API Examples

## Register
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "Aarav Reddy",
  "email": "aarav@example.com",
  "password": "StrongPass123"
}
```

## Scan Job
```http
POST /api/v1/scans/job
Authorization: Bearer <token>
Content-Type: application/json

{
  "job_title": "Java Developer Fresher",
  "company_name": "Infosys",
  "job_description": "Congratulations! Direct joining. Pay registration fee now.",
  "salary_offered": "25 LPA",
  "employment_type": "Full-time",
  "work_mode": "Remote",
  "company_website_url": "http://infosys-careers-offer.xyz",
  "hr_email_id": "infosyscareer@gmail.com",
  "contact_number": "+91 9000000000",
  "platform_source": "WhatsApp",
  "experience_level": "Fresher"
}
```

## Scan Message
```http
POST /api/v1/scans/message
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "Congratulations! Pay ₹1500 registration fee for Infosys interview slot today.",
  "source": "WhatsApp"
}
```

# Security Notes

## Demo Credentials

This project uses dummy accounts and passwords for local development
and demonstration purposes only.

Demo passwords are stored in the seed data temporarily to make
testing easier.

## Production Security

- Real user passwords must never be stored in plain text.
- Supabase Auth will handle authentication and password hashing.
- Environment variables and API secrets must not be committed to GitHub.
- Role-based access must be enforced on the backend.
- Demo credentials must be removed before production deployment.
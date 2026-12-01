# E-Pass Outing Asrama Ibnu Sina

Cloudflare Pages + Pages Functions + D1 starter project.

## Before using real student data
Have an authorized adult/school administrator own the GitHub and Cloudflare accounts. Obtain school approval, test with fictional accounts, and review privacy/security requirements.

## Deploy
1. Create a Cloudflare D1 database named `epass-ibnu-sina`.
2. Run `schema.sql` in the D1 console.
3. Upload this project to a GitHub repository.
4. Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git.
5. Build output directory: `public`. No build command.
6. Pages project Settings -> Functions -> D1 binding: variable `DB`, select the database.
7. Add encrypted secrets `SESSION_SECRET` and `BOOTSTRAP_SECRET` (each long, random, unique).
8. Redeploy. Open the site and use “Persediaan pentadbir pertama” once.
9. Admin creates individual student and warden accounts.

Use fictional records for testing. For production, add rate limiting, password reset/forced password change, backup/restore, and an independent security review.

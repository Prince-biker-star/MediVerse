# MediVerse

MediVerse is a static healthcare web interface prototype for patients, doctors, and hospital staff. It includes a role-based sign-in experience, account creation controls, a preview assistant, and separate dashboards for each account type.

## Features

- Role-based sign-in for doctors, patients, and staff
- Demo account creation interface
- Password visibility toggle
- Patient dashboard with appointments, records, medicines, and AI assistant actions
- Doctor dashboard with appointments and patient overview
- Staff dashboard with receptionist, pharmacy, and laboratory actions
- Responsive layout and healthcare-focused visual design

## Demo Sign-In

Choose an account type, then use an email in the matching format and the demo password:

| Account type | Example email |
| --- | --- |
| Doctor | `doctorname@mediverse.com` |
| Patient | `patientname@mediverse.com` |
| Staff | `staffname@mediverse.com` |

**Demo password:** `admin@12345678`

> This project is a front-end prototype. Authentication, password recovery, account storage, and assistant responses are not connected to backend services.

## Project Structure

```text
MediVerse/
|-- index.html       # Sign-in and account creation screen
|-- doctor.html      # Doctor dashboard
|-- patient.html     # Patient dashboard
|-- staff.html       # Hospital staff dashboard
|-- hello.html       # Redirect page
|-- app.js           # Authentication and assistant interactions
|-- role-pages.js    # Role dashboard interactions
|-- styles.css       # Shared responsive styles
`-- assets/           # Images, logos, and app-store badges
```

## Run Locally

Because the project uses only HTML, CSS, and JavaScript, no build step or package installation is required.

Open `index.html` directly in a browser, or run a local server:

```powershell
cd "C:\Users\svt\Desktop\Prince Project\MediVerse"
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## License

No license has been specified for this project.

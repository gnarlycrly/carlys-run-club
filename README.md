# Carly’s Run Club – RSVP App
**Live Site:** <https://runclub.carlyjazwin.com/>  

# Overview 
Carly’s Run Club is A serverless AWS full-stack web app for browsing local running events and submitting RSVPs.
The frontend is built in HTML/CSS/JavaScript, and the backend uses a serverless Node.js Lambda function with API Gateway, RDS MySQL, and DynamoDB.
The app is globally deployed using S3 + CloudFront.

---

## Architecture

```sql

Frontend (HTML/CSS/JavaScript)
        ↓
   API Gateway (REST)
        ↓
   AWS Lambda (Node.js)
        ↓
 -----------------------------
|   RDS MySQL   | DynamoDB    |
|  event data   | RSVP cache  |
 -----------------------------
        ↓
S3 Static Hosting + CloudFront CDN


```


# Features

## 🏃 Event Browsing

- View all upcoming runs

- Event details (date, time, location)

- Clean modal-based UI

## ✉️ RSVP Flow

- Name/email RSVP form

- Server-side validation

- Auto-updating attendee counts

## 📊 Event Metrics

- Total RSVPs per event

- Attendee list

- Fast stats via DynamoDB

## ☁️ Serverless & Cloud-Native

- Lambda backend (Node.js)

- API Gateway REST routing

- MySQL for structured event data

- DynamoDB for fast, scalable queries

- S3 hosting + CloudFront CDN
## Project Structure

```pgsql
.
├── index.html         # Main UI
├── style.css          # CSS styling
├── app.js             # Loads events on page load
├── events.js          # Modal handling + RSVP logic
├── utils.js           # API helpers + formatters
│
├── index.js           # Lambda backend handler
├── database-notes.txt # SQL schema + admin commands
│
├── package.json
├── package-lock.json
└── .gitignore



```

## Environment Variables

To run this project, you will need to add the following environment variables to your AWS Lambda configuration:

`REGION` – your AWS region (ex: `us-west-2`)  
`DB_HOST` – your MySQL RDS endpoint  
`DB_USER` – MySQL username  
`DB_PASS` – MySQL password  
`DB_NAME` – database name

## Install Dependencies

```bash
npm install
```

## API Reference

#### Get all events
```http
GET /events
```
| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `None` |  | Returns list of all events |


#### Get Get event by ID
```http
GET /event/{event_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `event_id`      | `string` | **Required**. The event ID |


#### Get RSVP stats for an event
```http
GET /stats/{event_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `event_id`      | `string` | **Required**. The event ID  |

#### Get attendee list for an event
```http
GET /attendees/{event_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `event_id`      | `string` | **Required**. The event ID  |


#### Submit RSVP
```http
POST /rsvp
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `event_id`      | `string` | **Required**. The event being RSVPed to  |
| `name`      | `string` | **Required**. Attendee Name  |
| `email`      | `string` | **Required**. Attendee email  |



## Deployment

    1. Create S3 bucket
    2. Enable static website hosting
    3. Upload HTML/CSS/JS
    4. Make files public

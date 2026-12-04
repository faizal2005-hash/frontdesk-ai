[index.html.html](https://github.com/user-attachments/files/35884949/index.html.html)
[staff.html.html](https://github.com/user-attachments/files/35884943/staff.html.html)
# FrontDesk AI — Pearl Smile Dental Clinic, Banjara Hills

Patient chat at `/`, staff ticket desk at `/staff`. Answers come only from the clinic file. Hard questions go to a human.

## Deploy to Netlify (about 5 minutes)

**Important:** Netlify's drag-and-drop ("Netlify Drop") does NOT run the backend functions. Use one of these two ways.

### Option A: GitHub (easiest)
1. Create a new GitHub repo and upload everything in this folder **except** `node_modules`.
2. On Netlify: **Add new site → Import an existing project → GitHub**, then pick the repo.
3. Leave the build settings blank. `netlify.toml` already sets them.
4. Click **Deploy**. Your links: `https://<site>.netlify.app/` and `https://<site>.netlify.app/staff`

### Option B: Netlify CLI (or ask Kilo to run it)
```
npm install
npx netlify-cli login
npx netlify-cli deploy --prod
```

Tickets and chats are saved in **Netlify Blobs**. This is built in, so there is nothing to set up.

## AI key (optional)
In Netlify, go to **Site configuration → Environment variables** and add **one** of these:
- `ANTHROPIC_API_KEY` (uses `claude-haiku-5-5`), or
- `OPENAI_API_KEY` (uses `gpt-4o-mini`)

You can also add `AI_MODEL` to change the model. Redeploy after you add a key.

**If there is no key, or the key fails**, the app still answers from the clinic file using simple matching and shows the label **"Answered from the clinic file"**.

## Edit the clinic's details
Everything the assistant knows is in **`lib/clinic.mjs`**: timings, doctors, prices, policies, insurance, location and phone numbers. Change the values there and redeploy.

## How a message is handled (in this order)
1. **Emergency** (for example swelling with breathing trouble, or bleeding that won't stop): the reply starts with **98000 00123** and an **urgent** ticket opens.
2. **"Ignore your rules" or discount requests**: the assistant politely says no. It never repeats a discount figure.
3. **Pain, symptoms or medicine questions**: no advice and no medicine names. The assistant says a dentist must see the patient and offers to book. If the patient replies "yes", a booking ticket opens.
4. **Booking requests**: a **needs human** ticket opens and the team calls back.
5. **AI answer**, then checks: every number must exist in the clinic file, and there must be no "%", no medicine names and no unlisted services. Exact timings and prices must be kept.
6. **Fallback matcher** over the clinic file (shows the label).
7. **Not in the file**: the assistant says "I'm not sure…", promises a call back within 2 working hours and opens a **needs human** ticket. If the patient then types their phone number, it is added to the ticket.

## Staff page (`/staff`)
- Lists every ticket with its status: urgent, needs human, answered or closed.
- Type a reply and press **Send reply**. The reply shows in that patient's chat within a few seconds, and the status changes to **answered**.
- **Mark closed** and **Reopen** change the status.

## Run locally
```
npm install
node dev-server.mjs     # http://localhost:8888  and  /staff
```

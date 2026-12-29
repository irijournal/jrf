# Setting up the accounts

The website works without accounts: records then stay in each browser. This guide connects it with a Supabase project, so
that one account opens the same record on every device. The address of the website does not change, and nothing on it
stops working during the change. It takes about half an hour, most of it for Google sign-in and the mail sender, and both
of these can be added later.

**Never write these into the repository, a chat or a message:** the database password, the *secret* key (`sb_secret_…`,
formerly `service_role`), the Google client secret, the password of the mail sender. The website needs only the project
URL and the *publishable* key. These two are meant to be public.

There are two forms of the accounts:

| | The simple form | The complete form |
|---|---|---|
| In use | On the website since edition 2027.6 | Finished and tested, waits for a project of its own |
| Database | One table, `jrf_cloud_backups` | The tables and functions of the other four files |
| The same record on every device | Yes | Yes |
| A second record beside the first | Yes | No |
| Daily backups, earlier versions, list of devices, students, Google | No | Yes |
| In `src/brand.js` | `cloud: { url, key, table: 'jrf_cloud_backups' }` | `cloud: { url, key }` |

Section 0 is about the simple form, and the sections after it about the complete one.

## 0. The simple form

The project whose address stands in `src/brand.js` holds the table. According to the change of 25 December 2026 it also
holds older tables whose names clash with those of the complete form, so **do not run the files `…000100` to `…000400`
there**.

Seen from outside on 29 December 2026, with the publishable key and without an account:

| Setting | State |
|---|---|
| The project and its sign-in service | Answer |
| Registration with an address and a password | On. A new reader confirms the address through a link in a message |
| Return address of those links (*Site URL*) | `https://irijournal.github.io/jrf/`, as it must be |
| The table | Has every column the platform uses, and refuses visitors |
| The mail sender | **Cannot be seen from outside. Please check it, see below** |

**Authentication, Emails, SMTP Settings.** The built-in sender of Supabase is only for trying things out. It writes to
members of the project's own organisation and sends few messages an hour. Students cannot confirm their address until a
mail sender of your own is entered there; section 5 says more. Do not switch *Confirm email* off instead: anybody could
then open an account with an address that is not theirs, and a forgotten password could not be replaced.

For a new project, run only `supabase/migrations/20261225000600_main_app_cloud_sync.sql` in the SQL Editor, write the
project URL, the publishable key and the name of the table into `src/brand.js`, and run `node tools/build.mjs`.

How several devices share the one row, and what protects the work of a reader, is explained at the head of
`src/cloud/mirror.js`. A copy of the whole database is made as section 7 describes. The files hold the records of all
readers: keep them in a private place.

**From the simple to the complete form:** create a new project, follow the sections below, and write its URL and key into
`src/brand.js` without the entry `table`. Every record is still in the browsers of its reader and is brought into the new
account after signing in there.

## 1. The project

1. Create a project at [supabase.com](https://supabase.com/dashboard). For readers in India choose the region Mumbai.
   Keep the database password in a password manager.
2. Open the **SQL Editor** and run the files `…000100` to `…000400` of `supabase/migrations/` one after the other, in the
   order of their names. The file `…000600` belongs to the simple form and is not needed. Each must end without an error. A *notice* about the nightly work or the bucket is not an error; see section 7.
3. If a notice said that the nightly work could not be scheduled, switch on **Cron** under **Integrations** and run
   `select cron.schedule('ctrl-jrf-nightly', '35 20 * * *', 'select app.nightly()');` in the SQL Editor.

What the files create is listed in [DATA-INVENTORY.md](DATA-INVENTORY.md#5-the-central-database).

## 2. Return addresses

Under **Authentication**, **URL Configuration**:

- **Site URL:** `https://irijournal.github.io/jrf/`
- **Redirect URLs:** add the same address, `https://irijournal.github.io/jrf/`

Without this, links in messages and the return from Google lead nowhere.

## 3. The website

The project URL and the publishable key stand in the **Connect** dialog of the project, and under **Settings**, **API Keys**.
Write them into `src/brand.js`:

```js
cloud: { url: 'https://<project>.supabase.co', key: 'sb_publishable_…' },
```

Then build and push:

```
node tools/build.mjs
```

From then on the site offers *Create account* and *Sign in*. Records that already exist in a browser stay where they are
until their reader decides.

## 4. The owner

The owner's account is created like any other and then promoted in the database. There is no way to become the owner from
the website.

1. Create the account on the website and confirm the address through the link in the message.
2. In the SQL Editor run, with the same address: `select app.make_owner('address of the owner');`
3. Load the website again. The workspace is now the owner dashboard.

New accounts wait for the approval of the owner until this is changed under *Students*, *Rules of the platform*. The other
rules are *by invitation* and *open*.

## 5. Messages

Messages confirm addresses and replace forgotten passwords. The built-in sender of Supabase is only for trying things out:
it sends two messages an hour, and only to members of the project's own organisation. Before students register with an
address and a password, enter a mail sender of your own under **Authentication**, **Emails**, **SMTP Settings**. The limit
then starts at thirty messages an hour and can be changed under **Rate Limits**. Switch off the tracking of links at the
mail service, because it changes the links.

Accounts opened with Google need no message.

## 6. Google sign-in

1. In the [Google Cloud console](https://console.cloud.google.com/) create a project, fill in the consent screen (name of
   the platform, support address, the address of the website) and publish it, so that it is not limited to test users.
2. Under **Credentials** create an **OAuth client ID** of the type *Web application*.
   - Authorised JavaScript origin: `https://irijournal.github.io`
   - Authorised redirect URI: `https://<project>.supabase.co/auth/v1/callback`
3. In Supabase, under **Authentication**, **Sign In / Providers**, **Google**, enter the client ID and the client secret and
   switch the provider on.

An address that has been confirmed leads to one account, whether its reader uses Google or the password.

## 7. Backups

| Backup | Made | Kept | Restored |
|---|---|---|---|
| Snapshot of every workspace | Each day on which something changed: at night, or before the first change of the day when the nightly work is not available | 30 days, then one a week for 26 weeks | By the reader under *Cloud Backup*: all of it or single areas, exactly or only what is missing |
| Manual backup | On request | Until it is deleted | The same |
| Before a restoration, an import or a move | Always | 90 days; before a move without limit | The same |
| Earlier versions of notes and saved questions | With every change | 90 days | One by one under *Versions* |
| Weekly file of the owner | Once a week, in the private bucket `backups` | The last eight | As a file |
| Copy of the whole database | **Not automatic on the free plan** | | See below |

All of the above live in the same project. A copy outside it protects against the loss of the project itself. On a paid
plan Supabase makes daily backups of the database. On the free plan make a copy regularly, for example once a week, with
the [Supabase command line](https://supabase.com/docs/reference/cli/supabase-db-dump), which needs Docker. The connection
string stands in the **Connect** dialog; choose the session pooler.

```
supabase db dump --db-url "<connection string>" -f roles.sql --role-only
supabase db dump --db-url "<connection string>" -f schema.sql
supabase db dump --db-url "<connection string>" -f data.sql --use-copy --data-only
grep -c 'COPY "auth"."users"' data.sql        # must print 1: the accounts are part of the copy
```

The files hold the records of all students. Keep them in a private place, never in this repository, which is public.
Supabase describes the same as a daily task of a [private repository](https://supabase.com/docs/guides/deployment/ci/backups).

To restore such a copy into a new project:

```
psql "<connection string of the new project>" --single-transaction --variable ON_ERROR_STOP=1 \
  --file roles.sql --file schema.sql --command 'SET session_replication_role = replica' --file data.sql
psql "<connection string of the new project>" -c 'select app.after_database_restore()'
```

Then repeat sections 2, 5 and 6 for the new project and write its URL and key into `src/brand.js`. Readers sign in again
with the same address and password.

After the database itself was returned to an older copy, run `select app.after_database_restore();`. Every device then
compares its whole record with the account again, instead of trusting what it last knew.

## 8. Moving the records of the present devices

1. On each device, first download a backup of the record under *Account*. This is an additional safety.
2. Sign in on the device with the fullest record, choose *Bring it into my account*, read the summary and confirm. The
   record is read back from the account and compared before the move counts as complete.
3. Do the same on the next device. Entries of both are joined, repeated ones are counted once, and two versions of one
   text are both kept until you decide under *Versions*.

Nothing in a browser is deleted by the move. It can be undone under *Bring a record into the account*.

## 9. Later

- **A project of the free plan is paused after a week without use.** It is woken in the dashboard of Supabase. Records in
  the browsers stay usable, and changes are sent afterwards.
- **A secret key has become known:** renew it at once under **Settings**, **API Keys**. The website does not use it.
- **A new version of the library:** `vendor/supabase.js` is `@supabase/supabase-js` in one file. Bundle the new version
  with esbuild from the two lines below, note it in `vendor/LICENCES.md`, and run all tests of the accounts.

  ```js
  import { createClient } from '@supabase/supabase-js';
  globalThis.JRF = globalThis.JRF || {}; globalThis.JRF.createClient = createClient;
  ```

- **A change of the database:** add a new file to `supabase/migrations/`, never change one that has been run. New functions
  are open to everybody when they are created, so end the file by revoking them, as the last block of part 4 does.
- **Switching the accounts off:** empty `url` and `key` in `src/brand.js` and build. The records in the browsers remain.

## 10. What was tested, and what was not

`supabase/tests/rules.sql` tries on a real PostgreSQL 16 what a stranger, a student and a student with an altered token can
reach. `tests/cloud/` follows readers through registration, moving, two devices, work without a connection, backups,
students and deletion in real browsers, with the real authentication server of Supabase. The gateway in front of the
database, Google, the notices of changes and the file storage are stand-ins there, and the nightly work was started by
hand. A copy of the whole test database was restored into a new one and was identical in every table, rule and permission.
None of this has run on a hosted project yet. After the first connection with one, go through these points once:

- registration, confirmation, sign-in, and a forgotten password with real messages;
- Google sign-in;
- a change on one device that appears on the other within seconds;
- a manual backup and its restoration;
- `select app.nightly();` in the SQL Editor, and the next morning an entry of the day under *Cloud Backup*.

Facts about Supabase in this guide were taken in December 2026 from its documentation:
[keys](https://supabase.com/docs/guides/getting-started/api-keys),
[return addresses](https://supabase.com/docs/guides/auth/redirect-urls),
[Google](https://supabase.com/docs/guides/auth/social-login/auth-google),
[mail sender](https://supabase.com/docs/guides/auth/auth-smtp),
[limits](https://supabase.com/docs/guides/auth/rate-limits),
[backups](https://supabase.com/docs/guides/deployment/ci/backups),
[plans](https://supabase.com/pricing).

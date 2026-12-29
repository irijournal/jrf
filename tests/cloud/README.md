# Tests of the accounts

`journeys.mjs` follows readers through their accounts in real browsers. Everything runs on this computer and nothing is
sent anywhere: a PostgreSQL with the real migrations, the authentication server of Supabase, a gateway, a stand-in for
Google's sign-in, a post box and the website (`stand.mjs`).

## What is needed

- PostgreSQL 16. `PG_BIN` names its programs when they are not in `/usr/lib/postgresql/16/bin`, and `PG_DATA` the folder of
  the test cluster.
- Playwright with Chromium, as for `tests/browser.mjs`.
- A folder outside this repository, named by `JRF_STAND`, with
  - `gotrue-bin`, the [authentication server](https://github.com/supabase/auth), built with `go build -o gotrue-bin .` The
    tests were made with the state of 22 December 2026. So that it asks the stand-in instead of Google, add this file as
    `internal/api/provider/zz_local_test_issuer.go` before building; it is for tests only:

    ```go
    package provider

    import "os"

    func init() {
    	if v := os.Getenv("LOCAL_TEST_GOOGLE_ISSUER"); v != "" {
    		internalIssuerGoogle = v
    		internalUserInfoEndpointGoogle = v + "/userinfo"
    	}
    }
    ```

  - `npm/node_modules/pg`, installed with `npm install pg` in the folder `npm`.

## Running them

```
export JRF_STAND=/path/to/the/folder
bash tests/cloud/database.sh rules                 # a new database, then who may read and write what
node tests/cloud/journeys.mjs                      # all journeys, about 45 seconds
node tests/cloud/journeys.mjs 'phone|backup'       # only those whose name matches
SHOTS=/path SKIN=dark node tests/cloud/journeys.mjs   # with pictures of the screens, here in the dark theme
```

The journeys of the simple form, in which the database holds one row for each record, stand in `simple.mjs` and belong to
the same run. Alone they take about half a minute:

```
node tests/cloud/journeys.mjs 'simple form'
```

These need neither a database nor a browser:

```
node tests/cloud-map.mjs      # the record taken apart and put together again, and the rules for joining
node tests/cloud-sync.mjs     # the complete form: two and three devices, lost answers, a restored account
node tests/cloud-mirror.mjs   # the simple form: the same, and beside a device with the version of 25 December
node tests/windows.mjs        # several windows of one browser
```

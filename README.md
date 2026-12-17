_Draft_

## Data restoration steps:

1. The data is in data/dump/
2. You need a cluster with Mongo to put the data in, and MongoDB Database Tools needs to be installed. Install with `winget install MongoDB.DatabaseTools`!
3. Then run `mongorestore --uri='mongodb+srv://<user>:<password>@<cluster>.mongodb.net' --drop --nsInclude="multiverse.*" .\data\dump` from the root folder. The `drop` makes it safe to rerun as well.
4. Put the uri as MONGO_DB (with `/multiverse` appended) in the .env file. That's the entire uri argument in the command above.
5. There should be 213 documents in total, and 8 collections. You can check that it matches when it restores to the cluster.

## Seeded logins:

To be added.

## Env:

Add a SECRET_CODE to it to promote certain users to council rank so they can edit stuff. If it's not there in .env, you just can't promote anyone, the code still runs.

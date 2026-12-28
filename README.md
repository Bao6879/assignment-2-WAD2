# Multiverse Manager

_(Extends the idea of what I wrote in first year, data based on the NoSQL assignment I did in this semester.)_

Welcome to the Multiverse Manager! Anyone can view the data that is already here, including comments. Once you sign up and login, you could then comment or reply to other people, and you can make your own watchlist, which are universes that you would like to be updated on.

Note that the only way to be granted create, update, delete access on the objects is to either be from the council (seeded logins, see below), or enter a secret code (hidden in a file called `secret.txt` in the project folder _[it's in `notes/`]_).

There's some lore _[That I wrote in the NoSQL assignment]_, and a simulation for universes, galaxies, and star systems that is a bit crude.

## Data restoration steps:

1. The data is in data/dump/
2. You need a cluster with Mongo to put the data in, and MongoDB Database Tools needs to be installed. Install with `winget install MongoDB.DatabaseTools`!
3. Then run `mongorestore --uri='mongodb+srv://<user>:<password>@<cluster>.mongodb.net' --drop --nsInclude="multiverse.*" .\data\dump` from the root folder. The `drop` makes it safe to rerun as well.
4. Put the uri as MONGO_DB (with `/multiverse` appended) in the .env file. That's the entire uri argument in the command above.
5. There should be 330 documents in total, and 9 collections. You can check that it matches when it restores to the cluster.

## Seeded logins:

| Username  | Password                       | Rank | Can edit                  |
| --------- | ------------------------------ | ---- | ------------------------- |
| admin     | %BaoBestAdmin123               | 9    | yes                       |
| eldest    | !123Abc5                       | 1    | yes                       |
| archivist | KepinThin123^                  | 2    | yes                       |
| teacher   | $12321AbcBa                    | 3    | yes                       |
| purist    | #Password123!                  | 4    | yes                       |
| physicist | $ConstC3e8                     | 5    | yes                       |
| ascended  | %7thIthennu                    | 6    | yes                       |
| chaotic   | $%^&RTYUFGBNMoiuyghjkjnbvg9876 | 7    | yes                       |
| student   | ^&Revatie43                    | 8    | no, unless given the code |

## Env:

Add a SECRET_CODE to it to promote certain users to council rank so they can edit stuff. If it's not there in .env, you just can't promote anyone, the code still runs.

`multiverse-api/.env`

- `MONGO_DB`: connection string ending in `/multiverse`
- `SECRET`: any long random string, used to sign tokens
- `PORT`: e.g. 8080
- `SECRET_CODE`: optional. Redeeming it on the account page grants editing rights (the current one is in `notes/secret.txt`)

`multiverse/.env`

- `VITE_API_URL`: e.g. `http://localhost:8080/api`

## Running it

In `multiverse-api`: `npm install`, then `npm start`
In `multiverse`: `npm install`, then `npm run dev`

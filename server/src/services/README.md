# services/

Business logic layer. Services sit between routes and models.

## Why Services?

- Routes handle HTTP (parsing, status codes, responses)
- Services handle **logic** (validation rules, data transformation, calling models)
- This keeps routes thin and logic testable without HTTP

## Adding a Service

```ts
// src/services/team.ts
import { Team } from '../models/team.js';

export async function getAllTeams() {
  return Team.find().lean();
}

export async function getTeamById(id: string) {
  const team = await Team.findById(id).lean();
  if (!team) {
    const error = new Error('Team not found') as Error & { status: number };
    error.status = 404;
    throw error;
  }
  return team;
}

export async function createTeam(data: { name: string; owner: string }) {
  const team = await Team.create(data);
  return team.toObject();
}

export async function deleteTeam(id: string) {
  const result = await Team.findByIdAndDelete(id);
  if (!result) {
    const error = new Error('Team not found') as Error & { status: number };
    error.status = 404;
    throw error;
  }
}
```

## Conventions

- Functions take plain data, return plain data — no `req`/`res`
- Throw errors with a `status` property for the error handler to pick up
- One service file per domain (matches the model file)
- Services can call other services if needed

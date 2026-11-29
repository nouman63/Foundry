import { Amplify } from "aws-amplify";
import {
  fetchAuthSession,
  signInWithRedirect,
  signOut,
  getCurrentUser,
} from "aws-amplify/auth";
import "aws-amplify/auth/enable-oauth-listener";
import { generateClient } from "aws-amplify/data";
let config;
try {
  const r = await fetch("/amplify_outputs.json");
  if (r.ok) {
    const value = await r.json();
    if (value.auth && value.data) config = value;
  }
} catch {
  /* Local demo does not require AWS. */
}
export const cloud = Boolean(config);
let client;
if (cloud) {
  Amplify.configure(config);
  client = generateClient();
}
export async function user() {
  try {
    return await getCurrentUser();
  } catch {
    return null;
  }
}
export async function login() {
  await signInWithRedirect({ provider: "Google" });
}
export async function logout() {
  await signOut();
}
async function request(route, body) {
  const session = await fetchAuthSession();
  const token = session.tokens?.idToken?.toString();
  if (!token) throw Error("Please sign in first.");
  const r = await fetch(`${config.custom.photosApiUrl}photos/${route}`, {
    method: "POST",
    headers: { Authorization: token, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await r.json();
  if (!r.ok) throw Error(result.message || "Photo request failed");
  return result;
}
export async function listCloud() {
  const all = [];
  let nextToken;
  do {
    const result = await client.models.Listing.list({ limit: 100, nextToken });
    if (result.errors?.length) throw Error(result.errors[0].message);
    all.push(...result.data);
    nextToken = result.nextToken;
  } while (nextToken);
  return Promise.all(
    all
      .filter((i) => !i.resolved)
      .map(async (i) => ({
        ...i,
        date: new Date(i.createdAt).toLocaleDateString(),
        photo: (await request("view", { key: i.imageKey })).url,
      })),
  );
}
export async function createCloud(item, file) {
  const upload = await request("upload", { contentType: file.type });
  const form = new FormData();
  Object.entries(upload.fields).forEach(([k, v]) => form.append(k, v));
  form.append("file", file);
  const r = await fetch(upload.url, { method: "POST", body: form });
  if (!r.ok) throw Error("Image upload failed");
  const result = await client.models.Listing.create({
    title: item.title,
    type: item.type,
    category: item.category,
    location: item.location,
    description: item.description,
    imageKey: upload.key,
    resolved: false,
  });
  if (result.errors?.length) throw Error(result.errors[0].message);
}
export async function resolveCloud(id) {
  const result = await client.models.Listing.update({ id, resolved: true });
  if (result.errors?.length) throw Error(result.errors[0].message);
}
export async function canResolve(item) {
  const session = await fetchAuthSession();
  const u = await user();
  return (
    item.owner === `${u?.userId}::${u?.username}` ||
    item.owner === u?.userId ||
    (session.tokens?.accessToken?.payload["cognito:groups"] || []).includes(
      "Admins",
    )
  );
}

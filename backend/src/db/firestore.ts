// import from firebase-admin, instead of firebase
import admin, { ServiceAccount } from "firebase-admin";
import { getAuth } from "firebase-admin/auth";
import env from "../scripts/env";

// ensure not recreating app
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(env.DB_CREDENTIALS as ServiceAccount),
  });
}

const firebaseAdminApp = admin.app();
const auth = getAuth(firebaseAdminApp);

export async function VerifyUserToken(userToken: string) {
  try {
    return await auth.verifyIdToken(userToken);
  } catch {
    return false;
  }
}